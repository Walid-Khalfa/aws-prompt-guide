# Least-Privilege IAM Policy Generator

## 📋 The Prompt

```
Create a least-privilege IAM policy for AWS resources based on the following requirements:

## Service & Actions

I need an IAM policy for a [SERVICE TYPE: e.g., Lambda function / EC2 instance / ECS task / IAM Role] that needs to perform these actions:

[ACTION LIST - describe in plain English, e.g.]:
- Read objects from a specific S3 bucket named "my-app-data"
- Write logs to CloudWatch Logs with log group "/aws/lambda/my-function"
- Send messages to an SQS queue named "my-processing-queue"
- Put items into a DynamoDB table named "my-table"
- Access Secrets Manager to retrieve a secret named "prod/db/credentials"

## Resource Constraints

Apply these resource-level restrictions:
- S3: Only access bucket "my-app-data" and only the prefix "uploads/"
- CloudWatch Logs: Only the specific log group mentioned above
- SQS: Only the specific queue ARN
- DynamoDB: Only the specific table, no admin actions
- Secrets Manager: Only the GetSecretValue action on the specific secret

## Conditions

Apply these additional conditions:
- Require MFA authentication for sensitive actions (Secrets Manager)
- Restrict access to specific VPC endpoints (if applicable)
- Restrict access to specific AWS regions (e.g., us-east-1, us-west-2)
- Deny access outside of business hours (optional, 9 AM - 6 PM UTC)

## Deliverables

Provide the following in your response:

### 1. IAM Policy JSON
- Complete, valid IAM policy document
- Use explicit Deny statements where appropriate
- Include proper Resource ARNs (not wildcards)
- Add Condition blocks for all specified constraints
- Follow AWS IAM policy grammar and best practices

### 2. Policy Explanation
For each statement in the policy:
- Explain what actions it allows/denies
- Explain why each resource constraint is applied
- Explain each condition and its purpose
- Identify any potential gaps or overly permissive settings

### 3. Terraform Implementation
Provide Terraform code to create:
- `aws_iam_policy` resource with the policy document
- `aws_iam_role` resource (if applicable)
- `aws_iam_role_policy_attachment` to attach the policy
- Include proper tags (Name, Environment, Project, Owner)

### 4. Validation Steps
Provide commands and steps to:
- Validate the policy syntax using AWS CLI
- Test the policy using IAM Policy Simulator
- Use IAM Access Analyzer to generate policy recommendations
- Verify the policy works with CloudTrail logs

### 5. Security Analysis
- Identify the principle of least privilege applications
- Highlight any remaining risks or considerations
- Suggest additional hardening if applicable
- Explain how this aligns with AWS security best practices

### 6. Troubleshooting Guide
- Common "AccessDenied" errors and how to diagnose them
- How to use CloudTrail to investigate permission issues
- How to use IAM Access Analyzer for policy refinement
- CloudWatch Logs Insights queries to find denied actions

## Best Practices to Follow

1. **Least Privilege**: Grant only the minimum permissions required
2. **Resource-Level Permissions**: Use specific ARNs, never "*" unless absolutely necessary
3. **Conditions**: Use conditions to add context-aware restrictions
4. **Explicit Denies**: Use explicit deny statements for security boundaries
5. **Policy Size**: Keep policies under the 6,144 character limit
6. **Versioning**: Use policy versions for rollback capability
7. **Documentation**: Comment and document all policy decisions

## Output Format

Structure your response with clear headings. Use code blocks with language specifiers (json, hcl, bash). Include comments explaining key security decisions. Provide copy-paste ready configurations.
```

---

## 📖 Context & Documentation

### Prerequisites

Before using this prompt, ensure you have:

| Requirement | Details |
|-------------|---------|
| **AWS Account** | Active AWS account with IAM permissions to create policies and roles |
| **AWS CLI** | Version 2.x installed and configured (`aws configure`) |
| **IAM Permissions** | `iam:CreatePolicy`, `iam:CreateRole`, `iam:AttachRolePolicy`, `iam:SimulatePrincipalPolicy` |
| **Understanding of IAM** | Basic knowledge of IAM concepts (users, roles, policies, actions, resources) |

### Use Case

**Who is this for?**
- **Beginners**: Learning IAM policy structure and best practices
- **Intermediate Developers**: Need secure policies for applications without over-permissioning
- **Security Teams**: Auditing and refining existing IAM policies
- **DevOps Engineers**: Creating reusable policy templates for CI/CD pipelines

**What problem does this solve?**
- Eliminates the common anti-pattern of using `Action: "*"` and `Resource: "*"`
- Reduces security audit findings related to overly permissive IAM
- Provides a repeatable process for generating secure policies
- Saves time (typically 30-60 minutes per policy manually)

### Expected Outcome

After using this prompt, developers will have:

✅ A least-privilege IAM policy tailored to their specific use case
✅ Complete Terraform code for infrastructure as code deployment
✅ Understanding of each permission and why it's needed
✅ Validation steps to test the policy before production use
✅ Security analysis identifying any remaining risks
✅ Troubleshooting guide for common permission issues

### Troubleshooting Tips

| Issue | Solution |
|-------|----------|
| **"AccessDenied" on specific action** | Check CloudTrail logs for the exact denied action, verify the policy includes that action with correct resource ARN |
| **Policy validation fails** | Use `aws iam validate-policy-document` CLI command to check syntax, ensure proper JSON structure |
| **IAM Policy Simulator shows denied** | Verify resource ARNs match exactly (including account ID and region), check condition expressions |
| **Secrets Manager access fails** | Ensure both `secretsmanager:GetSecretValue` permission AND KMS decrypt permission for the secret's encryption key |
| **S3 access denied despite policy** | Check S3 bucket policy (may override IAM policy), verify bucket name and prefix in resource ARN |
| **Condition not working as expected** | Verify condition key names (case-sensitive), check operator (StringEquals vs StringLike), test with IAM Policy Simulator |
| **Policy exceeds size limit** | Split into multiple policies, remove redundant statements, use policy variables to reduce duplication |

---

## 🏗️ AWS Services & Best Practices

### AWS Services Utilized

| Service | Purpose |
|---------|---------|
| **AWS IAM** | Core service for creating policies, roles, and managing access |
| **IAM Access Analyzer** | Generates policy recommendations based on CloudTrail activity |
| **IAM Policy Simulator** | Tests policies before deployment to verify permissions |
| **AWS CloudTrail** | Audits API calls and diagnoses permission issues |
| **Amazon S3** | Example resource for demonstrating bucket/object-level permissions |
| **Amazon DynamoDB** | Example resource for demonstrating table-level permissions |
| **Amazon SQS** | Example resource for demonstrating queue-level permissions |
| **AWS Secrets Manager** | Example resource for demonstrating secret access with conditions |
| **Amazon CloudWatch Logs** | Example resource for demonstrating log stream permissions |
| **AWS KMS** | Required for Secrets Manager decryption operations |

### AWS Well-Architected Framework Alignment

| Pillar | Implementation |
|--------|----------------|
| **Operational Excellence** | Policies as code (Terraform), versioned policies, documented validation steps |
| **Security** | Least privilege, resource-level constraints, MFA conditions, explicit denies |
| **Reliability** | Policy versions for rollback, testing with Policy Simulator before deployment |
| **Performance Efficiency** | N/A (IAM has no performance impact) |
| **Cost Optimization** | N/A (IAM is free), but prevents costly security breaches |

### Security Best Practices

1. **Least Privilege Principle**: Grant only the permissions required for specific tasks
2. **Resource-Level Permissions**: Specify exact ARNs instead of wildcards
3. **Conditions for Context**: Add MFA, time, IP, and VPC endpoint conditions
4. **Explicit Deny Statements**: Create security boundaries that override allows
5. **No Wildcards**: Avoid `Action: "*"` and `Resource: "*"` patterns
6. **Service Control Policies (SCPs)**: Consider organization-level restrictions
7. **Regular Audits**: Use IAM Access Analyzer to review and refine policies quarterly
8. **Policy Versions**: Maintain version history for rollback capability

### Common IAM Policy Patterns

| Pattern | Use Case | Example |
|---------|----------|---------|
| **Read-Only S3** | Lambda reading config files | `s3:GetObject` on specific bucket/prefix |
| **DynamoDB CRUD** | Application data access | `dynamodb:GetItem`, `PutItem`, `UpdateItem`, `DeleteItem` |
| **CloudWatch Logs** | Any Lambda/function logging | `logs:CreateLogGroup`, `CreateLogStream`, `PutLogEvents` |
| **Secrets Manager** | Database credentials access | `secretsmanager:GetSecretValue` with MFA condition |
| **SQS Producer** | Send messages to queue | `sqs:SendMessage` on specific queue ARN |
| **S3 Upload** | Put objects with encryption | `s3:PutObject` with `s3:x-amz-server-side-encryption` condition |

---

## 📝 Example: Complete IAM Policy

Here's a complete example generated from this prompt:

### Scenario
A Lambda function that:
- Reads user uploads from S3 bucket `my-app-data` (prefix: `uploads/`)
- Processes images and stores metadata in DynamoDB table `image-metadata`
- Sends processing notifications to SQS queue `processing-notifications`
- Logs to CloudWatch Logs group `/aws/lambda/image-processor`
- Retrieves database credentials from Secrets Manager

### Generated IAM Policy

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "AllowS3ReadUploads",
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:ListBucket"
      ],
      "Resource": [
        "arn:aws:s3:::my-app-data",
        "arn:aws:s3:::my-app-data/uploads/*"
      ]
    },
    {
      "Sid": "AllowDynamoDBCrud",
      "Effect": "Allow",
      "Action": [
        "dynamodb:GetItem",
        "dynamodb:PutItem",
        "dynamodb:UpdateItem",
        "dynamodb:DeleteItem",
        "dynamodb:Query",
        "dynamodb:Scan"
      ],
      "Resource": "arn:aws:dynamodb:us-east-1:123456789012:table/image-metadata"
    },
    {
      "Sid": "AllowSQSSendMessage",
      "Effect": "Allow",
      "Action": "sqs:SendMessage",
      "Resource": "arn:aws:sqs:us-east-1:123456789012:processing-notifications"
    },
    {
      "Sid": "AllowCloudWatchLogs",
      "Effect": "Allow",
      "Action": [
        "logs:CreateLogGroup",
        "logs:CreateLogStream",
        "logs:PutLogEvents"
      ],
      "Resource": "arn:aws:logs:us-east-1:123456789012:log-group:/aws/lambda/image-processor:*"
    },
    {
      "Sid": "AllowSecretsManagerWithMFA",
      "Effect": "Allow",
      "Action": "secretsmanager:GetSecretValue",
      "Resource": "arn:aws:secretsmanager:us-east-1:123456789012:secret:prod/db/credentials-*",
      "Condition": {
        "Bool": {
          "aws:MultiFactorAuthPresent": "true"
        }
      }
    },
    {
      "Sid": "AllowKMSDecryptForSecrets",
      "Effect": "Allow",
      "Action": "kms:Decrypt",
      "Resource": "arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012",
      "Condition": {
        "StringEquals": {
          "kms:ViaService": "secretsmanager.us-east-1.amazonaws.com"
        }
      }
    },
    {
      "Sid": "DenyNonProductionRegions",
      "Effect": "Deny",
      "Action": "*",
      "Resource": "*",
      "Condition": {
        "StringNotEquals": {
          "aws:RequestedRegion": [
            "us-east-1",
            "us-west-2"
          ]
        }
      }
    }
  ]
}
```

### Terraform Implementation

```hcl
# IAM Policy
resource "aws_iam_policy" "image_processor_policy" {
  name        = "image-processor-policy"
  description = "Least-privilege policy for image processor Lambda function"
  
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid    = "AllowS3ReadUploads"
        Effect = "Allow"
        Action = [
          "s3:GetObject",
          "s3:ListBucket"
        ]
        Resource = [
          "arn:aws:s3:::my-app-data",
          "arn:aws:s3:::my-app-data/uploads/*"
        ]
      },
      {
        Sid    = "AllowDynamoDBCrud"
        Effect = "Allow"
        Action = [
          "dynamodb:GetItem",
          "dynamodb:PutItem",
          "dynamodb:UpdateItem",
          "dynamodb:DeleteItem",
          "dynamodb:Query",
          "dynamodb:Scan"
        ]
        Resource = "arn:aws:dynamodb:us-east-1:123456789012:table/image-metadata"
      },
      {
        Sid    = "AllowSQSSendMessage"
        Effect = "Allow"
        Action = "sqs:SendMessage"
        Resource = "arn:aws:sqs:us-east-1:123456789012:processing-notifications"
      },
      {
        Sid    = "AllowCloudWatchLogs"
        Effect = "Allow"
        Action = [
          "logs:CreateLogGroup",
          "logs:CreateLogStream",
          "logs:PutLogEvents"
        ]
        Resource = "arn:aws:logs:us-east-1:123456789012:log-group:/aws/lambda/image-processor:*"
      },
      {
        Sid    = "AllowSecretsManagerWithMFA"
        Effect = "Allow"
        Action = "secretsmanager:GetSecretValue"
        Resource = "arn:aws:secretsmanager:us-east-1:123456789012:secret:prod/db/credentials-*"
        Condition = {
          Bool = {
            aws:MultiFactorAuthPresent = "true"
          }
        }
      },
      {
        Sid    = "AllowKMSDecryptForSecrets"
        Effect = "Allow"
        Action = "kms:Decrypt"
        Resource = "arn:aws:kms:us-east-1:123456789012:key/12345678-1234-1234-1234-123456789012"
        Condition = {
          StringEquals = {
            kms:ViaService = "secretsmanager.us-east-1.amazonaws.com"
          }
        }
      },
      {
        Sid    = "DenyNonProductionRegions"
        Effect = "Deny"
        Action = "*"
        Resource = "*"
        Condition = {
          StringNotEquals = {
            aws:RequestedRegion = ["us-east-1", "us-west-2"]
          }
        }
      }
    ]
  })

  tags = {
    Name        = "image-processor-policy"
    Environment = "production"
    Project     = "image-processing"
    Owner       = "platform-team"
  }
}

# IAM Role for Lambda
resource "aws_iam_role" "image_processor_role" {
  name = "image-processor-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = "sts:AssumeRole"
        Effect = "Allow"
        Principal = {
          Service = "lambda.amazonaws.com"
        }
      }
    ]
  })

  tags = {
    Name        = "image-processor-role"
    Environment = "production"
    Project     = "image-processing"
    Owner       = "platform-team"
  }
}

# Attach Policy to Role
resource "aws_iam_role_policy_attachment" "image_processor_attachment" {
  role       = aws_iam_role.image_processor_role.name
  policy_arn = aws_iam_policy.image_processor_policy.arn
}

# Attach AWS Managed Policy for Lambda basic execution
resource "aws_iam_role_policy_attachment" "lambda_basic_execution" {
  role       = aws_iam_role.image_processor_role.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}
```

---

## 🔍 Validation Steps

### 1. Validate Policy Syntax

```bash
# Validate policy document syntax
aws iam validate-policy-document \
  --policy-document file://policy.json \
  --region us-east-1
```

### 2. Test with IAM Policy Simulator

```bash
# Simulate permissions for the role
aws iam simulate-principal-policy \
  --policy-source-arn arn:aws:iam::123456789012:role/image-processor-role \
  --action-names s3:GetObject dynamodb:PutItem sqs:SendMessage \
  --resource-arns \
    "arn:aws:s3:::my-app-data/uploads/test.jpg" \
    "arn:aws:dynamodb:us-east-1:123456789012:table/image-metadata" \
    "arn:aws:sqs:us-east-1:123456789012:processing-notifications"
```

### 3. Generate Recommendations with Access Analyzer

```bash
# Generate policy based on CloudTrail activity (last 7 days)
aws iam generate-organizations-access-report \
  --organization-id o-1234567890

# Or use Access Analyzer for specific account
aws accessanalyzer start-policy-generation \
  --analyze-resource resourceType=AWS::Lambda::Function,resourceArn=arn:aws:lambda:us-east-1:123456789012:function:image-processor
```

### 4. Verify with CloudTrail

```bash
# Check for AccessDenied errors in CloudTrail
aws cloudtrail lookup-events \
  --lookup-attributes AttributeKey=EventName,AttributeValue=AccessDenied \
  --start-time $(date -d "7 days ago" +%Y-%m-%dT%H:%M:%SZ) \
  --end-time $(date +%Y-%m-%dT%H:%M:%SZ) \
  --max-results 50
```

---

## 🛠️ Troubleshooting Guide

### Common AccessDenied Errors

| Error | Cause | Solution |
|-------|-------|----------|
| `User is not authorized to perform: s3:GetObject` | Missing S3 permission or wrong resource ARN | Verify bucket name and object prefix in policy |
| `AccessDeniedException on DynamoDB` | Missing table-level permissions | Add specific table ARN, check region in ARN |
| `KMS access denied` | Missing KMS Decrypt permission | Add KMS key policy with `kms:Decrypt` action |
| `Secrets Manager access denied` | Missing MFA or wrong secret ARN | Ensure MFA condition is met, verify secret ARN pattern |
| `SQS SendMessage failed` | Queue ARN mismatch or missing permission | Verify queue ARN includes correct account ID and region |

### CloudWatch Logs Insights Queries

```sql
-- Find all AccessDenied errors in the last 24 hours
fields @timestamp, @message
| filter @message like /AccessDenied/
| sort @timestamp desc
| limit 100

-- Find denied actions by service
fields @timestamp, @message
| filter @message like /AccessDenied/
| parse @message "action: *" as action
| stats count() by action
| sort count() desc

-- Find denied resources
fields @timestamp, @message
| filter @message like /AccessDenied/
| parse @message "resource: *" as resource
| stats count() by resource
| sort count() desc
```

### IAM Access Analyzer Workflow

1. **Enable Access Analyzer** in your AWS account
2. **Wait 24-48 hours** for CloudTrail data collection
3. **Generate policy recommendations** based on actual activity
4. **Review and refine** the generated policy
5. **Deploy** the refined policy with Terraform

---

## 📊 Security Analysis

### Least Privilege Applications

| Principle | Implementation |
|-----------|----------------|
| **Minimum Permissions** | Only specific actions required for the use case |
| **Resource Constraints** | ARNs specify exact buckets, tables, queues |
| **Conditions** | MFA required for Secrets Manager, region restrictions |
| **Explicit Deny** | Deny all actions outside approved regions |
| **No Wildcards** | No `*` in actions or resources (except log group pattern) |

### Remaining Risks & Considerations

| Risk | Mitigation |
|------|------------|
| **Overly broad log group pattern** | Use exact log group ARN if only one stream is needed |
| **KMS key ARN hardcoded** | Use Terraform data source to reference KMS key dynamically |
| **MFA condition may break automation** | Consider removing MFA for machine-to-machine access, use IAM Roles Anywhere |
| **Region deny may break DR** | Add DR region to allowed regions list |

### Additional Hardening Suggestions

1. **Add IP Conditions**: Restrict access to corporate IP ranges
2. **Add VPC Endpoint Conditions**: Require traffic through VPC endpoints
3. **Add Time Conditions**: Restrict access to business hours for non-production
4. **Use Permission Boundaries**: Set maximum permissions for the role
5. **Enable CloudTrail Logging**: Audit all IAM policy usage

---

## 💡 Prompt Variations

| Variation | Use Case |
|-----------|----------|
| **EC2 Instance Role** | Generate policy for EC2 instances accessing S3, CloudWatch |
| **ECS Task Role** | Generate policy for containers accessing DynamoDB, Secrets Manager |
| **Cross-Account Role** | Generate trust policy + permissions for cross-account access |
| **Read-Only Auditor** | Generate read-only policy for security auditing across services |
| **CI/CD Pipeline Role** | Generate policy for GitHub Actions/OIDC to deploy to AWS |
| **Developer Sandbox** | Generate policy with resource tags for developer environments |

---

## 🎓 Learning Resources

- [IAM Policy Documentation](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html)
- [IAM Policy Simulator](https://policysim.aws.amazon.com/)
- [IAM Access Analyzer](https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html)
- [AWS IAM Best Practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)
- [Condition Keys Reference](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html)
- [AWS Global Condition Keys](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html)

---

*Prompt Version: 1.0 | Last Updated: March 2026 | Author: AWS Prompt Guide*
