# AWS Prompt Guide

> A curated library of **10 production-ready prompts** designed to help developers design, secure, deploy, and optimize AWS infrastructure using AI.

Built for the **AWS Prompt the Planet Challenge** 🌍

---

## 📖 Table of Contents

- [Overview](#overview)
- [Quick Start](#quick-start)
- [Production Readiness](#production-readiness)
- [Prompt Library](#prompt-library)
- [Prompt Structure](#prompt-structure)
- [How to Use](#how-to-use)
- [AWS Prompt the Planet Challenge](#aws-prompt-the-planet-challenge)
- [Best Practices](#best-practices)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

The AWS Prompt Guide is a collection of **high-quality, production-ready prompts** that help developers accomplish real AWS tasks. Each prompt is:

✅ **Clear & Actionable** – Specific instructions anyone can follow  
✅ **Production-Ready** – Security, monitoring, cost controls built-in  
✅ **Well-Documented** – Prerequisites, examples, troubleshooting included  
✅ **Best Practice Aligned** – Follows AWS Well-Architected Framework  

### Focus Areas

| Area | Prompts |
|------|---------|
| 🔐 **Security** | IAM policies, Zero-trust networking |
| 🏗️ **Cloud Architecture** | VPC design, Event-driven systems |
| ⚡ **Serverless** | API starters, Image processing pipelines |
| 🚀 **DevOps/CI/CD** | GitHub Actions + AWS deployment |
| 💰 **FinOps** | Cost anomaly detection, Right-sizing advisor |
| 📊 **Observability** | Full-stack dashboards, Alerting |

---

## 🚀 Quick Start

### Prerequisites

- AWS Account with appropriate permissions
- AWS CLI v2.x installed and configured
- Terraform 1.5+ (for IaC prompts)
- An AI assistant (Claude, ChatGPT, etc.)

### Using a Prompt

1. **Navigate to the prompt**:
   ```bash
   cd data/prompts/
   ```

2. **Copy the prompt** from the markdown file (the section under "## 📋 The Prompt")

3. **Paste into your AI assistant** and customize the bracketed parameters

4. **Review the output** against the included examples and best practices

5. **Deploy and test** in your AWS environment

### Example

```bash
# View the serverless API prompt
cat data/prompts/001-serverless-api-starter.md

# Copy the prompt section and paste into your AI assistant
# Customize parameters like:
# - Runtime (Node.js 20.x / Python 3.11)
# - Environment (dev / staging / prod)
# - Region (us-east-1 / etc.)
```

---

## 🛡️ Production Readiness

Before deploying, validate these gates:

- Set required environment variables (`APP_URL`, `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_GA_MEASUREMENT_ID` if analytics is enabled)
- Run quality checks:
  ```bash
  npm run ci
  ```
- Verify health endpoint after deployment:
  ```bash
  curl https://<your-domain>/api/health
  ```
- Confirm social previews resolve with production domain (Open Graph/Twitter)
- Confirm key routes load (`/`, `/prompts`, `/services`, `/compare`, `/roadmap`, `/examples`)

Expected health response:

```json
{
  "status": "ok",
  "service": "aws-prompt-toolkit",
  "timestamp": "2026-03-12T12:34:56.000Z"
}
```

---

## 📚 Prompt Library

### 1. Production-Ready Serverless API Starter

**Level:** Beginner → Intermediate | **Focus:** Serverless

Build a complete serverless REST API with Lambda, API Gateway, DynamoDB, Cognito authentication, and full observability.

**What You Get:**
- Complete Terraform configuration
- Lambda function code (Node.js/Python)
- Security groups and IAM policies
- CloudWatch alarms and dashboards
- Cost estimate: ~$36-42/month for 1M requests

**Best For:** Learning serverless, rapid prototyping, production APIs

📄 [View Prompt](data/prompts/001-serverless-api-starter.md)

---

### 2. Least-Privilege IAM Policy Generator

**Level:** All Levels | **Focus:** Security

Generate least-privilege IAM policies based on plain English descriptions of required actions.

**What You Get:**
- IAM policy JSON with resource-level constraints
- Terraform implementation
- Validation steps with IAM Policy Simulator
- Security analysis and troubleshooting guide

**Best For:** Security audits, compliance, learning IAM

📄 [View Prompt](data/prompts/002-iam-policy-generator.md)

---

### 3. Multi-AZ VPC Architecture Generator

**Level:** Beginner → Intermediate | **Focus:** Cloud Architecture

Design a production-ready VPC with public/private/database subnets across 3 AZs, NAT Gateways, and VPC endpoints.

**What You Get:**
- Complete Terraform using terraform-aws-modules/vpc
- CIDR calculation table
- Security groups for 3-tier architecture
- VPC Flow Logs configuration
- Cost estimate: ~$208-250/month for production

**Best For:** Foundation setup, learning AWS networking

📄 [View Prompt](data/prompts/003-vpc-architecture-generator.md)

---

### 4. GitHub Actions → AWS Deployment Pipeline

**Level:** All Levels | **Focus:** DevOps/CI/CD

Create secure CI/CD pipelines using GitHub Actions with OIDC authentication (no access keys stored).

**What You Get:**
- 4 complete workflow files (CI, deploy-dev, deploy-staging, deploy-prod, rollback)
- OIDC identity provider and IAM roles
- Blue-green deployment with Lambda aliases
- Automatic rollback on failure
- Cost estimate: ~$7-21/month

**Best For:** Modern DevOps, secure deployments, multi-environment setups

📄 [View Prompt](data/prompts/004-github-actions-aws-pipeline.md)

---

### 5. AWS Cost Anomaly Detection System

**Level:** Intermediate | **Focus:** FinOps

Implement comprehensive cost monitoring with budgets, anomaly detection, and automated optimization.

**What You Get:**
- AWS Budgets with multiple thresholds
- Cost Anomaly Detection monitors
- Lambda functions for automated investigation
- Dev instance scheduler (stop/start)
- Cost estimate: ~$3.88/month | Potential savings: $1,000+/month

**Best For:** Cost control, FinOps teams, preventing bill shock

📄 [View Prompt](data/prompts/005-cost-anomaly-detection.md)

---

### 6. Event-Driven Microservices Architecture Builder

**Level:** Intermediate → Advanced | **Focus:** Cloud Architecture

Build resilient event-driven microservices with EventBridge, SQS, SNS, Lambda, and Step Functions.

**What You Get:**
- EventBridge event bus with rules
- SQS queues with DLQs
- Step Functions workflow for sagas
- CloudEvents schema definitions
- X-Ray distributed tracing
- Cost estimate: ~$134/month for 10M events

**Best For:** Decoupled architectures, scalable systems

📄 [View Prompt](data/prompts/006-event-driven-microservices.md)

---

### 7. S3 Event-Driven Image Processing Pipeline

**Level:** Intermediate | **Focus:** Serverless

Create a serverless image processing pipeline with automatic thumbnails, optimization, and AI analysis.

**What You Get:**
- Step Functions workflow orchestration
- Lambda functions for processing
- Rekognition integration (labels, text, moderation)
- CloudFront CDN for delivery
- DynamoDB metadata table
- Cost estimate: ~$629/month for 100K images (includes Rekognition)

**Best For:** User-generated content, e-commerce, social platforms

📄 [View Prompt](data/prompts/007-s3-image-processing-pipeline.md)

---

### 8. Zero-Trust Network Security Setup

**Level:** Advanced | **Focus:** Security

Implement zero-trust network architecture with VPC endpoints (PrivateLink), SSM Session Manager, and comprehensive monitoring.

**What You Get:**
- VPC with no internet exposure
- 10+ VPC endpoints with restrictive policies
- SSM Session Manager instead of SSH
- Security Hub, GuardDuty, Config enabled
- KMS and S3 policies with VPC restrictions
- Cost estimate: ~$121.50/month

**Best For:** HIPAA compliance, enterprise security, regulated workloads

📄 [View Prompt](data/prompts/008-zero-trust-security.md)

---

### 9. Right-Sizing Advisor for EC2 & RDS

**Level:** Intermediate → Advanced | **Focus:** FinOps

Automated cost optimization through CloudWatch metrics analysis and safe rightsizing execution.

**What You Get:**
- Metrics collection and analysis Lambda functions
- Rightsizing recommendations with confidence scores
- Approval workflow (low/medium/high risk)
- Automated execution with snapshots/AMIs
- Rollback mechanism for failed changes
- Cost estimate: ~$12.85/month | Potential savings: $8,000+/month

**Best For:** Cost optimization, resource efficiency, FinOps automation

📄 [View Prompt](data/prompts/009-rightsizing-advisor.md)

---

### 10. Full-Stack Observability Dashboard Kit

**Level:** Intermediate → Advanced | **Focus:** Observability

Comprehensive observability with CloudWatch dashboards, X-Ray tracing, composite alarms, and runbooks.

**What You Get:**
- 5 CloudWatch dashboards (executive, operations, performance, infrastructure, service)
- X-Ray tracing configuration
- Composite alarms with intelligent routing
- SLO/SLI framework with error budgets
- 5 detailed incident runbooks
- Cost estimate: ~$292/month

**Best For:** DevOps teams, SRE, production monitoring

📄 [View Prompt](data/prompts/010-observability-dashboard-kit.md)

---

## 📋 Prompt Structure

Each prompt follows a consistent structure for the AWS Prompt the Planet Challenge submission:

```
├── 📋 The Prompt          # Copy-paste ready prompt text
├── 📖 Context & Documentation
│   ├── Prerequisites      # What you need before starting
│   ├── Use Case           # Who this is for, what problem it solves
│   ├── Expected Outcome   # What you'll have after completion
│   └── Troubleshooting Tips
├── 🏗️ AWS Services & Best Practices
│   ├── Services Used      # Table of AWS services and purposes
│   ├── Well-Architected Alignment
│   └── Security/Cost Best Practices
├── 📝 Complete Example    # Working code (Terraform, Lambda, etc.)
├── 💰 Cost Breakdown      # Monthly estimates and optimization tips
├── 🛠️ Troubleshooting Guide
├── 📖 Operational Runbook
└── 🎓 Learning Resources
```

---

## 🔧 How to Use

### Step 1: Choose a Prompt

Browse the [Prompt Library](#prompt-library) and select a prompt that matches your needs.

### Step 2: Review Prerequisites

Check the prerequisites section to ensure you have:
- Required AWS permissions
- Necessary tools installed (AWS CLI, Terraform, etc.)
- Budget for estimated costs

### Step 3: Copy the Prompt

Navigate to the prompt file and copy the section under **"## 📋 The Prompt"**.

### Step 4: Customize Parameters

Most prompts have bracketed parameters to customize:
```
- [SERVICE TYPE]: e.g., Lambda function / EC2 instance
- [Environment]: development / staging / production
- [AWS Region]: us-east-1 / us-west-2 / etc.
- [Budget]: Your monthly budget constraints
```

### Step 5: Paste into AI Assistant

Paste the prompt into your preferred AI assistant:
- Claude (claude.ai)
- ChatGPT (chat.openai.com)
- Amazon Q
- Or any other AI coding assistant

### Step 6: Review and Deploy

1. **Review the generated code** against the examples in the prompt
2. **Test in a non-production environment** first
3. **Validate with AWS tools** (IAM Policy Simulator, Terraform plan, etc.)
4. **Deploy to production** when ready

---

## 🌍 AWS Prompt the Planet Challenge

This library was built for the **AWS Prompt the Planet Challenge** – a global competition to create prompts that make cloud infrastructure accessible to everyone.

### Challenge Details

| Detail | Information |
|--------|-------------|
| **Prize** | $5,000 AWS Activate Credits (10 winners) |
| **Submission Opens** | March 10, 2026 |
| **Deadline** | June 10, 2026 |
| **Eligibility** | Everyone welcome (students, developers, founders, etc.) |

### What Makes a Winning Prompt

✅ **Clear & Actionable** – Specific instructions anyone can follow  
✅ **Production-Ready** – Security, monitoring, cost controls built-in  
✅ **Well-Documented** – Prerequisites, examples, troubleshooting  
✅ **Best Practice Aligned** – Follows AWS Well-Architected Framework  

### Submission Checklist

Use this checklist when submitting prompts to the challenge:

- [ ] Complete prompt (copy-paste ready in the Details section)
- [ ] Context & Documentation
  - [ ] Prerequisites documented
  - [ ] Use case clearly explained
  - [ ] Expected outcome defined
  - [ ] Troubleshooting tips included
- [ ] AWS Services & Best Practices
  - [ ] AWS services listed with purposes
  - [ ] Well-Architected Framework alignment explained
  - [ ] Security best practices documented
  - [ ] Cost optimization strategies included
- [ ] Quality Standards
  - [ ] Clear & actionable instructions
  - [ ] Production-ready examples (Terraform, code)
  - [ ] Well-documented with comments
  - [ ] Follows AWS best practices

### How to Submit

1. **Create your BUIDL** on the challenge platform
2. **Paste your complete prompt** in the Details section
3. **Add context & documentation** (prerequisites, use case, outcomes)
4. **List AWS services** and best practices alignment
5. **Submit before June 10, 2026**

🔗 [Submit Your Prompt](https://www.awschallenge.com/prompt-the-planet)

---

## 📖 Best Practices

### Using Prompts Effectively

1. **Start with the basics** – If you're new to AWS, begin with prompts #1, #2, or #3
2. **Customize parameters** – Don't use prompts verbatim; adapt to your needs
3. **Review generated code** – Always understand what the AI generates before deploying
4. **Test in non-production** – Validate in dev/staging before production
5. **Iterate** – Use follow-up prompts to refine and improve outputs

### Prompt Engineering Tips

1. **Be specific** – Include exact service names, regions, and requirements
2. **Set constraints** – Specify budget limits, compliance requirements, etc.
3. **Ask for examples** – Request working code, not just explanations
4. **Request best practices** – Ask for security, cost, and operational considerations
5. **Include output format** – Specify JSON, Terraform, Python, etc.

### Security Considerations

⚠️ **Important Security Notes:**

- Never commit AWS credentials to version control
- Use IAM roles with least-privilege permissions
- Enable CloudTrail logging for all changes
- Review all generated IAM policies before applying
- Test in isolated environments first
- Use AWS Organizations SCPs for guardrails

---

## 🤝 Contributing

Contributions are welcome! If you have ideas for:

- **New prompts** – Open an issue with your idea
- **Improvements** – Submit a PR with enhancements
- **Bug fixes** – Report issues or submit fixes
- **Documentation** – Improve examples or explanations

### Contribution Guidelines

1. Follow the existing prompt structure
2. Include complete documentation (prerequisites, use case, troubleshooting)
3. Provide working code examples (Terraform, Lambda, etc.)
4. Include cost estimates
5. Align with AWS Well-Architected Framework

---

## 📄 License

This project is licensed under the MIT License – see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **AWS Prompt the Planet Challenge** – For inspiring this collection
- **AWS Developer Community** – For best practices and guidance
- **Terraform AWS Provider** – For excellent infrastructure as code
- **Cloud Native Computing Foundation** – For observability standards

---

## 📬 Contact

- **GitHub Issues** – For bug reports and feature requests
- **AWS Community** – For discussions and questions

---

<div align="center">

**Built with ❤️ for the AWS Prompt the Planet Challenge**

[View All Prompts](#prompt-library) | [Challenge Info](#aws-prompt-the-planet-challenge) | [Contributing](#contributing)

</div>
