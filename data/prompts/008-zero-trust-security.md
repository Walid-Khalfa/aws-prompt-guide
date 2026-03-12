# Zero-Trust Network Security Setup

## 📋 The Prompt

```
Create a production-ready, zero-trust network security architecture on AWS with the following specifications:

## Zero-Trust Principles

Implement these zero-trust security principles:
1. **Never Trust, Always Verify** - No implicit trust based on network location
2. **Least Privilege Access** - Minimum required permissions for each resource
3. **Micro-Segmentation** - Fine-grained network isolation between workloads
4. **Explicit Verification** - Every request must be authenticated and authorized
5. **Assume Breach** - Design for containment and minimal blast radius

## Network Architecture

Design a secure VPC with:
1. **VPC Configuration**:
   - CIDR: 10.0.0.0/16
   - 3 Availability Zones for HA
   - No internet gateway (completely isolated) or limited IGW with strict controls
   - VPC Flow Logs enabled to CloudWatch Logs

2. **Subnet Tiers**:
   - Public subnet (restricted): Only for VPC endpoints, NAT Gateway
   - Private application subnet: For application workloads
   - Private data subnet: For databases, completely isolated
   - Management subnet: For bastion host, Session Manager

3. **Network Isolation**:
   - Security groups as primary enforcement
   - Network ACLs as secondary layer
   - No route to internet from private subnets
   - VPC endpoints for all AWS service access

## VPC Endpoints (PrivateLink)

Configure VPC endpoints for all AWS services:
1. **Gateway Endpoints**:
   - S3 (com.amazonaws.region.s3)
   - DynamoDB (com.amazonaws.region.dynamodb)

2. **Interface Endpoints** (deploy in private subnets):
   - CloudWatch Logs (logs.region.amazonaws.com)
   - CloudWatch Metrics (monitoring.region.amazonaws.com)
   - EC2 (ec2.region.amazonaws.com)
   - KMS (kms.region.amazonaws.com)
   - Secrets Manager (secretsmanager.region.amazonaws.com)
   - SSM (ssm.region.amazonaws.com)
   - SSM Messages (ssmmessages.region.amazonaws.com)
   - EC2 Messages (ec2messages.region.amazonaws.com)
   - STS (sts.region.amazonaws.com)
   - Lambda (lambda.region.amazonaws.com)
   - SNS (sns.region.amazonaws.com)
   - SQS (sqs.region.amazonaws.com)

3. **Endpoint Policies**:
   - Restrict S3 endpoint to specific buckets
   - Restrict KMS endpoint to specific keys
   - Restrict Secrets Manager to specific secrets
   - Deny access outside VPC

## Security Groups

Implement least-privilege security groups:
1. **Bastion/Session Manager SG**:
   - Inbound: SSH (22) from corporate IPs only
   - Outbound: HTTPS (443) to VPC endpoints only

2. **Application SG**:
   - Inbound: App port (8080/443) from ALB SG only
   - Outbound: HTTPS to VPC endpoints only
   - No inbound from public internet

3. **Database SG**:
   - Inbound: DB port (3306/5432) from Application SG only
   - Outbound: None (or KMS for encryption)
   - No internet access

4. **ALB SG** (if used):
   - Inbound: HTTPS (443) from specific CIDRs (corporate, partners)
   - Outbound: App port to Application SG

5. **VPC Endpoint SG**:
   - Inbound: HTTPS (443) from VPC CIDR
   - Outbound: HTTPS to AWS service

## Network ACLs

Configure NACLs as defense-in-depth:
1. **Public Subnet NACL**:
   - Inbound: Allow 443 from VPC CIDR, Allow ephemeral ports
   - Outbound: Allow 443 to AWS service IPs, Allow ephemeral ports
   - Deny all other traffic

2. **Private Application NACL**:
   - Inbound: Allow all from VPC CIDR
   - Outbound: Allow all to VPC CIDR, Allow 443 to VPC endpoints
   - Deny all internet traffic

3. **Private Data NACL**:
   - Inbound: Allow DB ports from application subnet CIDR only
   - Outbound: Allow responses to application subnet CIDR only
   - Deny all other traffic

## IAM & Resource Policies

Implement IAM-based network security:
1. **VPC Endpoint Policies**:
   - S3: Restrict to specific buckets and actions
   - KMS: Restrict to specific keys and actions
   - Secrets Manager: Restrict to specific secrets
   - STS: Restrict to specific actions (AssumeRole, GetCallerIdentity)

2. **S3 Bucket Policies**:
   - Deny access outside VPC (aws:SourceVpc condition)
   - Deny non-HTTPS requests (aws:SecureTransport)
   - Require specific VPC endpoints
   - Enable bucket logging

3. **KMS Key Policies**:
   - Restrict to specific IAM roles
   - Restrict to VPC endpoint access
   - Enable key rotation
   - Audit all key usage

4. **Secrets Manager Policies**:
   - Restrict to specific Lambda functions/RDS instances
   - Require VPC endpoint access
   - Audit all secret access

## AWS Systems Manager (SSM)

Replace SSH with SSM Session Manager:
1. **Session Manager Configuration**:
   - No SSH keys required
   - IAM-based access control
   - CloudWatch Logs for session logging
   - S3 bucket for session recording

2. **Instance Configuration**:
   - SSM Agent installed (Amazon Linux 2/2023 has it by default)
   - IAM instance profile with SSM permissions
   - VPC endpoints for SSM, SSM Messages, EC2 Messages

3. **Access Control**:
   - IAM policies for who can start sessions
   - Resource tags for which instances can be accessed
   - CloudTrail logging of all session activity

## AWS PrivateLink (Cross-Account)

Configure PrivateLink for cross-account access:
1. **VPC Endpoint Service**:
   - Create endpoint service for internal application
   - Require manual approval for connections
   - Restrict to specific principal (account/role)

2. **VPC Endpoint (Consumer)**:
   - Create interface endpoint to service
   - Access cross-account service privately
   - No traffic over public internet

## Security Monitoring

Implement comprehensive security monitoring:
1. **VPC Flow Logs**:
   - All traffic (ACCEPT and REJECT)
   - CloudWatch Logs destination
   - 90-day retention
   - Athena queries for analysis

2. **CloudTrail**:
   - Management events (read/write)
   - Data events for S3, Lambda
   - CloudWatch Logs integration
   - Log file validation (integrity)

3. **Security Hub**:
   - Enable all security standards
   - CIS AWS Foundations Benchmark
   - AWS Foundational Security Best Practices
   - Automated compliance checks

4. **GuardDuty**:
   - Enable for threat detection
   - S3 protection
   - Kubernetes protection (if EKS)
   - Automated response with Lambda

5. **Config Rules**:
   - Restricted SSH security group
   - VPC flow logs enabled
   - EBS encryption enabled
   - RDS encryption enabled
   - S3 bucket public access blocked

## Deliverables

Provide the following in your response:

### 1. Architecture Diagram
Create an ASCII diagram showing:
- VPC with all subnet tiers
- VPC endpoints (gateway and interface)
- Security group boundaries
- NACL enforcement points
- Traffic flow (allowed/denied)
- SSM Session Manager access
- PrivateLink cross-account connections

### 2. Terraform Configuration
Provide complete Infrastructure as Code:
- `vpc.tf` - VPC, subnets, route tables, NACLs
- `endpoints.tf` - All VPC endpoints with policies
- `security-groups.tf` - All security groups with rules
- `ssm.tf` - Session Manager configuration
- `kms.tf` - KMS keys with policies
- `s3.tf` - S3 buckets with VPC-restricted policies
- `cloudtrail.tf` - CloudTrail with integrity validation
- `security-hub.tf` - Security Hub, GuardDuty, Config
- `flow-logs.tf` - VPC Flow Logs configuration
- `privatelink.tf` - VPC Endpoint Service (if cross-account)
- `iam.tf` - IAM roles and policies
- `variables.tf` - Input variables
- `outputs.tf` - VPC ID, endpoint IDs, security group IDs

### 3. VPC Endpoint Policies
Provide JSON policies for:
- S3 endpoint (bucket-specific)
- KMS endpoint (key-specific)
- Secrets Manager endpoint (secret-specific)
- STS endpoint (action-restricted)

### 4. Security Group Rules
Provide security group configurations for:
- Bastion/Session Manager
- Application servers
- Databases (RDS/Aurora)
- ALB (if used)
- VPC endpoints

### 5. NACL Rules
Provide NACL configurations for:
- Public subnet
- Private application subnet
- Private data subnet

### 6. S3 Bucket Policy
Provide bucket policy with:
- VPC restriction (aws:SourceVpc)
- HTTPS requirement (aws:SecureTransport)
- VPC endpoint restriction
- Logging configuration

### 7. KMS Key Policy
Provide key policy with:
- IAM role restrictions
- VPC endpoint restriction
- Key rotation enabled
- Audit logging

### 8. Session Manager Configuration
Provide:
- IAM policies for session access
- SSM document preferences
- CloudWatch Logs configuration
- S3 recording bucket configuration

### 9. Security Monitoring Setup
Provide:
- VPC Flow Logs configuration
- CloudTrail configuration
- Security Hub standards
- GuardDuty configuration
- Config rules
- CloudWatch dashboards for security

### 10. Operational Runbook
Document:
- How to access instances (SSM vs. SSH)
- How to investigate security events
- How to add new VPC endpoints
- How to modify security groups
- How to review VPC Flow Logs
- Athena queries for security analysis
- Incident response procedures

### 11. Cost Breakdown
Estimate costs for:
- VPC Interface Endpoints (per hour + data)
- VPC Flow Logs (ingestion + storage)
- CloudTrail (management + data events)
- Security Hub (if applicable)
- GuardDuty (if applicable)
- Config rules (if applicable)
- Total monthly cost

### 12. Troubleshooting Guide
Common issues and solutions:
- VPC endpoint connectivity failures
- Security group blocking legitimate traffic
- NACL blocking return traffic
- SSM Session Manager connection failures
- KMS access denied errors
- S3 access denied with VPC policy

## Best Practices to Follow

1. **Zero-Trust Design**:
   - No implicit trust based on network location
   - Every request authenticated and authorized
   - Micro-segmentation between workloads
   - Least privilege at every layer

2. **Defense in Depth**:
   - Security groups (stateful)
   - NACLs (stateless)
   - IAM policies
   - Resource policies (S3, KMS)
   - Encryption at rest and in transit

3. **Monitoring & Detection**:
   - VPC Flow Logs for all traffic
   - CloudTrail for all API calls
   - GuardDuty for threat detection
   - Security Hub for compliance

4. **Operational Excellence**:
   - SSM Session Manager instead of SSH
   - Infrastructure as Code for all changes
   - Automated compliance checking
   - Regular security reviews

## Output Format

Structure your response with clear headings. Use code blocks with language specifiers (json, hcl, py, bash). Include comments explaining key security decisions. Provide copy-paste ready configurations.
```

---

## 📖 Context & Documentation

### Prerequisites

Before using this prompt, ensure you have:

| Requirement | Details |
|-------------|---------|
| **AWS Account** | Active AWS account with permissions to create VPC, IAM, KMS, CloudTrail, Security Hub, GuardDuty resources |
| **AWS CLI** | Version 2.x installed and configured |
| **Terraform** | Version 1.5+ installed |
| **IAM Permissions** | `ec2:*`, `iam:*`, `kms:*`, `s3:*`, `cloudtrail:*`, `securityhub:*`, `guardduty:*`, `config:*`, `logs:*`, `ssm:*` |
| **Security Hub Available** | Ensure Security Hub is available in your region |

### Use Case

**Who is this for?**
- **Security Teams**: Implementing zero-trust network architecture
- **Compliance Teams**: Meeting regulatory requirements (SOC 2, HIPAA, PCI-DSS)
- **DevOps Engineers**: Building secure infrastructure for sensitive workloads
- **Enterprise Architects**: Designing secure multi-account environments

**What problem does this solve?**
- Eliminates implicit trust in network perimeter
- Provides fine-grained access control at every layer
- Enables private AWS service access without internet
- Implements comprehensive security monitoring
- Reduces attack surface and blast radius
- Saves security architecture time (typically 5-10 days of work)

### Expected Outcome

After using this prompt, developers will have:

✅ Complete zero-trust network architecture on AWS
✅ VPC with private subnets and no internet exposure
✅ VPC endpoints for all AWS services (PrivateLink)
✅ Least-privilege security groups and NACLs
✅ SSM Session Manager instead of SSH
✅ KMS encryption with VPC restrictions
✅ S3 buckets with VPC-only access policies
✅ Comprehensive security monitoring (Flow Logs, CloudTrail, Security Hub, GuardDuty)
✅ Complete Terraform code for all resources
✅ Operational runbook for security operations

### Troubleshooting Tips

| Issue | Solution |
|-------|----------|
| **VPC endpoint connectivity fails** | Check endpoint policy allows the action, verify security group allows 443, check DNS resolution |
| **SSM Session Manager won't connect** | Verify SSM Agent running, check IAM instance profile, verify VPC endpoints for SSM exist |
| **KMS access denied** | Check key policy allows the role, verify VPC endpoint policy, check key is not disabled |
| **S3 access denied with VPC policy** | Verify bucket policy aws:SourceVpc matches your VPC ID, check endpoint policy allows S3 actions |
| **NACL blocking traffic** | Remember NACLs are stateless - allow ephemeral ports (1024-65535) for return traffic |
| **Security Hub not showing findings** | Enable security standards, wait 24 hours for initial scan, check permissions |
| **Flow Logs not appearing** | Verify IAM role has logs:CreateLogStream and logs:PutLogEvents permissions |

---

## 🏗️ AWS Services & Best Practices

### AWS Services Utilized

| Service | Purpose |
|---------|---------|
| **Amazon VPC** | Isolated network environment |
| **VPC Endpoints (PrivateLink)** | Private connectivity to AWS services |
| **Security Groups** | Stateful instance-level firewall |
| **Network ACLs** | Stateless subnet-level firewall |
| **AWS Systems Manager** | Secure instance management without SSH |
| **AWS KMS** | Encryption key management |
| **Amazon S3** | Secure storage with VPC restrictions |
| **VPC Flow Logs** | Network traffic monitoring |
| **AWS CloudTrail** | API activity logging |
| **AWS Security Hub** | Centralized security compliance |
| **Amazon GuardDuty** | Threat detection |
| **AWS Config** | Configuration compliance |
| **Amazon CloudWatch** | Logs, metrics, dashboards |
| **AWS IAM** | Identity and access management |

### AWS Well-Architected Framework Alignment

| Pillar | Implementation |
|--------|----------------|
| **Operational Excellence** | SSM Session Manager, IaC, automated compliance, runbooks |
| **Security** | Zero-trust design, least privilege, encryption, monitoring |
| **Reliability** | Multi-AZ deployment, no single point of failure |
| **Performance Efficiency** | VPC endpoints reduce latency to AWS services |
| **Cost Optimization** | Right-size endpoints, optimize Flow Logs retention |

### Zero-Trust Security Patterns

| Pattern | Use Case | Implementation |
|---------|----------|----------------|
| **Network Isolation** | Protect sensitive workloads | Private subnets, no IGW, VPC endpoints |
| **Micro-Segmentation** | Limit blast radius | Security groups per tier, NACLs |
| **Private Service Access** | Access AWS services securely | VPC endpoints with restrictive policies |
| **Key-Based Access** | Replace SSH keys | SSM Session Manager with IAM |
| **Resource Policies** | Defense in depth | S3, KMS, Secrets Manager policies |

---

## 📝 Example: Complete Zero-Trust Architecture

Here's a complete example generated from this prompt:

### Scenario
Healthcare application requiring HIPAA compliance:
- Completely isolated VPC (no internet access)
- All AWS service access via PrivateLink
- Encryption at rest and in transit
- Comprehensive audit logging
- No SSH access (SSM only)

### Architecture Diagram (ASCII)

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                         Zero-Trust Network Architecture                          │
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                              VPC: 10.0.0.0/16                            │   │
│  │                                                                          │   │
│  │  ┌──────────────────────────────────────────────────────────────────┐  │   │
│  │  │                      us-east-1a                                   │  │   │
│  │  │                                                                   │  │   │
│  │  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐              │  │   │
│  │  │  │   Public    │  │  Private    │  │   Private   │              │  │   │
│  │  │  │  Subnet     │  │  App        │  │   Data      │              │  │   │
│  │  │  │  10.0.1.0/24│  │  10.0.11.0/24│ │  10.0.21.0/24│             │  │   │
│  │  │  │             │  │             │  │             │              │  │   │
│  │  │  │ ┌─────────┐ │  │ ┌─────────┐ │  │ ┌─────────┐ │              │  │   │
│  │  │  │ │   NAT   │ │  │ │   App   │ │  │ │   RDS   │ │              │  │   │
│  │  │  │ │ Gateway │ │  │ │ Server  │ │  │ │ Aurora  │ │              │  │   │
│  │  │  │ └─────────┘ │  │ └─────────┘ │  │ └─────────┘ │              │  │   │
│  │  │  │             │  │             │  │             │              │  │   │
│  │  │  │ ┌─────────┐ │  │ ┌─────────┐ │  │ ┌─────────┐ │              │  │   │
│  │  │  │ │  VPC    │ │  │ │  VPC    │ │  │ │  VPC    │ │              │  │   │
│  │  │  │ │Endpoint │ │  │ │Endpoint │ │  │ │Endpoint │ │              │  │   │
│  │  │  │ │ (S3)    │ │  │ │ (Logs)  │ │  │ │ (KMS)   │ │              │  │   │
│  │  │  │ └─────────┘ │  │ └─────────┘ │  │ └─────────┘ │              │  │   │
│  │  │  │             │  │             │  │             │              │  │   │
│  │  │  │ ┌─────────┐ │  │ ┌─────────┐ │  │             │              │  │   │
│  │  │  │ │ Bastion │ │  │ │  SSM    │ │  │             │              │  │   │
│  │  │  │ │  (SSH)  │ │  │ │ Agent   │ │  │             │              │  │   │
│  │  │  │ └─────────┘ │  │ └─────────┘ │  │             │              │  │   │
│  │  │  │             │  │             │  │             │              │  │   │
│  │  │  └─────────────┘  └─────────────┘  └─────────────┘              │  │   │
│  │  │       │                  │                  │                    │  │   │
│  │  │       └──────────────────┼──────────────────┘                    │  │   │
│  │  └──────────────────────────┼────────────────────────────────────────┘  │   │
│  │                              │                                           │   │
│  │  ┌──────────────────────────┼────────────────────────────────────────┐  │   │
│  │  │                      us-east-1b                                   │  │   │
│  │  │                                                                   │  │   │
│  │  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐              │  │   │
│  │  │  │   Public    │  │  Private    │  │   Private   │              │  │   │
│  │  │  │  Subnet     │  │  App        │  │   Data      │              │  │   │
│  │  │  │  10.0.2.0/24│  │  10.0.12.0/24│ │  10.0.22.0/24│             │  │   │
│  │  │  │             │  │             │  │             │              │  │   │
│  │  │  │ ┌─────────┐ │  │ ┌─────────┐ │  │ ┌─────────┐ │              │  │   │
│  │  │  │ │   NAT   │ │  │ │   App   │ │  │ │   RDS   │ │              │  │   │
│  │  │  │ │ Gateway │ │  │ │ Server  │ │  │ │ Aurora  │ │              │  │   │
│  │  │  │ └─────────┘ │  │ └─────────┘ │  │ └─────────┘ │              │  │   │
│  │  │  │             │  │             │  │             │              │  │   │
│  │  │  │ ┌─────────┐ │  │ ┌─────────┐ │  │ ┌─────────┐ │              │  │   │
│  │  │  │ │  VPC    │ │  │ │  VPC    │ │  │ │  VPC    │ │              │  │   │
│  │  │  │ │Endpoint │ │  │ │Endpoint │ │  │ │Endpoint │ │              │  │   │
│  │  │  │ │(DynamoDB)│ │ │ (Secrets) │ │ │  (STS)    │ │              │  │   │
│  │  │  │ └─────────┘ │  │ └─────────┘ │  │ └─────────┘ │              │  │   │
│  │  │  │             │  │             │  │             │              │  │   │
│  │  │  └─────────────┘  └─────────────┘  └─────────────┘              │  │   │
│  │  │                                                                   │  │   │
│  │  └───────────────────────────────────────────────────────────────────┘  │   │
│  │                                                                          │   │
│  │  ┌───────────────────────────────────────────────────────────────────┐  │   │
│  │  │                      us-east-1c                                   │  │   │
│  │  │  (Similar structure with VPC Endpoints for remaining services)   │  │   │
│  │  └───────────────────────────────────────────────────────────────────┘  │   │
│  │                                                                          │   │
│  │  Security Boundaries:                                                    │   │
│  │  ═══════════════════                                                     │   │
│  │  ││ Security Group ││ - Instance-level stateful firewall                │   │
│  │  └└ NACL          ┘┘ - Subnet-level stateless firewall                  │   │
│  │                                                                          │   │
│  └──────────────────────────────────────────────────────────────────────────┘   │
│                                                                                 │
│  Traffic Flow (Zero-Trust):                                                     │
│  ═══════════════════════                                                        │
│  1. User → SSM Session Manager → Bastion (IAM authenticated)                   │
│  2. App → Security Group → App (only from ALB SG)                              │
│  3. App → VPC Endpoint → AWS Services (private, no internet)                   │
│  4. App → Security Group → RDS (only on DB port)                               │
│  5. All traffic logged to VPC Flow Logs                                        │
│  6. All API calls logged to CloudTrail                                         │
│                                                                                 │
│  Cross-Account PrivateLink (Optional):                                          │
│  ═══════════════════════════════                                                │
│  ┌─────────────────┐         ┌─────────────────┐                               │
│  │  Consumer VPC   │────────▶│  Endpoint Svc   │◀───────┐                      │
│  │  (Account B)    │  VPCE   │  (Provider VPC) │        │                      │
│  │                 │         │                 │        │                      │
│  │                 │         │  ┌───────────┐  │        │                      │
│  │                 │         │  │ Internal  │  │        │                      │
│  │                 │         │  │ Service   │  │        │                      │
│  │                 │         │  └───────────┘  │        │                      │
│  └─────────────────┘         └─────────────────┘        │                      │
│                                                  Other Consumers               │
│                                                                                 │
│  Security Monitoring:                                                           │
│  ════════════════════                                                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │  VPC Flow    │  │  CloudTrail  │  │  Security    │  │   GuardDuty  │       │
│  │    Logs      │  │              │  │    Hub       │  │              │       │
│  │              │  │              │  │              │  │              │       │
│  │ - All traffic│  │ - All API    │  │ - Compliance │  │ - Threat     │       │
│  │ - ACCEPT/    │  │   calls      │  │   checks     │  │   detection  │       │
│  │   REJECT     │  │ - Integrity  │  │ - CIS        │  │ - S3         │       │
│  │              │  │   validated  │  │ - Findings   │  │   protection │       │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘       │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### Terraform Configuration (Key Resources)

```hcl
# =============================================================================
# Provider & Data Sources
# =============================================================================

provider "aws" {
  region = var.aws_region
}

data "aws_caller_identity" "current" {}
data "aws_region" "current" {}
data "aws_availability_zones" "available" {
  state = "available"
}

# =============================================================================
# VPC Configuration
# =============================================================================

resource "aws_vpc" "main" {
  cidr_block           = var.vpc_cidr
  enable_dns_hostnames = true
  enable_dns_support   = true

  tags = {
    Name        = "${var.environment}-zero-trust-vpc"
    Environment = var.environment
  }
}

# =============================================================================
# VPC Flow Logs
# =============================================================================

resource "aws_cloudwatch_log_group" "flow_logs" {
  name              = "/aws/vpc/flow-logs/${var.environment}"
  retention_in_days = 90

  tags = {
    Name        = "${var.environment}-vpc-flow-logs"
    Environment = var.environment
  }
}

resource "aws_iam_role" "flow_logs" {
  name = "${var.environment}-vpc-flow-logs-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = "sts:AssumeRole"
        Effect = "Allow"
        Principal = {
          Service = "vpc-flow-logs.amazonaws.com"
        }
      }
    ]
  })
}

resource "aws_iam_role_policy" "flow_logs" {
  name = "${var.environment}-vpc-flow-logs-policy"
  role = aws_iam_role.flow_logs.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = [
          "logs:CreateLogGroup",
          "logs:CreateLogStream",
          "logs:PutLogEvents",
          "logs:DescribeLogGroups",
          "logs:DescribeLogStreams"
        ]
        Resource = "*"
      }
    ]
  })
}

resource "aws_flow_log" "main" {
  iam_role_arn    = aws_iam_role.flow_logs.arn
  log_destination = aws_cloudwatch_log_group.flow_logs.arn
  traffic_type    = "ALL"
  vpc_id          = aws_vpc.main.id

  tags = {
    Name        = "${var.environment}-vpc-flow-logs"
    Environment = var.environment
  }
}

# =============================================================================
# VPC Endpoints - Gateway
# =============================================================================

resource "aws_vpc_endpoint" "s3" {
  vpc_id            = aws_vpc.main.id
  service_name      = "com.amazonaws.${data.aws_region.current.name}.s3"
  vpc_endpoint_type = "Gateway"

  route_table_ids = [
    aws_route_table.private_app.id,
    aws_route_table.private_data.id
  ]

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid    = "RestrictToSpecificBuckets"
        Effect = "Allow"
        Principal = "*"
        Action = [
          "s3:GetObject",
          "s3:PutObject",
          "s3:ListBucket"
        ]
        Resource = [
          aws_s3_bucket.application.arn,
          "${aws_s3_bucket.application.arn}/*"
        ]
        Condition = {
          StringEquals = {
            "aws:SourceVpce" = aws_vpc_endpoint.s3.id
          }
        }
      }
    ]
  })

  tags = {
    Name        = "${var.environment}-s3-endpoint"
    Environment = var.environment
  }
}

resource "aws_vpc_endpoint" "dynamodb" {
  vpc_id            = aws_vpc.main.id
  service_name      = "com.amazonaws.${data.aws_region.current.name}.dynamodb"
  vpc_endpoint_type = "Gateway"

  route_table_ids = [
    aws_route_table.private_app.id,
    aws_route_table.private_data.id
  ]

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid    = "DynamoDBAccess"
        Effect = "Allow"
        Principal = "*"
        Action = [
          "dynamodb:GetItem",
          "dynamodb:PutItem",
          "dynamodb:UpdateItem",
          "dynamodb:DeleteItem",
          "dynamodb:Query",
          "dynamodb:Scan"
        ]
        Resource = [
          "arn:aws:dynamodb:${data.aws_region.current.name}:${data.aws_caller_identity.current.account_id}:table/${var.environment}-*"
        ]
      }
    ]
  })

  tags = {
    Name        = "${var.environment}-dynamodb-endpoint"
    Environment = var.environment
  }
}

# =============================================================================
# VPC Endpoints - Interface
# =============================================================================

resource "aws_vpc_endpoint" "logs" {
  vpc_id            = aws_vpc.main.id
  service_name      = "com.amazonaws.${data.aws_region.current.name}.logs"
  vpc_endpoint_type = "Interface"

  subnet_ids = aws_subnet.private_app[*].id

  security_group_ids = [aws_security_group.vpc_endpoints.id]

  private_dns_enabled = true

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid    = "CloudWatchLogsAccess"
        Effect = "Allow"
        Principal = "*"
        Action = [
          "logs:CreateLogGroup",
          "logs:CreateLogStream",
          "logs:PutLogEvents",
          "logs:DescribeLogStreams"
        ]
        Resource = "*"
      }
    ]
  })

  tags = {
    Name        = "${var.environment}-logs-endpoint"
    Environment = var.environment
  }
}

resource "aws_vpc_endpoint" "kms" {
  vpc_id            = aws_vpc.main.id
  service_name      = "com.amazonaws.${data.aws_region.current.name}.kms"
  vpc_endpoint_type = "Interface"

  subnet_ids = aws_subnet.private_app[*].id

  security_group_ids = [aws_security_group.vpc_endpoints.id]

  private_dns_enabled = true

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid    = "KMSAccess"
        Effect = "Allow"
        Principal = "*"
        Action = [
          "kms:Encrypt",
          "kms:Decrypt",
          "kms:GenerateDataKey",
          "kms:DescribeKey"
        ]
        Resource = [
          aws_kms_key.main.arn
        ]
        Condition = {
          StringEquals = {
            "aws:SourceVpce" = aws_vpc_endpoint.kms.id
          }
        }
      }
    ]
  })

  tags = {
    Name        = "${var.environment}-kms-endpoint"
    Environment = var.environment
  }
}

resource "aws_vpc_endpoint" "secretsmanager" {
  vpc_id            = aws_vpc.main.id
  service_name      = "com.amazonaws.${data.aws_region.current.name}.secretsmanager"
  vpc_endpoint_type = "Interface"

  subnet_ids = aws_subnet.private_app[*].id

  security_group_ids = [aws_security_group.vpc_endpoints.id]

  private_dns_enabled = true

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid    = "SecretsManagerAccess"
        Effect = "Allow"
        Principal = "*"
        Action = [
          "secretsmanager:GetSecretValue"
        ]
        Resource = [
          "arn:aws:secretsmanager:${data.aws_region.current.name}:${data.aws_caller_identity.current.account_id}:secret:${var.environment}/*"
        ]
      }
    ]
  })

  tags = {
    Name        = "${var.environment}-secrets-endpoint"
    Environment = var.environment
  }
}

resource "aws_vpc_endpoint" "ssm" {
  vpc_id            = aws_vpc.main.id
  service_name      = "com.amazonaws.${data.aws_region.current.name}.ssm"
  vpc_endpoint_type = "Interface"

  subnet_ids = aws_subnet.private_app[*].id

  security_group_ids = [aws_security_group.vpc_endpoints.id]

  private_dns_enabled = true

  tags = {
    Name        = "${var.environment}-ssm-endpoint"
    Environment = var.environment
  }
}

resource "aws_vpc_endpoint" "ssmmessages" {
  vpc_id            = aws_vpc.main.id
  service_name      = "com.amazonaws.${data.aws_region.current.name}.ssmmessages"
  vpc_endpoint_type = "Interface"

  subnet_ids = aws_subnet.private_app[*].id

  security_group_ids = [aws_security_group.vpc_endpoints.id]

  private_dns_enabled = true

  tags = {
    Name        = "${var.environment}-ssmmessages-endpoint"
    Environment = var.environment
  }
}

resource "aws_vpc_endpoint" "ec2messages" {
  vpc_id            = aws_vpc.main.id
  service_name      = "com.amazonaws.${data.aws_region.current.name}.ec2messages"
  vpc_endpoint_type = "Interface"

  subnet_ids = aws_subnet.private_app[*].id

  security_group_ids = [aws_security_group.vpc_endpoints.id]

  private_dns_enabled = true

  tags = {
    Name        = "${var.environment}-ec2messages-endpoint"
    Environment = var.environment
  }
}

resource "aws_vpc_endpoint" "sts" {
  vpc_id            = aws_vpc.main.id
  service_name      = "com.amazonaws.${data.aws_region.current.name}.sts"
  vpc_endpoint_type = "Interface"

  subnet_ids = aws_subnet.private_app[*].id

  security_group_ids = [aws_security_group.vpc_endpoints.id]

  private_dns_enabled = true

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid    = "STSAccess"
        Effect = "Allow"
        Principal = "*"
        Action = [
          "sts:AssumeRole",
          "sts:GetCallerIdentity"
        ]
        Resource = "*"
      }
    ]
  })

  tags = {
    Name        = "${var.environment}-sts-endpoint"
    Environment = var.environment
  }
}

# =============================================================================
# Security Groups
# =============================================================================

# VPC Endpoints Security Group
resource "aws_security_group" "vpc_endpoints" {
  name        = "${var.environment}-vpc-endpoints-sg"
  description = "Security group for VPC endpoints"
  vpc_id      = aws_vpc.main.id

  ingress {
    description = "HTTPS from VPC"
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = [var.vpc_cidr]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name        = "${var.environment}-vpc-endpoints-sg"
    Environment = var.environment
  }
}

# Application Security Group
resource "aws_security_group" "application" {
  name        = "${var.environment}-application-sg"
  description = "Security group for application servers"
  vpc_id      = aws_vpc.main.id

  ingress {
    description     = "HTTPS from ALB"
    from_port       = 443
    to_port         = 443
    protocol        = "tcp"
    security_groups = [aws_security_group.alb.id]
  }

  ingress {
    description     = "App port from ALB"
    from_port       = 8080
    to_port         = 8080
    protocol        = "tcp"
    security_groups = [aws_security_group.alb.id]
  }

  egress {
    description = "HTTPS to VPC endpoints"
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = [var.vpc_cidr]
  }

  tags = {
    Name        = "${var.environment}-application-sg"
    Environment = var.environment
  }
}

# Database Security Group
resource "aws_security_group" "database" {
  name        = "${var.environment}-database-sg"
  description = "Security group for databases"
  vpc_id      = aws_vpc.main.id

  ingress {
    description     = "MySQL from application"
    from_port       = 3306
    to_port         = 3306
    protocol        = "tcp"
    security_groups = [aws_security_group.application.id]
  }

  ingress {
    description     = "PostgreSQL from application"
    from_port       = 5432
    to_port         = 5432
    protocol        = "tcp"
    security_groups = [aws_security_group.application.id]
  }

  egress {
    description = "KMS for encryption"
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = [var.vpc_cidr]
  }

  tags = {
    Name        = "${var.environment}-database-sg"
    Environment = var.environment
  }
}

# Bastion/Session Manager Security Group
resource "aws_security_group" "bastion" {
  name        = "${var.environment}-bastion-sg"
  description = "Security group for bastion host"
  vpc_id      = aws_vpc.main.id

  ingress {
    description = "SSH from corporate network"
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = var.corporate_cidrs
  }

  ingress {
    description = "HTTPS for Session Manager"
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = var.corporate_cidrs
  }

  egress {
    description = "HTTPS to VPC endpoints"
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = [var.vpc_cidr]
  }

  tags = {
    Name        = "${var.environment}-bastion-sg"
    Environment = var.environment
  }
}

# =============================================================================
# KMS Key
# =============================================================================

resource "aws_kms_key" "main" {
  description             = "${var.environment} zero-trust KMS key"
  deletion_window_in_days = 30
  enable_key_rotation     = true

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid    = "Enable IAM User Permissions"
        Effect = "Allow"
        Principal = {
          AWS = "arn:aws:iam::${data.aws_caller_identity.current.account_id}:root"
        }
        Action   = "kms:*"
        Resource = "*"
      },
      {
        Sid    = "Restrict to VPC Endpoint"
        Effect = "Allow"
        Principal = {
          AWS = "*"
        }
        Action = [
          "kms:Encrypt",
          "kms:Decrypt",
          "kms:GenerateDataKey"
        ]
        Resource = "*"
        Condition = {
          StringEquals = {
            "aws:SourceVpce" = aws_vpc_endpoint.kms.id
          }
        }
      }
    ]
  })

  tags = {
    Name        = "${var.environment}-main-key"
    Environment = var.environment
  }
}

# =============================================================================
# S3 Bucket with VPC Policy
# =============================================================================

resource "aws_s3_bucket" "application" {
  bucket = "${var.environment}-app-data-${data.aws_caller_identity.current.account_id}"

  tags = {
    Name        = "${var.environment}-app-data"
    Environment = var.environment
  }
}

resource "aws_s3_bucket_policy" "application" {
  bucket = aws_s3_bucket.application.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid    = "DenyNonHTTPS"
        Effect = "Deny"
        Principal = "*"
        Action = "s3:*"
        Resource = [
          aws_s3_bucket.application.arn,
          "${aws_s3_bucket.application.arn}/*"
        ]
        Condition = {
          Bool = {
            "aws:SecureTransport" = "false"
          }
        }
      },
      {
        Sid    = "RestrictToVPC"
        Effect = "Deny"
        Principal = "*"
        Action = "s3:*"
        Resource = [
          aws_s3_bucket.application.arn,
          "${aws_s3_bucket.application.arn}/*"
        ]
        Condition = {
          StringNotEquals = {
            "aws:SourceVpc" = aws_vpc.main.id
          }
        }
      }
    ]
  })
}

# =============================================================================
# Security Hub, GuardDuty, Config
# =============================================================================

resource "aws_securityhub_account" "main" {
  enable_default_standards = true
}

resource "aws_securityhub_standards_subscription" "cis" {
  standards_arn = "arn:aws:securityhub:${data.aws_region.current.name}::standards/cis-aws-foundations-benchmark/v/1.4.0"
}

resource "aws_securityhub_standards_subscription" "fsbp" {
  standards_arn = "arn:aws:securityhub:${data.aws_region.current.name}::standards/aws-foundational-security-best-practices/v/1.0.0"
}

resource "aws_guardduty_detector" "main" {
  enable = true

  features {
    name = "S3_DATA_EVENTS"
    status = "ENABLED"
  }

  tags = {
    Name        = "${var.environment}-guardduty"
    Environment = var.environment
  }
}

resource "aws_config_configuration_recorder" "main" {
  name     = "${var.environment}-config-recorder"
  role_arn = aws_iam_role.config.arn

  recording_group {
    all_supported                 = true
    include_global_resource_types = true
  }
}

resource "aws_config_delivery_channel" "main" {
  name           = "${var.environment}-config-delivery"
  s3_bucket_name = aws_s3_bucket.config.name
  snapshot_delivery_properties {
    delivery_frequency = "TWENTY_FOUR_HOURS"
  }
}

# =============================================================================
# Variables
# =============================================================================

variable "aws_region" {
  description = "AWS region"
  type        = string
  default     = "us-east-1"
}

variable "environment" {
  description = "Environment name"
  type        = string
  default     = "production"
}

variable "vpc_cidr" {
  description = "VPC CIDR block"
  type        = string
  default     = "10.0.0.0/16"
}

variable "corporate_cidrs" {
  description = "List of corporate IP ranges for bastion access"
  type        = list(string)
  default     = []
}

# =============================================================================
# Outputs
# =============================================================================

output "vpc_id" {
  description = "VPC ID"
  value       = aws_vpc.main.id
}

output "vpc_endpoint_ids" {
  description = "VPC endpoint IDs"
  value = {
    s3           = aws_vpc_endpoint.s3.id
    dynamodb     = aws_vpc_endpoint.dynamodb.id
    logs         = aws_vpc_endpoint.logs.id
    kms          = aws_vpc_endpoint.kms.id
    secretsmanager = aws_vpc_endpoint.secretsmanager.id
    ssm          = aws_vpc_endpoint.ssm.id
    ssmmessages  = aws_vpc_endpoint.ssmmessages.id
    ec2messages  = aws_vpc_endpoint.ec2messages.id
    sts          = aws_vpc_endpoint.sts.id
  }
}

output "security_group_ids" {
  description = "Security group IDs"
  value = {
    vpc_endpoints = aws_security_group.vpc_endpoints.id
    application   = aws_security_group.application.id
    database      = aws_security_group.database.id
    bastion       = aws_security_group.bastion.id
  }
}

output "kms_key_arn" {
  description = "KMS key ARN"
  value       = aws_kms_key.main.arn
}
```

---

## 💰 Cost Breakdown

**Monthly cost estimate:**

| Component | Unit Cost | Quantity | Monthly Cost |
|-----------|-----------|----------|--------------|
| **VPC** | Free | 1 VPC | $0 |
| **VPC Gateway Endpoints** | Free | 2 (S3, DynamoDB) | $0 |
| **VPC Interface Endpoints** | $0.01/hour + $0.01/GB | 8 endpoints | ~$58 + data |
| **VPC Flow Logs** | $0.50/GB ingestion + storage | ~10 GB | ~$5 |
| **CloudTrail** | Free (management), $2/100K (data) | Management only | ~$0 |
| **Security Hub** | $0.0010/resource-hour | ~50 resources | ~$36 |
| **GuardDuty** | $0.004 EC2/1000 events, $0.20 S3/1M events | ~10 EC2, 100 GB S3 | ~$5 |
| **Config Rules** | $0.0010/rule-hour + $0.003/recording | ~20 rules | ~$15 |
| **CloudWatch Logs** | $0.50/GB | ~5 GB | ~$2.50 |
| **Total** | | | **~$121.50/month** |

### Cost Optimization Tips

| Strategy | Savings | Trade-off |
|----------|---------|-----------|
| Reduce interface endpoints | ~$7/endpoint/month | Less private service access |
| Reduce Flow Logs retention (90→30 days) | ~$3/month | Less historical data |
| Disable GuardDuty S3 protection | ~$2/month | Less threat detection |
| Reduce Config rules | ~$0.75/rule/month | Less compliance checking |

---

## 🛠️ Troubleshooting Guide

### VPC Endpoint Connectivity

| Issue | Solution |
|-------|----------|
| "Connection timed out" to AWS service | Verify endpoint is in same AZ as instance, check security group allows 443 |
| "DNS resolution failed" | Enable private_dns_enabled on endpoint, verify VPC DNS support enabled |
| "Access denied" despite endpoint | Check endpoint policy allows the action, verify IAM permissions |

### SSM Session Manager

| Issue | Solution |
|-------|----------|
| "Session failed to start" | Verify SSM Agent running, check IAM instance profile has AmazonSSMManagedInstanceCore |
| "Target not found" | Instance must have SSM endpoints accessible, check security groups |
| "Unauthorized" | IAM user/role needs ssm:StartSession permission |

### Security Group Issues

| Issue | Solution |
|-------|----------|
| Traffic blocked between instances | Verify security group references correct SG ID (not IP) |
| Return traffic blocked | Security groups are stateful - return traffic automatically allowed |
| Can't connect to RDS | Verify DB port (3306/5432) allowed from application SG |

### CloudWatch Logs Insights Queries

```sql
-- Find rejected traffic (potential security issues)
fields @timestamp, srcAddr, dstAddr, dstPort, action
| filter action == "REJECT"
| stats count() by srcAddr, dstAddr, dstPort
| sort count() desc
| limit 20

-- Find SSH access attempts
fields @timestamp, srcAddr, dstAddr, action
| filter dstPort == 22
| stats count() by srcAddr, action
| sort count() desc

-- Find traffic to internet (should be none in zero-trust)
fields @timestamp, srcAddr, dstAddr, dstPort
| filter dstAddr not like "10.*"
| filter dstAddr not like "172.16.*"
| filter dstAddr not like "192.168.*"
| sort @timestamp desc
| limit 50
```

---

## 🎓 Learning Resources

- [AWS Zero Trust Whitepaper](https://docs.aws.amazon.com/pdfs/whitepapers/latest/aws-zero-trust-architecture/aws-zero-trust-architecture.pdf)
- [VPC Endpoints Documentation](https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints.html)
- [SSM Session Manager Guide](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html)
- [Security Hub User Guide](https://docs.aws.amazon.com/securityhub/latest/userguide/)
- [AWS Well-Architected - Security Pillar](https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/)

---

*Prompt Version: 1.0 | Last Updated: March 2026 | Author: AWS Prompt Guide*
