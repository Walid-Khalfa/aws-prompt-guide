# AWS Prompt the Planet Challenge - Submission Guide

## 📋 Challenge Overview

| Detail | Information |
|--------|-------------|
| **Challenge Name** | AWS Prompt the Planet Challenge |
| **Prize** | $5,000 AWS Activate Credits (10 winners) |
| **Submission Opens** | March 10, 2026 |
| **Deadline** | June 10, 2026 |
| **Submission URL** | [https://www.awschallenge.com/prompt-the-planet](https://www.awschallenge.com/prompt-the-planet) |

---

## 🏆 Recommended Prompts for Submission

Based on the challenge criteria, here are the **top 3 recommended prompts** to submit first:

### 1. **Least-Privilege IAM Policy Generator** (#2) ⭐ TOP PICK
**Why this wins:**
- ✅ Universal pain point (everyone struggles with IAM)
- ✅ Security-focused (AWS prioritizes this)
- ✅ Works for ALL skill levels
- ✅ Clear before/after outcome
- ✅ Follows AWS security best practices

### 2. **GitHub Actions → AWS Deployment Pipeline** (#4)
**Why this wins:**
- ✅ Modern OIDC authentication (no access keys)
- ✅ Multi-environment support
- ✅ Automatic rollback
- ✅ DevOps best practices

### 3. **Production-Ready Serverless API Starter** (#1)
**Why this wins:**
- ✅ High demand (serverless is popular)
- ✅ Covers multiple services
- ✅ Beginner-friendly but production-grade
- ✅ Clear cost estimates

---

## 📝 Submission Template

Use this template when submitting to the challenge:

### Step 1: Prompt Details (Copy-Paste This Section)

```markdown
## Prompt Title
[Your Prompt Title - e.g., "Least-Privilege IAM Policy Generator"]

## The Complete Prompt (Copy-Paste Ready)

[Copy the entire prompt section from the markdown file - everything under "## 📋 The Prompt"]

Example for IAM Policy Generator:
---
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
---
```

### Step 2: Context & Documentation

```markdown
## Prerequisites

Before using this prompt, ensure you have:

| Requirement | Details |
|-------------|---------|
| **AWS Account** | Active AWS account with IAM permissions to create policies and roles |
| **AWS CLI** | Version 2.x installed and configured (`aws configure`) |
| **IAM Permissions** | `iam:CreatePolicy`, `iam:CreateRole`, `iam:AttachRolePolicy`, `iam:SimulatePrincipalPolicy` |
| **Understanding of IAM** | Basic knowledge of IAM concepts (users, roles, policies, actions, resources) |

## Use Case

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

## Expected Outcome

After using this prompt, developers will have:

✅ A least-privilege IAM policy tailored to their specific use case
✅ Complete Terraform code for infrastructure as code deployment
✅ Understanding of each permission and why it's needed
✅ Validation steps to test the policy before production use
✅ Security analysis identifying any remaining risks
✅ Troubleshooting guide for common permission issues

## Troubleshooting Tips

| Issue | Solution |
|-------|----------|
| **"AccessDenied" on specific action** | Check CloudTrail logs for the exact denied action, verify the policy includes that action with correct resource ARN |
| **Policy validation fails** | Use `aws iam validate-policy-document` CLI command to check syntax, ensure proper JSON structure |
| **IAM Policy Simulator shows denied** | Verify resource ARNs match exactly (including account ID and region), check condition expressions |
| **Secrets Manager access fails** | Ensure both `secretsmanager:GetSecretValue` permission AND KMS decrypt permission for the secret's encryption key |
| **S3 access denied despite policy** | Check S3 bucket policy (may override IAM policy), verify bucket name and prefix in resource ARN |
| **Condition not working as expected** | Verify condition key names (case-sensitive), check operator (StringEquals vs StringLike), test with IAM Policy Simulator |
| **Policy exceeds size limit** | Split into multiple policies, remove redundant statements, use policy variables to reduce duplication |
```

### Step 3: AWS Services & Best Practices

```markdown
## AWS Services Utilized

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

## AWS Well-Architected Framework Alignment

| Pillar | Implementation |
|--------|----------------|
| **Operational Excellence** | Policies as code (Terraform), versioned policies, documented validation steps |
| **Security** | Least privilege, resource-level constraints, MFA conditions, explicit denies |
| **Reliability** | Policy versions for rollback, testing with Policy Simulator before deployment |
| **Performance Efficiency** | N/A (IAM has no performance impact) |
| **Cost Optimization** | N/A (IAM is free), but prevents costly security breaches |

## Security Best Practices

1. **Least Privilege Principle**: Grant only the permissions required for specific tasks
2. **Resource-Level Permissions**: Specify exact ARNs instead of wildcards
3. **Conditions for Context**: Add MFA, time, IP, and VPC endpoint conditions
4. **Explicit Deny Statements**: Create security boundaries that override allows
5. **No Wildcards**: Avoid `Action: "*"` and `Resource: "*"` patterns
6. **Service Control Policies (SCPs)**: Consider organization-level restrictions
7. **Regular Audits**: Use IAM Access Analyzer to review and refine policies quarterly
8. **Policy Versions**: Maintain version history for rollback capability
```

### Step 4: Example Output (Optional but Recommended)

```markdown
## Example: Complete IAM Policy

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
    }
  ]
}
```
```

---

## ✅ Submission Checklist

Before submitting, verify:

- [ ] **Complete Prompt**: The full, verbatim prompt is included (not a description)
- [ ] **Prerequisites**: What users need before starting
- [ ] **Use Case**: Who this is for and what problem it solves
- [ ] **Expected Outcome**: What users will have after completion
- [ ] **Troubleshooting Tips**: Common issues and solutions
- [ ] **AWS Services Listed**: All services used with purposes
- [ ] **Well-Architected Alignment**: How it follows AWS best practices
- [ ] **Security Best Practices**: Security considerations documented
- [ ] **Example Output**: Sample of what the prompt generates (optional but recommended)

---

## 🚀 Submission Steps

### Step 1: Navigate to the Challenge Platform
Go to: [https://www.awschallenge.com/prompt-the-planet](https://www.awschallenge.com/prompt-the-planet)

### Step 2: Create Your BUIDL
1. Click **"Submit Your Prompt"** or **"Create BUIDL"**
2. Fill in the required fields:
   - **Title**: Your prompt title
   - **Description**: Brief description (1-2 sentences)
   - **Details**: Paste the complete prompt + documentation

### Step 3: Fill in Submission Form

| Field | What to Enter |
|-------|---------------|
| **BUIDL Name** | e.g., "Least-Privilege IAM Policy Generator" |
| **Tagline** | e.g., "Generate secure IAM policies from plain English descriptions" |
| **Description** | 2-3 sentences about what the prompt does |
| **Details** | Paste the complete prompt + all documentation sections |
| **AWS Services** | Select all services used (IAM, CloudTrail, etc.) |
| **Category** | Select "Security" or appropriate category |
| **GitHub Repo** | Optional - link to your aws-prompt-guide repo |

### Step 4: Review and Submit
1. Review all sections for completeness
2. Ensure the prompt is copy-paste ready
3. Click **Submit**

### Step 5: Confirmation
You'll receive a confirmation email. Your submission is now live!

---

## 📊 Submission Strategy

### Recommended Submission Order

| Order | Prompt | Why First |
|-------|--------|-----------|
| 1 | #2 IAM Policy Generator | Universal need, security-focused |
| 2 | #4 GitHub Actions Pipeline | Modern DevOps, OIDC authentication |
| 3 | #1 Serverless API Starter | Beginner-friendly, high demand |
| 4 | #5 Cost Anomaly Detection | FinOps focus, clear ROI |
| 5 | #8 Zero-Trust Security | Advanced, compliance-focused |

### Multiple Submissions

✅ **Multiple submissions are encouraged!**
- Each prompt is evaluated independently
- You can win with any of your submissions
- No limit on number of submissions

---

## 💡 Tips for Winning

### What Judges Look For

1. **Clarity**: Can anyone follow the prompt?
2. **Completeness**: Does it produce production-ready output?
3. **Best Practices**: Does it follow AWS recommendations?
4. **Impact**: Will this help many developers?
5. **Documentation**: Is it well-explained with examples?

### Common Mistakes to Avoid

❌ **Vague prompts**: "Create a secure AWS setup"
✅ **Specific prompts**: "Create a least-privilege IAM policy for a Lambda function that..."

❌ **Just descriptions**: "A prompt that helps set up Kubernetes"
✅ **Complete prompts**: "Create a production-ready EKS cluster with the following specifications..."

❌ **No examples**: Just the prompt text
✅ **With examples**: Sample output, Terraform code, validation steps

---

## 📬 After Submission

### Timeline

| Date | Event |
|------|-------|
| March 10, 2026 | Submissions open |
| June 10, 2026 | Submission deadline |
| June 17, 2026 | Winners announced |

### What Happens Next

1. **Review Period**: AWS team reviews submissions for:
   - Completeness and clarity
   - Technical accuracy
   - Production readiness
   - Alignment with AWS best practices

2. **Judging**: Submissions scored on:
   - Clarity & Actionability (25%)
   - Production-Ready (25%)
   - Well-Documented (25%)
   - AWS Best Practices (25%)

3. **Winner Selection**: Top 10 submissions selected

4. **Announcement**: Winners notified and announced publicly

---

## 🎯 Quick Start: Submit Prompt #2 (IAM Policy Generator)

Ready to submit now? Here's the fastest path:

### 1. Copy the Prompt
```bash
# Navigate to the prompt
cd data/prompts/

# View the prompt
cat 002-iam-policy-generator.md

# Copy everything under "## 📋 The Prompt"
```

### 2. Go to Challenge Platform
[https://www.awschallenge.com/prompt-the-planet](https://www.awschallenge.com/prompt-the-planet)

### 3. Fill in the Form

**BUIDL Name:**
```
Least-Privilege IAM Policy Generator
```

**Tagline:**
```
Generate secure IAM policies from plain English descriptions
```

**Description:**
```
This prompt helps developers create least-privilege IAM policies by describing required actions in plain English. It generates complete IAM policy JSON, Terraform code, validation steps, and security analysis. Perfect for security audits, compliance, and learning IAM best practices.
```

**Details:**
```
[Paste the complete prompt from 002-iam-policy-generator.md]
[Paste the Context & Documentation section]
[Paste the AWS Services & Best Practices section]
[Paste the Example output section]
```

**AWS Services:**
- IAM
- CloudTrail
- CloudWatch Logs
- S3
- DynamoDB
- SQS
- Secrets Manager
- KMS

**Category:** Security

### 4. Submit!
Click **Submit** and you're done! 🎉

---

## 📞 Need Help?

- **Challenge FAQ**: Check the challenge platform FAQ
- **Community Channels**: Join AWS community Discord/Slack
- **Ask Questions**: Use the "Ask Question" feature on the challenge page

---

Good luck with your submission! 🚀

*Last Updated: March 11, 2026*
