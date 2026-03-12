# GitHub Actions → AWS Deployment Pipeline

## 📋 The Prompt

```
Create a secure CI/CD pipeline using GitHub Actions to deploy applications to AWS with the following specifications:

## Authentication Requirements

Implement secure AWS authentication using:
1. **OIDC Federation** - No AWS access keys stored in GitHub Secrets
2. **IAM Roles Anywhere** or **GitHub OIDC** - For federated access
3. **Environment-specific roles** - Separate IAM roles for dev, staging, production
4. **Least-privilege permissions** - Each role has only required permissions

## Pipeline Architecture

Design a multi-environment deployment pipeline with:
1. **Development Environment**:
   - Automatic deployment on push to `develop` branch
   - No manual approval required
   - Full permissions for testing

2. **Staging Environment**:
   - Automatic deployment on push to `main` branch
   - Optional manual approval for production-like testing
   - Mirrors production configuration

3. **Production Environment**:
   - Deployment triggered by release tags or manual workflow dispatch
   - Required manual approval (GitHub environment protection)
   - Blue-green or canary deployment strategy
   - Automatic rollback on failure

## Deployment Target

Configure deployment to one of the following (specify which):
- [ ] **AWS Lambda** - Serverless function deployment
- [ ] **Amazon ECS** - Container deployment with Fargate
- [ ] **Amazon EKS** - Kubernetes deployment
- [ ] **EC2 with CodeDeploy** - Traditional instance deployment
- [ ] **AWS Amplify** - Frontend web application

For this prompt, assume **Lambda + API Gateway** as the default target.

## Pipeline Features

Implement the following features:

### 1. Build Stage
- Checkout code from repository
- Set up Node.js 20.x (or specified runtime)
- Install dependencies with caching
- Run linting and code quality checks
- Run unit tests with coverage reporting
- Build deployment package
- Upload artifact for deployment stages

### 2. Security Scanning
- Run SAST (Static Application Security Testing) with CodeQL or Semgrep
- Scan dependencies for vulnerabilities (npm audit, Snyk, or Dependabot)
- Check Infrastructure as Code for misconfigurations (Checkov, tfsec)
- Fail pipeline on critical/high severity issues

### 3. Infrastructure Deployment
- Initialize Terraform with remote state (S3 + DynamoDB locking)
- Plan infrastructure changes with comment on PR
- Apply infrastructure changes on merge
- Output deployment URLs and resource IDs

### 4. Application Deployment
- Deploy Lambda functions with alias strategy (dev/staging/prod aliases)
- Update API Gateway stages
- Run post-deployment smoke tests
- Update Lambda aliases for traffic shifting (if blue-green)

### 5. Notifications
- Slack notification on pipeline start
- Slack notification on success/failure
- Include deployment summary with:
  - Commit message and author
  - Environment deployed to
  - Deployment duration
  - Application URL
  - Rollback instructions

### 6. Rollback Capability
- One-click rollback to previous version
- Automatic rollback on:
  - CloudWatch alarm trigger (error rate, latency)
  - Smoke test failure
  - Health check failure
- Maintain last 5 deployment versions for quick rollback

## GitHub Repository Configuration

Provide instructions for:
1. **Repository Secrets** - What to configure (but not the actual values)
2. **Environments** - How to set up dev, staging, prod environments
3. **Branch Protection** - Required reviews, status checks
4. **OIDC Trust Policy** - AWS-side configuration

## Deliverables

Provide the following in your response:

### 1. Architecture Diagram
Create an ASCII diagram showing:
- GitHub repository and branches
- GitHub Actions workflow stages
- OIDC authentication flow
- AWS resources (IAM roles, Lambda, API Gateway)
- Environment separation

### 2. AWS IAM Configuration
Provide Terraform code for:
- OIDC identity provider (GitHub)
- IAM roles for each environment (dev, staging, prod)
- Trust policies with proper conditions
- Least-privilege policies for each role
- Instance profiles (if EC2 involved)

### 3. GitHub Actions Workflows
Provide complete workflow files:
- `.github/workflows/ci.yml` - Continuous integration
- `.github/workflows/deploy-dev.yml` - Development deployment
- `.github/workflows/deploy-staging.yml` - Staging deployment
- `.github/workflows/deploy-prod.yml` - Production deployment
- `.github/workflows/rollback.yml` - Manual rollback workflow

### 4. Terraform Configuration
Provide Infrastructure as Code:
- `main.tf` - Provider and backend configuration
- `lambda.tf` - Lambda functions, layers, aliases
- `api-gateway.tf` - API Gateway, stages, deployments
- `iam.tf` - IAM roles and policies
- `cloudwatch.tf` - Alarms for deployment monitoring
- `variables.tf` - Input variables
- `outputs.tf` - Deployment outputs

### 5. AWS Configuration Steps
Step-by-step instructions for:
- Creating GitHub OIDC provider in AWS
- Configuring trust relationships
- Setting up environment-specific roles
- Testing OIDC authentication

### 6. GitHub Repository Setup
Step-by-step instructions for:
- Creating environments (dev, staging, prod)
- Configuring environment protection rules
- Adding required secrets
- Setting up branch protection rules
- Configuring webhooks (if needed)

### 7. Testing Guide
Provide:
- How to test the CI pipeline locally (act tool)
- How to test OIDC authentication
- Smoke test examples for each environment
- How to verify deployment success
- How to trigger rollback

### 8. Troubleshooting Guide
Common issues and solutions:
- OIDC authentication failures
- Permission denied errors
- Workflow execution failures
- Deployment rollback procedures
- CloudWatch Logs Insights queries for debugging

### 9. Cost Breakdown
- GitHub Actions minutes (included vs. overage)
- AWS costs for pipeline resources
- Cost optimization recommendations

## Best Practices to Follow

1. **Security**:
   - Never store AWS credentials in GitHub Secrets
   - Use OIDC for all AWS authentication
   - Implement least-privilege IAM policies
   - Enable branch protection and required reviews
   - Scan dependencies and infrastructure code

2. **Reliability**:
   - Implement automatic rollback
   - Use deployment strategies (blue-green, canary)
   - Monitor deployments with CloudWatch alarms
   - Maintain deployment history

3. **Operational Excellence**:
   - Infrastructure as Code for all resources
   - Consistent tagging strategy
   - Comprehensive logging
   - Runbooks for common operations

4. **Performance**:
   - Use caching for dependencies
   - Parallelize independent jobs
   - Optimize workflow execution time

## Output Format

Structure your response with clear headings. Use code blocks with language specifiers (yaml, hcl, json, bash). Include comments explaining key decisions. Provide copy-paste ready configurations.
```

---

## 📖 Context & Documentation

### Prerequisites

Before using this prompt, ensure you have:

| Requirement | Details |
|-------------|---------|
| **GitHub Repository** | Repository with push access, Actions enabled |
| **AWS Account** | Active AWS account with IAM permissions to create OIDC providers, IAM roles |
| **AWS CLI** | Version 2.x installed and configured |
| **Terraform** | Version 1.5+ installed |
| **Node.js** | Version 20.x (for Lambda development) |
| **IAM Permissions** | `iam:CreateOpenIDConnectProvider`, `iam:CreateRole`, `iam:AttachRolePolicy`, `lambda:*`, `apigateway:*` |

### Use Case

**Who is this for?**
- **Beginners**: Learning CI/CD and AWS deployment fundamentals
- **Intermediate Developers**: Setting up production pipelines for applications
- **DevOps Engineers**: Implementing secure, multi-environment deployment workflows
- **Security Teams**: Enforcing OIDC authentication and least-privilege access

**What problem does this solve?**
- Eliminates insecure access key management (no credentials in GitHub Secrets)
- Provides repeatable, auditable deployment process
- Reduces deployment errors with automated testing and rollback
- Enables safe multi-environment promotions
- Saves time (typically 1-2 days of manual setup)

### Expected Outcome

After using this prompt, developers will have:

✅ A complete CI/CD pipeline with GitHub Actions
✅ Secure OIDC authentication to AWS (no access keys)
✅ Multi-environment deployment (dev → staging → prod)
✅ Automatic rollback on failure
✅ Security scanning integrated (SAST, dependency check)
✅ Slack notifications for deployment status
✅ Complete Terraform code for all AWS resources
✅ Documentation for operations and troubleshooting

### Troubleshooting Tips

| Issue | Solution |
|-------|----------|
| **OIDC authentication fails with "Not authorized"** | Verify IAM role trust policy includes correct GitHub OIDC issuer URL and subject condition |
| **"Access Denied" during deployment** | Check IAM role has required permissions for Lambda, API Gateway, CloudWatch, S3 |
| **Workflow stuck on "Waiting for approval"** | Ensure environment protection rules are configured correctly, check approver permissions |
| **Terraform state lock error** | Check DynamoDB table for stale locks, use `terraform force-unlock` if needed |
| **Lambda deployment package too large** | Use Lambda layers for dependencies, exclude dev dependencies, use container image deployment |
| **API Gateway stage not updating** | Ensure deployment is created after stage changes, check stage name matches |
| **Rollback fails** | Verify previous Lambda version exists, check alias update permissions |
| **Slack notifications not sending** | Verify Slack webhook URL in secrets, check incoming webhook app is installed |

---

## 🏗️ AWS Services & Best Practices

### AWS Services Utilized

| Service | Purpose |
|---------|---------|
| **AWS IAM** | OIDC identity provider, IAM roles for GitHub Actions |
| **AWS Lambda** | Application compute, serverless function hosting |
| **Amazon API Gateway** | API layer, HTTP endpoints for Lambda functions |
| **Amazon S3** | Terraform state backend, Lambda deployment packages |
| **Amazon DynamoDB** | Terraform state locking |
| **Amazon CloudWatch** | Logs, metrics, alarms for deployment monitoring |
| **Amazon SNS** | Deployment notifications (optional, for SMS/email) |
| **AWS X-Ray** | Tracing for deployed Lambda functions |
| **Amazon EventBridge** | Scheduled deployments or event-triggered pipelines (optional) |

### AWS Well-Architected Framework Alignment

| Pillar | Implementation |
|--------|----------------|
| **Operational Excellence** | Infrastructure as Code, automated deployments, comprehensive logging, runbooks |
| **Security** | OIDC authentication, least-privilege IAM, no long-lived credentials, security scanning |
| **Reliability** | Multi-environment setup, automatic rollback, deployment strategies, health checks |
| **Performance Efficiency** | Caching in CI, parallel jobs, Lambda provisioned concurrency for critical paths |
| **Cost Optimization** | Pay-per-use Lambda, efficient workflow design, right-sized resources |

### Security Best Practices

1. **OIDC Federation**: No AWS credentials stored in GitHub
2. **Environment Separation**: Different IAM roles per environment
3. **Least Privilege**: Each role has minimum required permissions
4. **Branch Protection**: Required reviews, status checks before merge
5. **Security Scanning**: SAST, dependency scanning, IaC scanning
6. **Audit Trail**: CloudTrail logs all AWS API calls from pipeline
7. **Secrets Management**: Use AWS Secrets Manager for application secrets
8. **Deployment Approval**: Manual approval for production deployments

### CI/CD Pipeline Patterns

| Pattern | Use Case | Description |
|---------|----------|-------------|
| **Continuous Deployment** | Dev/Staging | Automatic deployment on every commit |
| **Manual Approval** | Production | Required human approval before deployment |
| **Blue-Green Deployment** | Zero-downtime | Two environments, switch traffic after validation |
| **Canary Deployment** | Risk mitigation | Gradual traffic shift (10% → 50% → 100%) |
| **Rolling Deployment** | ECS/EC2 | Update instances in batches |

---

## 📝 Example: Complete CI/CD Pipeline

Here's a complete example generated from this prompt:

### Scenario
Serverless API deployment to AWS Lambda with:
- GitHub repository: `myorg/my-serverless-api`
- Environments: development, staging, production
- Target: Lambda + API Gateway
- Deployment strategy: Blue-green with automatic rollback

### Architecture Diagram (ASCII)

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                              GitHub Repository                                   │
│                              myorg/my-serverless-api                             │
│                                                                                 │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐                      │
│  │   develop    │    │    main      │    │   releases   │                      │
│  │   branch     │    │   branch     │    │   (tags)     │                      │
│  └──────┬───────┘    └──────┬───────┘    └──────┬───────┘                      │
│         │                   │                   │                                │
│         ▼                   ▼                   ▼                                │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐                      │
│  │  CI Workflow │    │ CI + Deploy  │    │ CI + Deploy  │                      │
│  │              │    │   Staging    │    │  Production  │                      │
│  │  - Build     │    │              │    │              │                      │
│  │  - Test      │    │  - Auto     │    │  - Manual     │                      │
│  │  - Scan      │    │    Deploy   │    │    Approval   │                      │
│  └──────┬───────┘    └──────┬───────┘    └──────┬───────┘                      │
│         │                   │                   │                                │
└─────────┼───────────────────┼───────────────────┼────────────────────────────────┘
          │                   │                   │
          │                   │                   │
          ▼                   ▼                   ▼
    ┌───────────┐       ┌───────────┐       ┌───────────┐
    │     OIDC Authentication     │       │           │
    │  (No credentials stored)    │       │           │
    └─────┬─────┘       └─────┬─────┘       └─────┬─────┘
          │                   │                   │
          ▼                   ▼                   ▼
    ┌───────────┐       ┌───────────┐       ┌───────────┐
    │   Dev     │       │  Staging  │       │  Production│
    │   Role    │       │   Role    │       │   Role    │
    └─────┬─────┘       └─────┬─────┘       └─────┬─────┘
          │                   │                   │
          ▼                   ▼                   ▼
    ┌───────────┐       ┌───────────┐       ┌───────────┐
    │   Dev     │       │  Staging  │       │ Production│
    │  Lambda   │       │  Lambda   │       │  Lambda   │
    │  (alias:  │       │  (alias:  │       │  (alias:  │
    │   dev)    │       │  staging) │       │   prod)   │
    └───────────┘       └───────────┘       └───────────┘
          │                   │                   │
          ▼                   ▼                   ▼
    ┌───────────┐       ┌───────────┐       ┌───────────┐
    │    Dev    │       │  Staging  │       │ Production│
    │ API Gateway│      │ API Gateway│      │ API Gateway│
    │  (dev)    │       │  (staging)│       │  (prod)   │
    └───────────┘       └───────────┘       └───────────┘

┌─────────────────────────────────────────────────────────────────────────────────┐
│                              AWS Account                                         │
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                        IAM OIDC Provider                                 │   │
│  │  Issuer: token.actions.githubusercontent.com                             │   │
│  │  Audience: sts.amazonaws.com                                             │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                    │                                            │
│              ┌─────────────────────┼─────────────────────┐                     │
│              │                     │                     │                      │
│              ▼                     ▼                     ▼                      │
│  ┌───────────────────┐ ┌───────────────────┐ ┌───────────────────┐             │
│  │  github-actions-  │ │ github-actions-   │ │ github-actions-   │             │
│  │  dev-role         │ │ staging-role      │ │ prod-role         │             │
│  │                   │ │                   │ │                   │             │
│  │  Trust:           │ │ Trust:           │ │ Trust:           │             │
│  │  - repo:myorg/    │ │ - repo:myorg/    │ │ - repo:myorg/    │             │
│  │    my-serverless- │ │   my-serverless-  │ │   my-serverless-  │             │
│  │    api:ref:refs/  │ │   api:ref:refs/   │ │   api:ref:refs/   │             │
│  │    heads/develop  │ │   heads/main      │ │   heads/main      │             │
│  └───────────────────┘ └───────────────────┘ └───────────────────┘             │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### AWS IAM Configuration (Terraform)

```hcl
# =============================================================================
# GitHub OIDC Identity Provider
# =============================================================================

resource "aws_iam_openid_connect_provider" "github" {
  url             = "https://token.actions.githubusercontent.com"
  client_id_list  = ["sts.amazonaws.com"]
  thumbprint_list = [
    "6938fd4d98bab03faadb97b34396831e3780aea1" # GitHub OIDC thumbprint
  ]

  tags = {
    Name = "github-oidc-provider"
  }
}

# =============================================================================
# IAM Roles for GitHub Actions (per environment)
# =============================================================================

# Development Role
resource "aws_iam_role" "github_actions_dev" {
  name = "github-actions-dev-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = "sts:AssumeRoleWithWebIdentity"
        Effect = "Allow"
        Principal = {
          Federated = aws_iam_openid_connect_provider.github.arn
        }
        Condition = {
          StringEquals = {
            "token.actions.githubusercontent.com:aud" = "sts.amazonaws.com"
          }
          StringLike = {
            "token.actions.githubusercontent.com:sub" = "repo:myorg/my-serverless-api:ref:refs/heads/develop"
          }
        }
      }
    ]
  })

  tags = {
    Name        = "github-actions-dev-role"
    Environment = "development"
  }
}

# Staging Role
resource "aws_iam_role" "github_actions_staging" {
  name = "github-actions-staging-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = "sts:AssumeRoleWithWebIdentity"
        Effect = "Allow"
        Principal = {
          Federated = aws_iam_openid_connect_provider.github.arn
        }
        Condition = {
          StringEquals = {
            "token.actions.githubusercontent.com:aud" = "sts.amazonaws.com"
          }
          StringLike = {
            "token.actions.githubusercontent.com:sub" = "repo:myorg/my-serverless-api:ref:refs/heads/main"
          }
        }
      }
    ]
  })

  tags = {
    Name        = "github-actions-staging-role"
    Environment = "staging"
  }
}

# Production Role (with additional MFA requirement optional)
resource "aws_iam_role" "github_actions_prod" {
  name = "github-actions-prod-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = "sts:AssumeRoleWithWebIdentity"
        Effect = "Allow"
        Principal = {
          Federated = aws_iam_openid_connect_provider.github.arn
        }
        Condition = {
          StringEquals = {
            "token.actions.githubusercontent.com:aud" = "sts.amazonaws.com"
          }
          StringLike = {
            "token.actions.githubusercontent.com:sub" = "repo:myorg/my-serverless-api:ref:refs/heads/main"
          }
        }
      }
    ]
  })

  tags = {
    Name        = "github-actions-prod-role"
    Environment = "production"
  }
}

# =============================================================================
# IAM Policies for GitHub Actions Roles
# =============================================================================

# Common policy for all environments (customize per environment as needed)
data "aws_iam_policy_document" "github_actions_policy" {
  statement {
    sid    = "LambdaPermissions"
    effect = "Allow"
    actions = [
      "lambda:CreateFunction",
      "lambda:UpdateFunctionCode",
      "lambda:UpdateFunctionConfiguration",
      "lambda:PublishVersion",
      "lambda:CreateAlias",
      "lambda:UpdateAlias",
      "lambda:GetFunction",
      "lambda:GetFunctionConfiguration",
      "lambda:ListVersionsByFunction",
      "lambda:ListAliases",
      "lambda:DeleteFunction",
      "lambda:InvokeFunction"
    ]
    resources = ["arn:aws:lambda:*:*:function:my-api-*"]
  }

  statement {
    sid    = "APIGatewayPermissions"
    effect = "Allow"
    actions = [
      "apigateway:GET",
      "apigateway:POST",
      "apigateway:PUT",
      "apigateway:DELETE",
      "apigateway:CreateDeployment",
      "apigateway:UpdateStage",
      "apigateway:CreateStage"
    ]
    resources = ["arn:aws:apigateway:*:*:/restapis/*"]
  }

  statement {
    sid    = "S3Permissions"
    effect = "Allow"
    actions = [
      "s3:GetObject",
      "s3:PutObject",
      "s3:DeleteObject",
      "s3:ListBucket"
    ]
    resources = [
      "arn:aws:s3:::my-api-artifacts-*",
      "arn:aws:s3:::my-api-artifacts-*/*"
    ]
  }

  statement {
    sid    = "CloudWatchPermissions"
    effect = "Allow"
    actions = [
      "logs:CreateLogGroup",
      "logs:CreateLogStream",
      "logs:PutLogEvents",
      "logs:DescribeLogStreams",
      "cloudwatch:PutMetricAlarm",
      "cloudwatch:DescribeAlarms",
      "cloudwatch:SetAlarmState"
    ]
    resources = ["*"]
  }

  statement {
    sid    = "TerraformStatePermissions"
    effect = "Allow"
    actions = [
      "s3:GetObject",
      "s3:PutObject",
      "s3:DeleteObject",
      "dynamodb:GetItem",
      "dynamodb:PutItem",
      "dynamodb:DeleteItem"
    ]
    resources = [
      "arn:aws:s3:::my-terraform-state-*",
      "arn:aws:s3:::my-terraform-state-*/*",
      "arn:aws:dynamodb:*:*:table/my-terraform-locks"
    ]
  }

  statement {
    sid    = "PassRolePermissions"
    effect = "Allow"
    actions = ["iam:PassRole"]
    resources = ["arn:aws:iam::*:role/lambda-execution-*"]
  }
}

resource "aws_iam_role_policy" "github_actions_dev_policy" {
  name   = "github-actions-dev-policy"
  role   = aws_iam_role.github_actions_dev.id
  policy = data.aws_iam_policy_document.github_actions_policy.json
}

resource "aws_iam_role_policy" "github_actions_staging_policy" {
  name   = "github-actions-staging-policy"
  role   = aws_iam_role.github_actions_staging.id
  policy = data.aws_iam_policy_document.github_actions_policy.json
}

resource "aws_iam_role_policy" "github_actions_prod_policy" {
  name   = "github-actions-prod-policy"
  role   = aws_iam_role.github_actions_prod.id
  policy = data.aws_iam_policy_document.github_actions_policy.json
}

# Attach AWS managed policy for basic execution
resource "aws_iam_role_policy_attachment" "lambda_basic_execution" {
  for_each = {
    dev       = aws_iam_role.github_actions_dev.id
    staging   = aws_iam_role.github_actions_staging.id
    production = aws_iam_role.github_actions_prod.id
  }

  role       = each.value
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}
```

### GitHub Actions Workflows

```yaml
# .github/workflows/ci.yml
name: Continuous Integration

on:
  push:
    branches: [develop, main]
  pull_request:
    branches: [develop, main]

env:
  NODE_VERSION: '20'
  AWS_REGION: 'us-east-1'

jobs:
  build-and-test:
    name: Build & Test
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run linter
        run: npm run lint
      
      - name: Run unit tests
        run: npm test -- --coverage
      
      - name: Upload coverage report
        uses: codecov/codecov-action@v3
        with:
          files: ./coverage/lcov.info
          fail_ci_if_error: false
      
      - name: Build deployment package
        run: npm run build
      
      - name: Upload build artifact
        uses: actions/upload-artifact@v4
        with:
          name: lambda-package
          path: dist/
          retention-days: 7

  security-scan:
    name: Security Scanning
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
      
      - name: Run CodeQL analysis
        uses: github/codeql-action/analyze@v3
        with:
          languages: javascript
      
      - name: Run npm audit
        run: npm audit --audit-level=high
        continue-on-error: true
      
      - name: Run Snyk security scan
        uses: snyk/actions/node@master
        env:
          SNYK_TOKEN: ${{ secrets.SNYK_TOKEN }}
        continue-on-error: true
      
      - name: Run Checkov for Terraform scanning
        uses: bridgecrewio/checkov-action@v12
        with:
          directory: infrastructure/
          framework: terraform
          soft_fail: true

  terraform-plan:
    name: Terraform Plan
    runs-on: ubuntu-latest
    needs: [build-and-test]
    if: github.event_name == 'pull_request'
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
      
      - name: Setup Terraform
        uses: hashicorp/setup-terraform@v3
        with:
          terraform_version: 1.6.0
      
      - name: Configure AWS credentials via OIDC
        uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: ${{ github.ref == 'refs/heads/develop' && 'arn:aws:iam::123456789012:role/github-actions-dev-role' || 'arn:aws:iam::123456789012:role/github-actions-staging-role' }}
          aws-region: ${{ env.AWS_REGION }}
      
      - name: Terraform Init
        run: terraform init -backend-config="bucket=my-terraform-state-${{ github.ref == 'refs/heads/develop' && 'dev' || 'staging' }}"
        working-directory: infrastructure/
      
      - name: Terraform Plan
        run: terraform plan -no-color -out=tfplan
        working-directory: infrastructure/
      
      - name: Comment PR with plan
        uses: actions/github-script@v7
        with:
          script: |
            const fs = require('fs');
            const plan = fs.readFileSync('infrastructure/tfplan', 'utf8');
            github.rest.issues.createComment({
              issue_number: context.issue.number,
              owner: context.repo.owner,
              repo: context.repo.repo,
              body: `## Terraform Plan\n\n\`\`\`\n${plan.substring(0, 65000)}\n\`\`\``
            });
```

```yaml
# .github/workflows/deploy-dev.yml
name: Deploy to Development

on:
  push:
    branches: [develop]

env:
  NODE_VERSION: '20'
  AWS_REGION: 'us-east-1'
  ENVIRONMENT: 'development'

jobs:
  deploy:
    name: Deploy to Dev
    runs-on: ubuntu-latest
    environment: development
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build deployment package
        run: npm run build
      
      - name: Setup Terraform
        uses: hashicorp/setup-terraform@v3
        with:
          terraform_version: 1.6.0
      
      - name: Configure AWS credentials via OIDC
        uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: arn:aws:iam::123456789012:role/github-actions-dev-role
          aws-region: ${{ env.AWS_REGION }}
      
      - name: Terraform Init
        run: terraform init -backend-config="bucket=my-terraform-state-dev" -backend-config="dynamodb_table=my-terraform-locks"
        working-directory: infrastructure/
      
      - name: Terraform Apply
        run: terraform apply -auto-approve -input=false
        working-directory: infrastructure/
      
      - name: Deploy Lambda
        run: |
          aws lambda update-function-code \
            --function-name my-api-dev \
            --zip-file fileb://dist/lambda.zip \
            --region ${{ env.AWS_REGION }}
          
          aws lambda publish-version \
            --function-name my-api-dev \
            --region ${{ env.AWS_REGION }}
          
          aws lambda update-alias \
            --function-name my-api-dev \
            --name dev \
            --function-version $(aws lambda get-function --function-name my-api-dev --region ${{ env.AWS_REGION }} --query 'Configuration.Version' --output text) \
            --region ${{ env.AWS_REGION }}
      
      - name: Run smoke tests
        run: |
          API_URL=$(terraform output -raw api_endpoint -chdir=infrastructure/)
          curl -f $API_URL/health || exit 1
      
      - name: Notify Slack on success
        if: success()
        uses: slackapi/slack-github-action@v1.24.0
        with:
          payload: |
            {
              "text": "✅ Development Deployment Successful",
              "blocks": [
                {
                  "type": "section",
                  "text": {
                    "type": "mrkdwn",
                    "text": "*✅ Development Deployment Successful*\n\n*Environment:* Development\n*Commit:* ${{ github.sha }}\n*Author:* ${{ github.actor }}\n*Duration:* ${{ job.status }}"
                  }
                }
              ]
            }
        env:
          SLACK_WEBHOOK_URL: ${{ secrets.SLACK_WEBHOOK_URL }}
      
      - name: Notify Slack on failure
        if: failure()
        uses: slackapi/slack-github-action@v1.24.0
        with:
          payload: |
            {
              "text": "❌ Development Deployment Failed",
              "blocks": [
                {
                  "type": "section",
                  "text": {
                    "type": "mrkdwn",
                    "text": "*❌ Development Deployment Failed*\n\n*Environment:* Development\n*Commit:* ${{ github.sha }}\n*Author:* ${{ github.actor }}\n\n<${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}|View Logs>"
                  }
                }
              ]
            }
        env:
          SLACK_WEBHOOK_URL: ${{ secrets.SLACK_WEBHOOK_URL }}
```

```yaml
# .github/workflows/deploy-prod.yml
name: Deploy to Production

on:
  release:
    types: [published]
  workflow_dispatch:
    inputs:
      version:
        description: 'Version to deploy'
        required: true
        default: 'latest'

env:
  NODE_VERSION: '20'
  AWS_REGION: 'us-east-1'
  ENVIRONMENT: 'production'

jobs:
  deploy:
    name: Deploy to Production
    runs-on: ubuntu-latest
    environment:
      name: production
      url: https://api.production.example.com
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
        with:
          ref: ${{ github.event.release.tag_name || github.event.inputs.version }}
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build deployment package
        run: npm run build
      
      - name: Setup Terraform
        uses: hashicorp/setup-terraform@v3
        with:
          terraform_version: 1.6.0
      
      - name: Configure AWS credentials via OIDC
        uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: arn:aws:iam::123456789012:role/github-actions-prod-role
          aws-region: ${{ env.AWS_REGION }}
      
      - name: Terraform Init
        run: terraform init -backend-config="bucket=my-terraform-state-prod" -backend-config="dynamodb_table=my-terraform-locks"
        working-directory: infrastructure/
      
      - name: Terraform Apply
        run: terraform apply -auto-approve -input=false
        working-directory: infrastructure/
      
      - name: Blue-Green Deployment
        id: deploy
        run: |
          FUNCTION_NAME="my-api-prod"
          GREEN_VERSION=$(aws lambda publish-version --function-name $FUNCTION_NAME --region ${{ env.AWS_REGION }} --query 'Version' --output text)
          
          # Update green alias to new version (currently receives 0% traffic)
          aws lambda update-alias \
            --function-name $FUNCTION_NAME \
            --name green \
            --function-version $GREEN_VERSION \
            --routing-config "AdditionalVersionWeights={}" \
            --region ${{ env.AWS_REGION }}
          
          # Gradual traffic shift: 10% → 50% → 100%
          echo "Shifting 10% traffic to green..."
          aws lambda update-alias \
            --function-name $FUNCTION_NAME \
            --name prod \
            --function-version $(aws lambda get-function --function-name $FUNCTION_NAME --region ${{ env.AWS_REGION }} --query 'Configuration.Version' --output text) \
            --routing-config "AdditionalVersionWeights={$GREEN_VERSION=0.1}" \
            --region ${{ env.AWS_REGION }}
          
          echo "GREEN_VERSION=$GREEN_VERSION" >> $GITHUB_OUTPUT
      
      - name: Wait and monitor
        run: sleep 60
      
      - name: Run production smoke tests
        run: |
          API_URL="https://api.production.example.com"
          
          # Health check
          curl -f $API_URL/health || exit 1
          
          # Functional test
          RESPONSE=$(curl -s -w "%{http_code}" $API_URL/v1/tasks)
          if [ "$RESPONSE" -ne 200 ]; then
            echo "Smoke test failed with status: $RESPONSE"
            exit 1
          fi
      
      - name: Complete traffic shift
        if: success()
        run: |
          aws lambda update-alias \
            --function-name my-api-prod \
            --name prod \
            --function-version ${{ steps.deploy.outputs.GREEN_VERSION }} \
            --routing-config "AdditionalVersionWeights={}" \
            --region ${{ env.AWS_REGION }}
      
      - name: Automatic Rollback
        if: failure()
        run: |
          echo "Deployment failed, initiating rollback..."
          
          # Get previous version
          PREVIOUS_VERSION=$(aws lambda list-versions-by-function \
            --function-name my-api-prod \
            --region ${{ env.AWS_REGION }} \
            --query 'Versions[-2].Version' \
            --output text)
          
          # Rollback alias to previous version
          aws lambda update-alias \
            --function-name my-api-prod \
            --name prod \
            --function-version $PREVIOUS_VERSION \
            --region ${{ env.AWS_REGION }}
          
          echo "Rollback complete to version $PREVIOUS_VERSION"
      
      - name: Notify Slack on success
        if: success()
        uses: slackapi/slack-github-action@v1.24.0
        with:
          payload: |
            {
              "text": "✅ Production Deployment Successful",
              "blocks": [
                {
                  "type": "section",
                  "text": {
                    "type": "mrkdwn",
                    "text": "*✅ Production Deployment Successful*\n\n*Version:* ${{ github.event.release.tag_name || github.event.inputs.version }}\n*Commit:* ${{ github.sha }}\n*Author:* ${{ github.actor }}\n\n*URL:* https://api.production.example.com"
                  }
                }
              ]
            }
        env:
          SLACK_WEBHOOK_URL: ${{ secrets.SLACK_WEBHOOK_URL }}
      
      - name: Notify Slack on failure
        if: failure()
        uses: slackapi/slack-github-action@v1.24.0
        with:
          payload: |
            {
              "text": "❌ Production Deployment Failed - Rollback Initiated",
              "blocks": [
                {
                  "type": "section",
                  "text": {
                    "type": "mrkdwn",
                    "text": "*❌ Production Deployment Failed*\n\n*Version:* ${{ github.event.release.tag_name || github.event.inputs.version }}\n*Commit:* ${{ github.sha }}\n\n*Status:* Automatic rollback initiated\n\n<${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}|View Logs>"
                  }
                }
              ]
            }
        env:
          SLACK_WEBHOOK_URL: ${{ secrets.SLACK_WEBHOOK_URL }}
```

```yaml
# .github/workflows/rollback.yml
name: Manual Rollback

on:
  workflow_dispatch:
    inputs:
      environment:
        description: 'Environment to rollback'
        required: true
        type: choice
        options:
          - development
          - staging
          - production
      version:
        description: 'Version to rollback to (leave empty for previous)'
        required: false

env:
  AWS_REGION: 'us-east-1'

jobs:
  rollback:
    name: Rollback Deployment
    runs-on: ubuntu-latest
    environment: ${{ inputs.environment }}
    
    steps:
      - name: Configure AWS credentials via OIDC
        uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: arn:aws:iam::123456789012:role/github-actions-${{ inputs.environment }}-role
          aws-region: ${{ env.AWS_REGION }}
      
      - name: Get previous version
        if: inputs.version == ''
        id: get-version
        run: |
          PREVIOUS_VERSION=$(aws lambda list-versions-by-function \
            --function-name my-api-${{ inputs.environment }} \
            --region ${{ env.AWS_REGION }} \
            --query 'Versions[-2].Version' \
            --output text)
          echo "PREVIOUS_VERSION=$PREVIOUS_VERSION" >> $GITHUB_OUTPUT
      
      - name: Rollback Lambda alias
        run: |
          TARGET_VERSION="${{ inputs.version || steps.get-version.outputs.PREVIOUS_VERSION }}"
          
          aws lambda update-alias \
            --function-name my-api-${{ inputs.environment }} \
            --name ${{ inputs.environment }} \
            --function-version $TARGET_VERSION \
            --region ${{ env.AWS_REGION }}
          
          echo "Rolled back to version $TARGET_VERSION"
      
      - name: Notify Slack
        uses: slackapi/slack-github-action@v1.24.0
        with:
          payload: |
            {
              "text": "🔄 Manual Rollback Complete",
              "blocks": [
                {
                  "type": "section",
                  "text": {
                    "type": "mrkdwn",
                    "text": "*🔄 Manual Rollback Complete*\n\n*Environment:* ${{ inputs.environment }}\n*Version:* ${{ inputs.version || steps.get-version.outputs.PREVIOUS_VERSION }}\n*Triggered by:* ${{ github.actor }}"
                  }
                }
              ]
            }
        env:
          SLACK_WEBHOOK_URL: ${{ secrets.SLACK_WEBHOOK_URL }}
```

---

## 🔧 GitHub Repository Setup

### 1. Create Environments

Go to **Settings → Environments** and create:

| Environment | Protection Rules | Deployment Branches |
|-------------|------------------|---------------------|
| `development` | None | `develop` |
| `staging` | None | `main` |
| `production` | Required reviewers (add team members) | `main`, release tags |

### 2. Configure Repository Secrets

Go to **Settings → Secrets and variables → Actions** and add:

| Secret Name | Description |
|-------------|-------------|
| `SLACK_WEBHOOK_URL` | Slack incoming webhook URL for notifications |
| `SNYK_TOKEN` | Snyk API token for security scanning (optional) |

### 3. Branch Protection Rules

Go to **Settings → Branches → Add branch protection rule**:

**For `main` branch:**
- ✅ Require a pull request before merging
- ✅ Require approvals (1)
- ✅ Require status checks to pass before merging
- ✅ Require branches to be up to date before merging
- ✅ Include administrators

**For `develop` branch:**
- ✅ Require status checks to pass before merging

---

## 💰 Cost Breakdown

**Monthly cost estimate:**

| Component | Unit Cost | Quantity | Monthly Cost |
|-----------|-----------|----------|--------------|
| **GitHub Actions** | Included: 2,000 min (free), $0.008/min (overage) | ~500 min/month | $0-4 |
| **Lambda** | $0.0000166667/GB-s + $0.20/million requests | 3 environments | ~$5-15 |
| **API Gateway** | $3.50/million requests (HTTP API) | ~100K requests | ~$0.35 |
| **CloudWatch Logs** | $0.50/GB ingestion | ~2 GB | ~$1 |
| **S3 (state + artifacts)** | $0.023/GB | ~1 GB | ~$0.02 |
| **DynamoDB (state locking)** | $0.25/million writes | ~1000 writes | ~$0.25 |
| **Total** | | | **~$7-21/month** |

---

## 🛠️ Troubleshooting Guide

### OIDC Authentication Failures

| Error | Cause | Solution |
|-------|-------|----------|
| `"Not authorized to perform sts:AssumeRoleWithWebIdentity"` | Trust policy subject doesn't match | Verify `sub` condition matches repo:org/repo:ref:refs/heads/branch |
| `"Invalid identity token"` | OIDC provider not configured correctly | Check issuer URL is `token.actions.githubusercontent.com` |
| `"Access Denied"` | IAM role missing permissions | Attach required policies to the role |

### Workflow Execution Failures

| Error | Cause | Solution |
|-------|-------|----------|
| `Workflow not found` | Workflow file has syntax errors | Validate YAML syntax, check workflow name |
| `Job stuck on waiting` | Environment approval pending | Check environment protection rules and approvers |
| `Timeout exceeded` | Job exceeded 6-hour limit | Optimize workflow, split into multiple jobs |

### Deployment Issues

| Error | Cause | Solution |
|-------|-------|----------|
| `Lambda function not found` | Function doesn't exist in target region | Run Terraform apply first to create resources |
| `API Gateway deployment failed` | Stage name mismatch | Verify stage name matches Terraform output |
| `Terraform state locked` | Previous run didn't release lock | Check DynamoDB table, use `terraform force-unlock <LOCK_ID>` |

### CloudWatch Logs Insights Queries

```sql
-- Find Lambda errors in last 24 hours
fields @timestamp, @message
| filter @message like /ERROR/
| sort @timestamp desc
| limit 100

-- Find deployment-related errors
fields @timestamp, @message
| filter @message like /Deployment/ or @message like /Rollback/
| sort @timestamp desc
| limit 50

-- Find API Gateway 5XX errors
fields @timestamp, @message
| filter @message like /5[0-9]{2}/
| stats count() by bin(5m)
| sort @timestamp desc
```

---

## 🎓 Learning Resources

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [AWS OIDC Federation Guide](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_create_oidc.html)
- [Configuring OpenID Connect in Amazon Web Services](https://docs.github.com/en/actions/deployment/security-hardening-your-deployments/configuring-openid-connect-in-amazon-web-services)
- [Terraform AWS Provider](https://registry.terraform.io/providers/hashicorp/aws/latest/docs)
- [Lambda Deployment Strategies](https://aws.amazon.com/blogs/compute/using-aws-lambda-aliases-to-implement-blue-green-deployments/)

---

*Prompt Version: 1.0 | Last Updated: March 2026 | Author: AWS Prompt Guide*
