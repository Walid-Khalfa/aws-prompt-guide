# AWS Prompt Toolkit

A collection of high-impact prompts that help developers design, secure, optimize, and deploy AWS infrastructure using AI.

These prompts convert simple ideas into production-ready AWS architectures, including security baselines, cost optimization, and deployment guidance. Built for the **AWS Prompt the Planet Challenge**.

## Included Prompts

1. **AWS Startup Infrastructure Copilot**  
   Generate production-ready AWS architecture for startups.

2. **AWS Security Baseline Generator**  
   Deploy secure-by-default AWS environments.

3. **AWS Cost Optimization Copilot**  
   Analyze AWS usage and reduce infrastructure costs.

4. **AWS Architecture Generator**  
   Convert an application idea into AWS infrastructure and Terraform.

5. **AWS SaaS Platform Generator**  
   Design a full multi-tenant SaaS platform on AWS.

## Who This Is For

- Developers learning AWS
- Startups launching products
- Teams optimizing cloud costs
- Builders deploying AI applications
- DevOps engineers designing infrastructure

## Example Usage

Copy the prompt into your AI assistant and provide your application details.

**Example request:**

> "I want to build a SaaS web app with authentication, file uploads, and analytics dashboards. Expected 10,000 users."

**The prompt will generate:**

- Architecture diagrams/flow
- Recommended AWS services
- Deployment steps
- Infrastructure as Code (Terraform/CloudFormation)
- Cost estimates

## Example Output: Startup SaaS Architecture

**User input:**
> "I want to build a document analysis SaaS platform."

**Generated architecture:**
```text
Users
  ↓
CloudFront
  ↓
API Gateway
  ↓
Lambda Functions
  ↓
DynamoDB
  ↓
S3 Storage
```

**Security:**
- IAM least privilege
- WAF enabled
- Encryption via KMS

**Estimated cost:** $80–$120/month

## License

MIT
