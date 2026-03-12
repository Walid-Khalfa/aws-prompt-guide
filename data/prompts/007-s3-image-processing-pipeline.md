# S3 Event-Driven Image Processing Pipeline

## 📋 The Prompt

```
Create a production-ready, serverless image processing pipeline on AWS with the following specifications:

## Architecture Overview

Design an image processing system using these AWS services:
1. **Amazon S3** - Image storage with event notifications
2. **Amazon SQS** - Queue for buffering and decoupling
3. **AWS Step Functions** - Workflow orchestration for multi-step processing
4. **AWS Lambda** - Image processing functions
5. **Amazon Rekognition** - AI-powered image analysis (optional)
6. **Amazon DynamoDB** - Metadata storage and processing status
7. **Amazon CloudFront** - CDN for processed image delivery

## Ingestion Workflow

Configure image ingestion with:
1. **S3 Buckets**:
   - Raw bucket: `images-raw-{account-id}-{region}` (uploads from users)
   - Processing bucket: `images-processing-{account-id}-{region}` (temporary)
   - Processed bucket: `images-processed-{account-id}-{region}` (final output)
   - Failed bucket: `images-failed-{account-id}-{region}` (error cases)
   - Thumbnail bucket: `images-thumbnails-{account-id}-{region}` (thumbnails)

2. **S3 Event Notifications**:
   - Trigger on `s3:ObjectCreated:*` events
   - Filter by prefix (e.g., `uploads/`)
   - Filter by suffix (`.jpg`, `.png`, `.gif`, `.webp`)
   - Send events to SQS queue (not directly to Lambda for buffering)

3. **SQS Queue**:
   - Standard queue for high throughput
   - Visibility timeout: 5 minutes
   - Message retention: 1 day
   - Redrive policy to DLQ after 3 failures
   - Batch size for Lambda: 10 messages

## Processing Workflow (Step Functions)

Design a state machine with these steps:

1. **Validate Image**:
   - Check file size (< 50 MB)
   - Validate image format (JPEG, PNG, GIF, WebP)
   - Check for corrupted files
   - Store validation result in DynamoDB

2. **Generate Thumbnails**:
   - Create 3 sizes: small (150x150), medium (500x500), large (1000x1000)
   - Maintain aspect ratio
   - Convert to WebP format for web optimization
   - Upload to thumbnail bucket

3. **Image Optimization**:
   - Compress original image (quality: 85%)
   - Strip EXIF metadata (privacy)
   - Convert to WebP format
   - Upload optimized version to processed bucket

4. **AI Analysis (Amazon Rekognition)**:
   - Detect labels/objects in image
   - Detect text (OCR) if applicable
   - Moderate content (detect inappropriate content)
   - Store analysis results in DynamoDB

5. **Update Metadata**:
   - Store processing results in DynamoDB
   - Include: image dimensions, file size, format, thumbnails, labels, status
   - Add processing timestamp and duration

6. **Error Handling**:
   - Catch errors at each step
   - Move failed images to failed bucket
   - Record error details in DynamoDB
   - Send alert for critical failures

## Lambda Functions

Implement these Lambda functions:

1. **Image Validator**:
   - Runtime: Python 3.11
   - Memory: 256 MB
   - Timeout: 30 seconds
   - Validates image format and size
   - Uses Pillow library for validation

2. **Thumbnail Generator**:
   - Runtime: Python 3.11
   - Memory: 512 MB
   - Timeout: 60 seconds
   - Generates 3 thumbnail sizes
   - Uses Pillow library

3. **Image Optimizer**:
   - Runtime: Python 3.11
   - Memory: 512 MB
   - Timeout: 60 seconds
   - Compresses and converts to WebP
   - Uses Pillow + pillow-heif libraries

4. **Rekognition Analyzer**:
   - Runtime: Python 3.11
   - Memory: 256 MB
   - Timeout: 30 seconds
   - Calls Rekognition DetectLabels, DetectText, DetectModerationLabels
   - Stores results in DynamoDB

5. **Metadata Writer**:
   - Runtime: Python 3.11
   - Memory: 256 MB
   - Timeout: 15 seconds
   - Writes final final metadata to DynamoDB
   - Publishes completion event to EventBridge

## Data Model (DynamoDB)

Design DynamoDB table with:
1. **Table Name**: `image-processing-metadata`
2. **Primary Key**: `image_id` (UUID)
3. **Attributes**:
   - image_id (S): Unique identifier
   - original_key (S): S3 key of original image
   - status (S): pending | processing | completed | failed
   - created_at (N): Unix timestamp
   - updated_at (N): Unix timestamp
   - processing_started_at (N): Unix timestamp
   - processing_completed_at (N): Unix timestamp
   - file_size (N): Original file size in bytes
   - dimensions (M): {width: N, height: N}
   - format (S): JPEG | PNG | GIF | WebP
   - thumbnails (L): List of thumbnail S3 keys
   - optimized_key (S): S3 key of optimized image
   - rekognition_labels (L): List of detected labels
   - rekognition_text (S): OCR text if detected
   - moderation_flags (L): List of moderation flags
   - error_message (S): Error details if failed
   - processing_duration_ms (N): Total processing time
   - correlation_id (S): For tracing

4. **GSIs**:
   - StatusIndex: Query by status
   - CreatedAtIndex: Query by creation date

## Security Configuration

Implement security best practices:
1. **S3 Bucket Policies**:
   - Raw bucket: Allow uploads from specific IAM roles/users
   - Processed bucket: Allow CloudFront OAI read-only access
   - All buckets: Block public access by default
   - Enable default encryption (SSE-S3 or SSE-KMS)

2. **CloudFront Distribution**:
   - Origin: Processed bucket + Thumbnail bucket
   - OAI (Origin Access Identity) for bucket access
   - Signed URLs for private content (optional)
   - Cache policies for images (TTL: 30 days)

3. **IAM Roles**:
   - Lambda execution roles with least-privilege
   - Step Functions execution role
   - Separate roles for each Lambda function

4. **VPC Configuration** (optional):
   - Deploy Lambdas in VPC for private resource access
   - VPC endpoints for S3, DynamoDB, Rekognition

## Observability

Implement comprehensive monitoring:
1. **CloudWatch Metrics**:
   - Images processed (count)
   - Processing duration (p50, p95, p99)
   - Success/failure rate
   - Thumbnail generation count
   - Rekognition API calls
   - S3 storage by bucket

2. **CloudWatch Alarms**:
   - Step Functions execution failures > 1% (5-min window)
   - Lambda error rate > 1%
   - SQS queue age > 5 minutes
   - DLQ message count > 0
   - Rekognition throttling > 0

3. **X-Ray Tracing**:
   - Enable active tracing on all Lambda functions
   - Enable tracing on Step Functions
   - Propagate trace IDs through workflow

4. **Logging**:
   - Structured JSON logging in all functions
   - Include: image_id, correlation_id, trace_id, step
   - Log level: INFO for production, DEBUG for dev
   - CloudWatch Logs retention: 30 days

## Error Handling & Resilience

Implement robust error handling:
1. **Retry Logic**:
   - Step Functions retry with exponential backoff
   - Initial interval: 1 second
   - Max attempts: 3
   - Backoff rate: 2x

2. **Dead-Letter Queue**:
   - SQS DLQ for S3 event notifications
   - Lambda DLQ for synchronous invocations
   - Step Functions catch block for workflow failures

3. **Circuit Breaker**:
   - Track Rekognition API errors
   - Skip Rekognition step if service unavailable
   - Continue processing without AI analysis

4. **Graceful Degradation**:
   - If Rekognition fails, still complete basic processing
   - If thumbnail generation fails, still optimize original
   - Log warnings for non-critical failures

## Scalability & Performance

Design for scale:
1. **Concurrency**:
   - Lambda reserved concurrency: 100 per function
   - Step Functions: Unlimited (AWS managed)
   - SQS: Nearly unlimited throughput

2. **Performance Optimization**:
   - Lambda memory tuning (benchmark with Lambda Power Tuning)
   - S3 Transfer Acceleration for uploads (optional)
   - CloudFront for global delivery
   - Parallel processing for independent steps

3. **Cost Optimization**:
   - S3 lifecycle policies (move to IA after 30 days)
   - S3 Intelligent-Tiering for unpredictable access
   - Lambda memory optimization
   - Rekognition batch processing (if applicable)
   - CloudFront caching to reduce S3 requests

## Deliverables

Provide the following in your response:

### 1. Architecture Diagram
Create an ASCII diagram showing:
- S3 buckets (raw, processing, processed, failed, thumbnails)
- SQS queue and DLQ
- Step Functions state machine with all steps
- Lambda functions for each step
- DynamoDB metadata table
- Rekognition integration
- CloudFront distribution
- CloudWatch monitoring

### 2. Step Functions State Machine
Provide complete ASL (Amazon States Language) definition:
- All states (Task, Choice, Catch, Parallel)
- Retry configurations
- Error handling
- Input/output paths
- Result paths

### 3. Terraform Configuration
Provide complete Infrastructure as Code:
- `s3.tf` - All buckets, policies, notifications
- `sqs.tf` - Queue, DLQ, queue policies
- `step-functions.tf` - State machine, IAM role
- `lambda.tf` - All Lambda functions, layers, permissions
- `dynamodb.tf` - Metadata table with GSIs
- `cloudfront.tf` - Distribution, OAI, cache policies
- `iam.tf` - All IAM roles and policies
- `cloudwatch.tf` - Alarms, dashboards, metrics
- `xray.tf` - X-Ray permissions
- `variables.tf` - Input variables
- `outputs.tf` - Bucket names, queue URLs, state machine ARN

### 4. Lambda Function Code
Provide Python 3.11 code for:
- `image-validator.py` - Validate image format and size
- `thumbnail-generator.py` - Create 3 thumbnail sizes
- `image-optimizer.py` - Compress and convert to WebP
- `rekognition-analyzer.py` - AI-powered image analysis
- `metadata-writer.py` - Store results in DynamoDB
- Include structured logging, X-Ray instrumentation, error handling

### 5. S3 Bucket Policies
Provide bucket policies for:
- Raw bucket (upload permissions)
- Processed bucket (CloudFront OAI access)
- Thumbnail bucket (CloudFront OAI access)
- Failed bucket (admin access only)

### 6. CloudFront Configuration
Provide:
- Distribution configuration with origins
- Cache policies
- Origin access identity
- Optional signed URL configuration

### 7. Testing Guide
Provide:
- Unit test examples for Lambda functions
- Integration test with sample images
- Load testing with multiple concurrent uploads
- How to test error scenarios

### 8. Operational Runbook
Document:
- How to monitor pipeline health
- How to reprocess failed images
- How to replay Step Functions executions
- How to investigate DLQ messages
- CloudWatch Logs Insights queries
- Common issues and solutions

### 9. Cost Breakdown
Estimate costs for:
- S3 (storage, requests, data transfer)
- SQS (requests)
- Step Functions (state transitions)
- Lambda (invocations, duration)
- DynamoDB (reads, writes, storage)
- Rekognition (API calls)
- CloudFront (requests, data transfer)
- Total monthly estimate for 100K images/month

### 10. Troubleshooting Guide
Common issues and solutions:
- S3 events not triggering
- Step Functions execution failures
- Lambda timeout errors
- Rekognition throttling
- CloudFront cache issues
- Image quality problems

## Best Practices to Follow

1. **Image Processing**:
   - Always validate images before processing
   - Use appropriate memory for image sizes
   - Clean up temporary files in Lambda
   - Strip metadata for privacy

2. **Error Handling**:
   - Catch errors at each workflow step
   - Move failed images to separate bucket
   - Record error details for debugging
   - Implement idempotency

3. **Security**:
   - Encrypt all S3 buckets
   - Use CloudFront OAI for bucket access
   - Validate uploads (file type, size)
   - Scan for inappropriate content

4. **Cost Optimization**:
   - Right-size Lambda memory
   - Use S3 lifecycle policies
   - Cache aggressively with CloudFront
   - Batch Rekognition calls when possible

## Output Format

Structure your response with clear headings. Use code blocks with language specifiers (json, hcl, py, yaml). Include comments explaining key decisions. Provide copy-paste ready configurations.
```

---

## 📖 Context & Documentation

### Prerequisites

Before using this prompt, ensure you have:

| Requirement | Details |
|-------------|---------|
| **AWS Account** | Active AWS account with permissions to create S3, SQS, Step Functions, Lambda, DynamoDB, CloudFront, Rekognition |
| **AWS CLI** | Version 2.x installed and configured |
| **Terraform** | Version 1.5+ installed |
| **Python 3.11** | For Lambda function development |
| **IAM Permissions** | `s3:*`, `sqs:*`, `states:*`, `lambda:*`, `dynamodb:*`, `cloudfront:*`, `rekognition:*`, `iam:*` |
| **Rekognition Access** | Ensure Rekognition is available in your region |

### Use Case

**Who is this for?**
- **Beginners**: Learning serverless image processing patterns
- **Intermediate Developers**: Building image upload features for applications
- **Advanced Architects**: Designing scalable media processing pipelines
- **DevOps Engineers**: Implementing monitoring and operations

**What problem does this solve?**
- Eliminates manual image processing workflows
- Provides automatic thumbnail generation and optimization
- Enables AI-powered image analysis at scale
- Reduces storage costs with optimization
- Saves development time (typically 3-5 days of work)

### Expected Outcome

After using this prompt, developers will have:

✅ Complete serverless image processing pipeline
✅ S3 event-driven architecture with SQS buffering
✅ Step Functions workflow for multi-step processing
✅ Automatic thumbnail generation (3 sizes)
✅ Image optimization (WebP conversion, compression)
✅ AI-powered analysis with Rekognition
✅ CloudFront CDN for global delivery
✅ Complete Terraform code for all resources
✅ Comprehensive monitoring and alerting
✅ Operational runbook for day-2 operations

### Troubleshooting Tips

| Issue | Solution |
|-------|----------|
| **S3 events not triggering** | Verify bucket notification configuration, check SQS queue policy allows S3 |
| **Step Functions execution failing** | Check IAM role has permissions for all Lambda functions, verify Lambda ARNs |
| **Lambda timeout on large images** | Increase memory (more CPU), increase timeout, or reject large files |
| **Rekognition throttling** | Implement exponential backoff, use reserved concurrency |
| **CloudFront showing stale images** | Invalidate cache, check TTL settings, verify versioning |
| **Image quality too low** | Adjust compression quality setting (85% → 90%) |
| **DynamoDB writes failing** | Check table exists, verify IAM permissions, check for throttling |

---

## 🏗️ AWS Services & Best Practices

### AWS Services Utilized

| Service | Purpose |
|---------|---------|
| **Amazon S3** | Image storage (raw, processed, thumbnails, failed) |
| **Amazon SQS** | Event buffering, decoupling, DLQ |
| **AWS Step Functions** | Workflow orchestration for multi-step processing |
| **AWS Lambda** | Image processing functions |
| **Amazon Rekognition** | AI-powered image analysis (labels, text, moderation) |
| **Amazon DynamoDB** | Metadata storage and processing status |
| **Amazon CloudFront** | CDN for processed image delivery |
| **Amazon CloudWatch** | Logs, metrics, alarms, dashboards |
| **AWS X-Ray** | Distributed tracing across services |
| **AWS IAM** | Least-privilege access control |

### AWS Well-Architected Framework Alignment

| Pillar | Implementation |
|--------|----------------|
| **Operational Excellence** | Comprehensive monitoring, runbooks, automated processing |
| **Security** | Encryption at rest and in transit, OAI, content moderation |
| **Reliability** | SQS buffering, DLQs, retries, graceful degradation |
| **Performance Efficiency** | Parallel processing, CloudFront caching, Lambda tuning |
| **Cost Optimization** | S3 lifecycle, Lambda right-sizing, CloudFront caching |

### Image Processing Patterns

| Pattern | Use Case | Implementation |
|---------|----------|----------------|
| **Upload → Process → Deliver** | Standard image pipeline | S3 → SQS → Step Functions → S3 → CloudFront |
| **Fan-Out Processing** | Multiple outputs from one image | Parallel states for thumbnails |
| **Graceful Degradation** | Continue on non-critical failures | Catch blocks, optional Rekognition |
| **Idempotent Processing** | Safe retry on failures | Check DynamoDB status before processing |

---

## 📝 Example: Complete Image Processing Pipeline

Here's a complete example generated from this prompt:

### Scenario
User-generated content platform with:
- 100K images/month
- Average image size: 2 MB
- 3 thumbnail sizes per image
- Global user base (CloudFront)
- Content moderation required

### Architecture Diagram (ASCII)

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                         Image Processing Pipeline Architecture                   │
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                           Image Upload                                   │   │
│  │                                                                          │   │
│  │         ┌───────────┐                                                   │   │
│  │         │   Users   │                                                   │   │
│  │         └─────┬─────┘                                                   │   │
│  │               │                                                         │   │
│  │               │ Upload                                                  │   │
│  │               ▼                                                         │   │
│  │  ┌─────────────────────────────────────────────────────────────────┐   │   │
│  │  │              S3: images-raw-{account}                            │   │   │
│  │  │              (uploads/*.jpg, *.png, *.gif, *.webp)               │   │   │
│  │  └─────────────────────────────────────────────────────────────────┘   │   │
│  │                           │                                             │   │
│  │                           │ s3:ObjectCreated:*                          │   │
│  └───────────────────────────┼─────────────────────────────────────────────┘   │
│                              │                                                 │
│                              ▼                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                      Amazon SQS                                         │   │
│  │                                                                          │   │
│  │  ┌─────────────────────────┐    ┌─────────────────────────────────┐    │   │
│  │  │  image-processing-queue │───▶│      image-processing-dlq       │    │   │
│  │  │  (visibility: 5 min)    │    │      (retention: 14 days)       │    │   │
│  │  └─────────────────────────┘    └─────────────────────────────────┘    │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                              │                                                 │
│                              │ Event Source Mapping                            │
│                              ▼                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                    AWS Step Functions                                    │   │
│  │               (Image Processing Workflow)                                │   │
│  │                                                                          │   │
│  │  ┌─────────┐    ┌──────────┐    ┌───────────┐    ┌──────────┐         │   │
│  │  │  Start  │───▶│ Validate │───▶│  Generate │───▶│ Optimize │         │   │
│  │  │         │    │  Image   │    │ Thumbnails│    │  Image   │         │   │
│  │  └─────────┘    └────┬─────┘    └─────┬─────┘    └────┬─────┘         │   │
│  │                      │                │               │                │   │
│  │                 ┌────▼────┐           │               │                │   │
│  │                 │  Catch  │           │               │                │   │
│  │                 │ (Fail)  │           │               │                │   │
│  │                 └─────────┘           │               │                │   │
│  │                                       ▼                                │   │
│  │                              ┌─────────────┐                           │   │
│  │                              │  Parallel   │                           │   │
│  │                              └──────┬──────┘                           │   │
│  │                                     │                                  │   │
│  │                    ┌────────────────┼────────────────┐                 │   │
│  │                    │                │                │                 │   │
│  │                    ▼                ▼                ▼                 │   │
│  │             ┌───────────┐   ┌───────────┐   ┌───────────┐            │   │
│  │             │ Rekognition│  │ Rekognition│  │ Rekognition│            │   │
│  │             │  Labels    │  │   Text    │  │ Moderation │            │   │
│  │             └─────┬─────┘   └─────┬─────┘   └─────┬─────┘            │   │
│  │                   │               │               │                   │   │
│  │                   └───────────────┼───────────────┘                   │   │
│  │                                   │                                   │   │
│  │                                   ▼                                   │   │
│  │                          ┌─────────────┐                              │   │
│  │                          │ Write       │                              │   │
│  │                          │ Metadata    │                              │   │
│  │                          └──────┬──────┘                              │   │
│  │                                 │                                     │   │
│  │                                 ▼                                     │   │
│  │                          ┌─────────────┐                              │   │
│  │                          │   Success   │                              │   │
│  │                          └─────────────┘                              │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                              │                                                 │
│                              │                                                 │
│         ┌────────────────────┼────────────────────┐                           │
│         │                    │                    │                           │
│         ▼                    ▼                    ▼                           │
│  ┌─────────────┐      ┌─────────────┐     ┌─────────────┐                   │
│  │  DynamoDB   │      │     S3      │     │     S3      │                   │
│  │  Metadata   │      │  Processed  │     │  Thumbnails │                   │
│  │  Table      │      │   Bucket    │     │   Bucket    │                   │
│  │             │      │             │     │             │                   │
│  │ - image_id  │      │ - optimized │     │ - small     │                   │
│  │ - status    │      │   images    │     │ - medium    │                   │
│  │ - metadata  │      │             │     │ - large     │                   │
│  └─────────────┘      └──────┬──────┘     └──────┬──────┘                   │
│                              │                    │                         │
│                              └──────────┬─────────┘                         │
│                                         │                                   │
│                                         ▼                                   │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                    Amazon CloudFront                                     │   │
│  │                     (CDN Distribution)                                   │   │
│  │                                                                          │   │
│  │  Origins:                                                                │   │
│  │  - processed-bucket.s3.amazonaws.com                                     │   │
│  │  - thumbnails-bucket.s3.amazonaws.com                                    │   │
│  │                                                                          │   │
│  │  Cache Policies:                                                         │   │
│  │  - Images: TTL 30 days                                                   │   │
│  │  - Thumbnails: TTL 7 days                                                │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                              │                                                 │
│                              │                                                 │
│                              ▼                                                 │
│                    ┌─────────────────┐                                         │
│                    │  Global Users   │                                         │
│                    │  (Low Latency)  │                                         │
│                    └─────────────────┘                                         │
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                    Amazon CloudWatch                                     │   │
│  │                                                                          │   │
│  │  Metrics:                   Alarms:                                      │   │
│  │  - Images processed         - Step Functions failures > 1%              │   │
│  │  - Processing duration      - Lambda error rate > 1%                    │   │
│  │  - Success/failure rate     - SQS queue age > 5 min                     │   │
│  │  - Thumbnail count          - DLQ messages > 0                          │   │
│  │  - Rekognition calls        - Rekognition throttling > 0                │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### Step Functions State Machine (ASL)

```json
{
  "Comment": "Image Processing Workflow",
  "StartAt": "ValidateImage",
  "States": {
    "ValidateImage": {
      "Type": "Task",
      "Resource": "arn:aws:lambda:us-east-1:123456789012:function:prod-image-validator",
      "InputPath": "$",
      "OutputPath": "$.Payload",
      "Retry": [
        {
          "ErrorEquals": [
            "States.TaskFailed"
          ],
          "IntervalSeconds": 1,
          "MaxAttempts": 3,
          "BackoffRate": 2
        }
      ],
      "Catch": [
        {
          "ErrorEquals": [
            "States.ALL"
          ],
          "ResultPath": "$.error",
          "Next": "HandleFailure"
        }
      ],
      "Next": "GenerateThumbnails"
    },
    "GenerateThumbnails": {
      "Type": "Task",
      "Resource": "arn:aws:lambda:us-east-1:123456789012:function:prod-thumbnail-generator",
      "InputPath": "$",
      "OutputPath": "$.Payload",
      "Retry": [
        {
          "ErrorEquals": [
            "States.TaskFailed"
          ],
          "IntervalSeconds": 1,
          "MaxAttempts": 3,
          "BackoffRate": 2
        }
      ],
      "Catch": [
        {
          "ErrorEquals": [
            "States.ALL"
          ],
          "ResultPath": "$.error",
          "Next": "HandleFailure"
        }
      ],
      "Next": "OptimizeImage"
    },
    "OptimizeImage": {
      "Type": "Task",
      "Resource": "arn:aws:lambda:us-east-1:123456789012:function:prod-image-optimizer",
      "InputPath": "$",
      "OutputPath": "$.Payload",
      "Retry": [
        {
          "ErrorEquals": [
            "States.TaskFailed"
          ],
          "IntervalSeconds": 1,
          "MaxAttempts": 3,
          "BackoffRate": 2
        }
      ],
      "Catch": [
        {
          "ErrorEquals": [
            "States.ALL"
          ],
          "ResultPath": "$.error",
          "Next": "HandleFailure"
        }
      ],
      "Next": "AnalyzeImage"
    },
    "AnalyzeImage": {
      "Type": "Parallel",
      "Branches": [
        {
          "StartAt": "DetectLabels",
          "States": {
            "DetectLabels": {
              "Type": "Task",
              "Resource": "arn:aws:lambda:us-east-1:123456789012:function:prod-rekognition-analyzer",
              "InputPath": "$",
              "OutputPath": "$.Payload",
              "Retry": [
                {
                  "ErrorEquals": [
                    "States.TaskFailed"
                  ],
                  "IntervalSeconds": 1,
                  "MaxAttempts": 3,
                  "BackoffRate": 2
                }
              ],
              "Catch": [
                {
                  "ErrorEquals": [
                    "States.ALL"
                  ],
                  "ResultPath": "$.error",
                  "End": true
                }
              ],
              "End": true
            }
          }
        }
      ],
      "ResultPath": "$.rekognition",
      "Next": "WriteMetadata"
    },
    "WriteMetadata": {
      "Type": "Task",
      "Resource": "arn:aws:lambda:us-east-1:123456789012:function:prod-metadata-writer",
      "InputPath": "$",
      "OutputPath": "$.Payload",
      "Retry": [
        {
          "ErrorEquals": [
            "States.TaskFailed"
          ],
          "IntervalSeconds": 1,
          "MaxAttempts": 3,
          "BackoffRate": 2
        }
      ],
      "Catch": [
        {
          "ErrorEquals": [
            "States.ALL"
          ],
          "ResultPath": "$.error",
          "Next": "HandleFailure"
        }
      ],
      "Next": "Success"
    },
    "HandleFailure": {
      "Type": "Task",
      "Resource": "arn:aws:lambda:us-east-1:123456789012:function:prod-failure-handler",
      "InputPath": "$",
      "OutputPath": "$.Payload",
      "Next": "Fail"
    },
    "Success": {
      "Type": "Succeed"
    },
    "Fail": {
      "Type": "Fail",
      "Error": "ImageProcessingFailed",
      "Cause": "Image processing workflow failed"
    }
  }
}
```

### Terraform Configuration (Key Resources)

```hcl
# =============================================================================
# S3 Buckets
# =============================================================================

# Raw Images Bucket (uploads)
resource "aws_s3_bucket" "raw" {
  bucket = "images-raw-${data.aws_caller_identity.current.account_id}-${var.aws_region}"

  tags = {
    Name        = "images-raw"
    Environment = var.environment
  }
}

resource "aws_s3_bucket_server_side_encryption_configuration" "raw" {
  bucket = aws_s3_bucket.raw.bucket

  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

resource "aws_s3_bucket_public_access_block" "raw" {
  bucket = aws_s3_bucket.raw.bucket

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

# S3 Event Notification to SQS
resource "aws_s3_bucket_notification" "raw" {
  bucket = aws_s3_bucket.raw.bucket

  queue {
    queue_arn = aws_sqs_queue.processing.arn
    events    = ["s3:ObjectCreated:*"]

    filter_prefix = "uploads/"
    filter_suffix = ".jpg"
  }

  queue {
    queue_arn = aws_sqs_queue.processing.arn
    events    = ["s3:ObjectCreated:*"]

    filter_prefix = "uploads/"
    filter_suffix = ".png"
  }

  queue {
    queue_arn = aws_sqs_queue.processing.arn
    events    = ["s3:ObjectCreated:*"]

    filter_prefix = "uploads/"
    filter_suffix = ".gif"
  }

  queue {
    queue_arn = aws_sqs_queue.processing.arn
    events    = ["s3:ObjectCreated:*"]

    filter_prefix = "uploads/"
    filter_suffix = ".webp"
  }
}

# Processed Images Bucket
resource "aws_s3_bucket" "processed" {
  bucket = "images-processed-${data.aws_caller_identity.current.account_id}-${var.aws_region}"

  tags = {
    Name        = "images-processed"
    Environment = var.environment
  }
}

# Thumbnails Bucket
resource "aws_s3_bucket" "thumbnails" {
  bucket = "images-thumbnails-${data.aws_caller_identity.current.account_id}-${var.aws_region}"

  tags = {
    Name        = "images-thumbnails"
    Environment = var.environment
  }
}

# Failed Images Bucket
resource "aws_s3_bucket" "failed" {
  bucket = "images-failed-${data.aws_caller_identity.current.account_id}-${var.aws_region}"

  tags = {
    Name        = "images-failed"
    Environment = var.environment
  }
}

# =============================================================================
# SQS Queue
# =============================================================================

resource "aws_sqs_queue" "processing" {
  name                       = "${var.environment}-image-processing-queue"
  visibility_timeout_seconds = 300
  message_retention_seconds  = 86400  # 1 day
  receive_wait_time_seconds  = 20

  redrive_policy = jsonencode({
    deadLetterTargetArn = aws_sqs_queue.processing_dlq.arn
    maxReceiveCount     = 3
  })

  kms_master_key_id = "alias/aws/sqs"

  tags = {
    Name        = "${var.environment}-image-processing-queue"
    Environment = var.environment
  }
}

resource "aws_sqs_queue" "processing_dlq" {
  name                      = "${var.environment}-image-processing-dlq"
  message_retention_seconds = 1209600  # 14 days

  kms_master_key_id = "alias/aws/sqs"

  tags = {
    Name        = "${var.environment}-image-processing-dlq"
    Environment = var.environment
  }
}

# SQS Queue Policy (allow S3 to send messages)
resource "aws_sqs_queue_policy" "processing" {
  queue_url = aws_sqs_queue.processing.url

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Principal = {
          Service = "s3.amazonaws.com"
        }
        Action = "sqs:SendMessage"
        Resource = aws_sqs_queue.processing.arn
        Condition = {
          ArnEquals = {
            "aws:SourceArn" = aws_s3_bucket.raw.arn
          }
        }
      }
    ]
  })
}

# =============================================================================
# Step Functions State Machine
# =============================================================================

resource "aws_sfn_state_machine" "image_processing" {
  name     = "${var.environment}-image-processing-workflow"
  role_arn = aws_iam_role.step_functions.arn
  type     = "STANDARD"

  definition = jsonencode({
    Comment = "Image Processing Workflow"
    StartAt = "ValidateImage"
    States = {
      ValidateImage = {
        Type  = "Task"
        Resource = aws_lambda_function.validator.invoke_arn
        InputPath = "$"
        OutputPath = "$.Payload"
        Retry = [{
          ErrorEquals     = ["States.TaskFailed"]
          IntervalSeconds = 1
          MaxAttempts     = 3
          BackoffRate     = 2
        }]
        Catch = [{
          ErrorEquals = ["States.ALL"]
          ResultPath  = "$.error"
          Next        = "HandleFailure"
        }]
        Next = "GenerateThumbnails"
      }
      GenerateThumbnails = {
        Type  = "Task"
        Resource = aws_lambda_function.thumbnail_generator.invoke_arn
        InputPath = "$"
        OutputPath = "$.Payload"
        Retry = [{
          ErrorEquals     = ["States.TaskFailed"]
          IntervalSeconds = 1
          MaxAttempts     = 3
          BackoffRate     = 2
        }]
        Catch = [{
          ErrorEquals = ["States.ALL"]
          ResultPath  = "$.error"
          Next        = "HandleFailure"
        }]
        Next = "OptimizeImage"
      }
      OptimizeImage = {
        Type  = "Task"
        Resource = aws_lambda_function.optimizer.invoke_arn
        InputPath = "$"
        OutputPath = "$.Payload"
        Retry = [{
          ErrorEquals     = ["States.TaskFailed"]
          IntervalSeconds = 1
          MaxAttempts     = 3
          BackoffRate     = 2
        }]
        Catch = [{
          ErrorEquals = ["States.ALL"]
          ResultPath  = "$.error"
          Next        = "HandleFailure"
        }]
        Next = "AnalyzeImage"
      }
      AnalyzeImage = {
        Type = "Parallel"
        Branches = [{
          StartAt = "DetectLabels"
          States = {
            DetectLabels = {
              Type  = "Task"
              Resource = aws_lambda_function.rekognition_analyzer.invoke_arn
              InputPath = "$"
              OutputPath = "$.Payload"
              End = true
            }
          }
        }]
        ResultPath = "$.rekognition"
        Next = "WriteMetadata"
      }
      WriteMetadata = {
        Type  = "Task"
        Resource = aws_lambda_function.metadata_writer.invoke_arn
        InputPath = "$"
        OutputPath = "$.Payload"
        Next = "Success"
      }
      HandleFailure = {
        Type  = "Task"
        Resource = aws_lambda_function.failure_handler.invoke_arn
        InputPath = "$"
        OutputPath = "$.Payload"
        Next = "Fail"
      }
      Success = {
        Type = "Succeed"
      }
      Fail = {
        Type  = "Fail"
        Error = "ImageProcessingFailed"
        Cause = "Image processing workflow failed"
      }
    }
  })

  logging_configuration {
    level                  = "ALL"
    include_execution_data = true
    log_destination        = "${aws_cloudwatch_log_group.step_functions.arn}:*"
  }

  tracing_configuration {
    enabled = true
  }

  tags = {
    Name        = "${var.environment}-image-processing-workflow"
    Environment = var.environment
  }
}

# =============================================================================
# DynamoDB Metadata Table
# =============================================================================

resource "aws_dynamodb_table" "metadata" {
  name           = "${var.environment}-image-processing-metadata"
  billing_mode   = "PAY_PER_REQUEST"
  hash_key       = "image_id"

  attribute {
    name = "image_id"
    type = "S"
  }

  attribute {
    name = "status"
    type = "S"
  }

  attribute {
    name = "created_at"
    type = "N"
  }

  global_secondary_index {
    name            = "StatusIndex"
    hash_key        = "status"
    projection_type = "ALL"
  }

  global_secondary_index {
    name            = "CreatedAtIndex"
    hash_key        = "created_at"
    projection_type = "ALL"
  }

  point_in_time_recovery {
    enabled = true
  }

  tags = {
    Name        = "${var.environment}-image-processing-metadata"
    Environment = var.environment
  }
}

# =============================================================================
# CloudFront Distribution
# =============================================================================

resource "aws_cloudfront_origin_access_identity" "oai" {
  comment = "OAI for image processing buckets"
}

resource "aws_cloudfront_distribution" "images" {
  origin {
    domain_name = aws_s3_bucket.processed.bucket_regional_domain_name
    origin_id   = "processed-bucket"

    s3_origin_config {
      origin_access_identity = aws_cloudfront_origin_access_identity.oai.cloudfront_access_identity_path
    }
  }

  origin {
    domain_name = aws_s3_bucket.thumbnails.bucket_regional_domain_name
    origin_id   = "thumbnails-bucket"

    s3_origin_config {
      origin_access_identity = aws_cloudfront_origin_access_identity.oai.cloudfront_access_identity_path
    }
  }

  default_cache_behavior {
    allowed_methods  = ["GET", "HEAD", "OPTIONS"]
    cached_methods   = ["GET", "HEAD"]
    target_origin_id = "processed-bucket"

    forwarded_values {
      query_string = false
      headers      = []
    }

    viewer_protocol_policy = "redirect-to-https"
    min_ttl                = 0
    default_ttl            = 2592000  # 30 days
    max_ttl                = 2592000

    compress = true
  }

  ordered_cache_behavior {
    path_pattern     = "/thumbnails/*"
    allowed_methods  = ["GET", "HEAD", "OPTIONS"]
    cached_methods   = ["GET", "HEAD"]
    target_origin_id = "thumbnails-bucket"

    forwarded_values {
      query_string = false
      headers      = []
    }

    viewer_protocol_policy = "redirect-to-https"
    min_ttl                = 0
    default_ttl            = 604800  # 7 days
    max_ttl                = 604800

    compress = true
  }

  enabled             = true
  is_ipv6_enabled     = true
  comment             = "Image processing CDN"
  default_root_object = ""

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    cloudfront_default_certificate = true
  }

  tags = {
    Name        = "${var.environment}-images-cdn"
    Environment = var.environment
  }
}

# =============================================================================
# CloudWatch Alarms
# =============================================================================

resource "aws_cloudwatch_metric_alarm" "step_functions_failures" {
  alarm_name          = "${var.environment}-step-functions-failures"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = 2
  metric_name         = "ExecutionsFailed"
  namespace           = "AWS/States"
  period              = 300
  statistic           = "Sum"
  threshold           = 5
  alarm_description   = "Step Functions execution failures"
  alarm_actions       = [aws_sns_topic.alerts.arn]

  dimensions = {
    StateMachineArn = aws_sfn_state_machine.image_processing.arn
  }

  tags = {
    Name        = "${var.environment}-step-functions-failures"
    Environment = var.environment
  }
}

resource "aws_cloudwatch_metric_alarm" "dlq_messages" {
  alarm_name          = "${var.environment}-image-processing-dlq-messages"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = 1
  metric_name         = "ApproximateNumberOfMessagesVisible"
  namespace           = "AWS/SQS"
  period              = 60
  statistic           = "Sum"
  threshold           = 0
  alarm_description   = "Messages in image processing DLQ"
  alarm_actions       = [aws_sns_topic.alerts.arn]

  dimensions = {
    QueueName = aws_sqs_queue.processing_dlq.name
  }

  tags = {
    Name        = "${var.environment}-dlq-alarm"
    Environment = var.environment
  }
}
```

---

## 💰 Cost Breakdown

**Monthly cost estimate for 100K images:**

| Component | Unit Cost | Quantity | Monthly Cost |
|-----------|-----------|----------|--------------|
| **S3 Storage** | $0.023/GB (standard) | 200 GB raw + 50 GB processed + 10 GB thumbnails | ~$6.00 |
| **S3 Requests** | $0.005/1K PUT, $0.0004/1K GET | 100K PUT + 500K GET | ~$0.70 |
| **S3 Transfer Acceleration** | Optional | - | $0 |
| **SQS** | $0.40/million requests | 200K requests | ~$0.08 |
| **Step Functions** | $25/million state transitions | 100K × 10 transitions | ~$2.50 |
| **Lambda** | $0.0000166667/GB-s | 100K invocations, 512MB avg, 2s duration | ~$17.00 |
| **DynamoDB** | $1.25/million writes, $0.25/million reads | 100K writes, 200K reads | ~$0.18 |
| **Rekognition** | $1.00/1K images (labels) + $1.50/1K (text) + $3.00/1K (moderation) | 100K images | ~$550.00 |
| **CloudFront** | $0.085/GB (first 10TB) + $0.0075/1K requests | 500 GB + 1M requests | ~$50.00 |
| **CloudWatch** | Logs + Alarms | ~2 GB + 10 alarms | ~$3.00 |
| **Total** | | | **~$629/month** |

*Note: Rekognition is the largest cost component. Consider disabling text detection or moderation if not needed.*

### Cost Optimization Tips

| Strategy | Savings | Trade-off |
|----------|---------|-----------|
| Skip Rekognition for trusted users | ~$550/month | No AI analysis |
| Use Rekognition only for moderation | ~$300/month | Labels/text not available |
| Reduce Lambda memory to 256MB | ~$8.50/month | Slightly longer execution |
| Reduce CloudFront TTL | Variable | More S3 requests |
| Use S3 IA for processed images >30 days | ~$1-2/month | Retrieval fees if accessed |

---

## 🛠️ Troubleshooting Guide

### S3 Event Issues

| Issue | Solution |
|-------|----------|
| Events not triggering | Verify bucket notification configuration, check SQS queue policy |
| Duplicate events | S3 may deliver duplicates; implement idempotency in Lambda |
| Events for wrong files | Check filter prefix/suffix configuration |

### Step Functions Issues

| Issue | Solution |
|-------|----------|
| Execution failing at specific step | Check CloudWatch Logs for that Lambda function |
| Timeout errors | Increase Lambda timeout, reduce image size limits |
| State machine not starting | Verify IAM role has lambda:InvokeFunction permissions |

### Lambda Issues

| Issue | Solution |
|-------|----------|
| Memory exceeded | Increase Lambda memory, optimize image processing code |
| Timeout on large images | Increase timeout, reject files >50MB at upload |
| Import errors | Include dependencies in Lambda layer (Pillow, etc.) |

### CloudWatch Logs Insights Queries

```sql
-- Find failed image processing
fields @timestamp, @message
| filter @message like /ERROR/
| sort @timestamp desc
| limit 100

-- Find slow processing by step
fields @timestamp, @message, @duration
| parse @message '"step": "*"' as step
| stats avg(@duration) as avgDuration by step
| sort avgDuration desc

-- Find Rekognition errors
fields @timestamp, @message
| filter @message like /Rekognition/ or @message like /Throttling/
| sort @timestamp desc
| limit 50

-- Find images by status
fields @timestamp, @message
| parse @message '"image_id": "*"' as image_id
| parse @message '"status": "*"' as status
| stats count() by status
```

---

## 🎓 Learning Resources

- [Amazon S3 Event Notifications](https://docs.aws.amazon.com/AmazonS3/latest/userguide/NotificationHowTo.html)
- [AWS Step Functions Documentation](https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html)
- [Lambda Image Processing Best Practices](https://aws.amazon.com/blogs/compute/resizing-images-with-aws-lambda/)
- [Amazon Rekognition Developer Guide](https://docs.aws.amazon.com/rekognition/latest/dg/what-is.html)
- [CloudFront for Dynamic Content](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistributionS3.html)

---

*Prompt Version: 1.0 | Last Updated: March 2026 | Author: AWS Prompt Guide*
