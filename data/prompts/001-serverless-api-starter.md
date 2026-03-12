# Production-Ready Serverless API Starter

## 📋 The Prompt

```
Create a production-ready serverless REST API on AWS with the following specifications:

## Architecture Requirements

Build a complete serverless API with:
1. **AWS Lambda** functions (Node.js 20.x runtime) for business logic
2. **Amazon API Gateway** (REST API, HTTP API) as the API layer
3. **Amazon DynamoDB** for data persistence with proper table and GSI design
4. **Amazon Cognito** for user authentication (JWT-based)
5. **AWS X-Ray** for distributed tracing
6. **Amazon CloudWatch** for logging, metrics, and alarms

## Functional Requirements

The API should implement a "Task Management" system with these endpoints:
- POST /tasks - Create a new task
- GET /tasks - List all tasks (with pagination)
- GET /tasks/{id} - Get a specific task
- PUT /tasks/{id} - Update a task
- DELETE /tasks/{id} - Delete a task

Each task has: id, userId, title, description, status (pending/in-progress/completed), createdAt, updatedAt

## Security Requirements

1. **Authentication**: All endpoints require valid JWT from Cognito User Pool
2. **Authorization**: Users can only access their own tasks (userId-based isolation)
3. **Input Validation**: Validate all request bodies with strict schemas
4. **Rate Limiting**: Configure API Gateway throttling (1000 req/sec, burst 2000)
5. **CORS**: Enable CORS for specified origins only
6. **IAM Roles**: Lambda execution role with least-privilege permissions
7. **Encryption**: Enable encryption at rest (DynamoDB) and in transit (TLS 1.2+)

## Observability Requirements

1. **Structured Logging**: JSON-formatted logs with correlation IDs
2. **Custom Metrics**: Track business metrics (tasks created, completed, etc.)
3. **Alarms**:
   - Lambda error rate > 1% triggers SNS notification
   - Lambda duration p95 > 2 seconds triggers alert
   - API Gateway 4XX/5XX error rate > 2% triggers alert
   - DynamoDB throttled requests > 0 triggers alert
4. **X-Ray Tracing**: Enable active tracing on Lambda and API Gateway
5. **CloudWatch Dashboard**: Create operational dashboard with key metrics

## Cost Optimization

1. **Lambda**: Use provisioned concurrency only for critical paths (configure 5 concurrent executions)
2. **DynamoDB**: Use on-demand capacity mode with auto-scaling limits
3. **API Gateway**: Enable caching for GET requests (TTL 60 seconds)
4. **Log Retention**: Set CloudWatch log retention to 14 days
5. **Include cost estimate** for 1 million API calls/month

## Infrastructure as Code

Provide complete Terraform configuration including:
1. `main.tf` - Resource definitions
2. `variables.tf` - Input variables with descriptions
3. `outputs.tf` - Exported values (API endpoint, Cognito pool ID, etc.)
4. `lambda.tf` - Lambda functions with deployment packages
5. `api-gateway.tf` - API Gateway resources, methods, integrations
6. `dynamodb.tf` - Table, GSIs, backup configuration
7. `cognito.tf` - User pool, user pool client, authorizer
8. `iam.tf` - Least-privilege IAM roles and policies
9. `cloudwatch.tf` - Alarms, metrics, dashboard
10. `xray.tf` - Sampling rules and permissions

## Deliverables

Provide the following in your response:

### 1. Architecture Overview
- Explain the architecture with a text-based diagram
- Describe how requests flow through the system
- Explain security boundaries and data flow

### 2. Terraform Code
- Complete, working Terraform files
- Include provider configuration and backend setup (S3 + DynamoDB for state locking)
- Use modules where appropriate for reusability
- Include proper tagging strategy (Name, Environment, Project, Owner)

### 3. Lambda Function Code
- Complete Node.js 20.x code for all 5 endpoints
- Use async/await pattern with proper error handling
- Include input validation using a schema library (e.g., Zod or Joi)
- Implement structured logging with correlation IDs
- Include X-Ray instrumentation

### 4. Deployment Instructions
- Prerequisites (AWS CLI, Terraform, Node.js versions)
- Step-by-step deployment commands
- How to configure Cognito users
- How to test the API (sample curl commands or Postman collection)

### 5. Testing Guide
- How to obtain JWT token from Cognito
- Sample requests for each endpoint
- Expected responses and error cases
- How to verify CloudWatch logs and X-Ray traces

### 6. Cost Breakdown
- Itemized cost estimate for 1M requests/month
- Breakdown by service (Lambda, API Gateway, DynamoDB, Cognito, CloudWatch)
- Tips for further cost optimization

### 7. Troubleshooting Guide
- Common deployment errors and solutions
- How to debug Lambda function errors
- How to troubleshoot API Gateway 4XX/5XX errors
- How to diagnose DynamoDB permission issues
- CloudWatch Logs Insights queries for common investigations

## Best Practices to Follow

1. **AWS Well-Architected Framework**:
   - Operational Excellence: Infrastructure as Code, automated deployments
   - Security: Least privilege, defense in depth, encryption everywhere
   - Reliability: Error handling, retries with exponential backoff, DLQs
   - Performance Efficiency: Connection pooling, caching strategies
   - Cost Optimization: Right-sized resources, pay-per-use model

2. **Code Quality**:
   - Use ES Modules (import/export syntax)
   - Include JSDoc comments for functions
   - Implement proper error types and error messages
   - Use environment variables for configuration

3. **Security**:
   - Never log sensitive data (PII, tokens, passwords)
   - Use AWS Secrets Manager for any secrets (if needed)
   - Enable AWS WAF on API Gateway (provide configuration)
   - Implement request validation at API Gateway level

## Output Format

Structure your response with clear headings for each section. Use code blocks with language specifiers for all code. Include comments in code explaining key decisions. Provide copy-paste ready commands and configurations.
```

---

## 📖 Context & Documentation

### Prerequisites

Before using this prompt, ensure you have:

| Requirement | Details |
|-------------|---------|
| **AWS Account** | Active AWS account with administrative access (or IAM user with permissions to create Lambda, API Gateway, DynamoDB, Cognito, CloudWatch resources) |
| **AWS CLI** | Version 2.x installed and configured (`aws configure`) |
| **Terraform** | Version 1.5+ installed |
| **Node.js** | Version 20.x installed (for Lambda function development) |
| **Budget** | Estimated $10-50/month for development/testing (varies by usage) |

### Use Case

**Who is this for?**
- **Beginners**: Learning serverless architecture on AWS
- **Intermediate Developers**: Need a starter template for client projects
- **Teams**: Want a production-ready baseline for new microservices
- **Consultants**: Rapid prototyping for proofs-of-concept

**What problem does this solve?**
- Eliminates boilerplate setup time (typically 2-3 days of work)
- Ensures security best practices from day one
- Provides observability out of the box
- Reduces risk of misconfiguration

### Expected Outcome

After using this prompt, developers will have:

✅ A fully functional serverless REST API deployed to AWS
✅ Complete Infrastructure as Code (Terraform) for version control
✅ Authentication and authorization working end-to-end
✅ Monitoring dashboards and alarms configured
✅ Documentation for operations and troubleshooting
✅ Cost-optimized architecture (~$15-30/month for moderate usage)

### Troubleshooting Tips

| Issue | Solution |
|-------|----------|
| **Terraform apply fails with permission errors** | Ensure IAM user/role has `AdministratorAccess` or specific permissions for Lambda, API Gateway, DynamoDB, Cognito, CloudWatch, IAM |
| **Lambda function timeout** | Check VPC configuration (if Lambda is in VPC, ensure NAT Gateway for internet access if needed). Default timeout is 3 seconds; increase if needed |
| **Cognito authentication fails** | Verify Cognito User Pool Client ID, ensure app client is configured without client secret for JWT flow, check token expiration |
| **API Gateway 502 Bad Gateway** | Check Lambda execution role permissions, verify Lambda function returns proper API Gateway proxy response format |
| **DynamoDB access denied** | Verify IAM policy attached to Lambda role includes `dynamodb:*` actions on the specific table ARN |
| **X-Ray traces not appearing** | Ensure Lambda function has `AWSXRayDaemonWriteAccess` policy and `tracing: Active` is set in Lambda configuration |
| **CloudWatch alarms not triggering** | Verify metric names match exactly, check alarm threshold and evaluation periods, ensure Lambda is emitting custom metrics correctly |

---

## 🏗️ AWS Services & Best Practices

### AWS Services Utilized

| Service | Purpose |
|---------|---------|
| **AWS Lambda** | Compute layer - runs API business logic |
| **Amazon API Gateway** | API layer - handles HTTP requests, authentication, throttling |
| **Amazon DynamoDB** | Database - stores task data with single-digit millisecond latency |
| **Amazon Cognito** | Authentication - manages user pools and JWT tokens |
| **AWS X-Ray** | Tracing - provides end-to-end request tracing |
| **Amazon CloudWatch** | Observability - logs, metrics, alarms, dashboards |
| **Amazon SNS** | Notifications - sends alarm alerts via email/SMS |
| **AWS IAM** | Security - least-privilege access control |
| **AWS WAF** | Security - web application firewall (optional add-on) |
| **Amazon S3** | Storage - Terraform state backend, Lambda deployment packages |

### AWS Well-Architected Framework Alignment

| Pillar | Implementation |
|--------|----------------|
| **Operational Excellence** | Infrastructure as Code (Terraform), automated deployments, CloudWatch dashboards, runbooks included |
| **Security** | Least-privilege IAM, JWT authentication, encryption at rest and in transit, input validation, WAF integration |
| **Reliability** | Error handling with retries, DLQs for failed invocations, multi-AZ (Lambda/DynamoDB are multi-AZ by default) |
| **Performance Efficiency** | API Gateway caching, DynamoDB on-demand scaling, Lambda provisioned concurrency for critical paths |
| **Cost Optimization** | Pay-per-use pricing, on-demand DynamoDB, log retention policies, cost estimate provided |

### Security Best Practices

1. **Least Privilege IAM**: Lambda role only has permissions for specific DynamoDB table, CloudWatch Logs, and X-Ray
2. **Token-Based Authentication**: Cognito JWT tokens with proper expiration and refresh token flow
3. **Input Validation**: Request schemas validated at API Gateway and Lambda level
4. **Encryption**: TLS 1.2+ for data in transit, DynamoDB encryption at rest (AWS managed keys)
5. **Rate Limiting**: API Gateway throttling prevents DDoS and abuse
6. **CORS Configuration**: Restrictive origin policy prevents unauthorized cross-origin requests
7. **WAF Integration**: Optional AWS WAF rules for SQL injection and XSS protection

### Cost Optimization Strategies

1. **Lambda**: Pay only for compute time (1M requests ≈ $2-5/month)
2. **API Gateway**: HTTP API (cheaper than REST API) with caching enabled
3. **DynamoDB**: On-demand mode (pay per request) with auto-scaling limits
4. **CloudWatch Logs**: 14-day retention (reduces storage costs)
5. **X-Ray**: Sampling rules to limit trace volume (5% of requests sampled)

---

## 📝 Submission Checklist

Use this checklist to verify your submission is complete:

- [ ] Complete prompt (copy-paste ready)
- [ ] Prerequisites documented
- [ ] Use case clearly explained
- [ ] Expected outcome defined
- [ ] Troubleshooting tips included
- [ ] AWS services listed
- [ ] Well-Architected Framework alignment explained
- [ ] Security best practices documented
- [ ] Cost optimization strategies included
- [ ] Terraform code complete and tested
- [ ] Lambda function code complete and tested
- [ ] Deployment instructions provided
- [ ] Testing guide with sample requests
- [ ] Cost breakdown included

---

## 💡 Variations & Extensions

This prompt can be adapted for different scenarios:

| Variation | Modification |
|-----------|--------------|
| **Python instead of Node.js** | Change Lambda runtime to Python 3.11, use Pydantic for validation |
| **GraphQL API** | Replace API Gateway with AppSync, use DynamoDB resolvers |
| **Multi-tenant SaaS** | Add tenant isolation with separate tables or partition keys |
| **File Upload Support** | Add S3 presigned URL generation for file uploads |
| **WebSocket API** | Use API Gateway WebSocket for real-time features |
| **Event-Driven** | Add EventBridge integration for async task processing |

---

## 📊 Estimated Costs

**Monthly cost estimate for 1 million API calls:**

| Service | Estimated Cost |
|---------|---------------|
| Lambda (1M invocations, 512MB, 500ms avg) | ~$10 |
| API Gateway (1M HTTP API calls) | ~$4 |
| DynamoDB (1M reads + 500K writes, on-demand) | ~$5-10 |
| Cognito (1M MAU) | ~$15 (first 50K MAU free, then $0.015/MAU) |
| CloudWatch (logs, metrics, alarms) | ~$5 |
| X-Ray (1M traces, 5% sampling) | ~$2.50 |
| **Total** | **~$36-42/month** |

*Note: Actual costs vary based on payload size, function duration, and usage patterns. Use AWS Pricing Calculator for precise estimates.*

---

## 🎓 Learning Resources

- [AWS Serverless Landing Page](https://aws.amazon.com/serverless/)
- [AWS Well-Architected Framework](https://aws.amazon.com/architecture/well-architected/)
- [Terraform AWS Provider Documentation](https://registry.terraform.io/providers/hashicorp/aws/latest/docs)
- [API Gateway Developer Guide](https://docs.aws.amazon.com/apigateway/latest/developerguide/)
- [Lambda Best Practices](https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html)
- [DynamoDB Best Practices](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/best-practices.html)

---

*Prompt Version: 1.0 | Last Updated: March 2026 | Author: AWS Prompt Guide*
