# Multi-AZ VPC Architecture Generator

## 📋 The Prompt

```
Create a production-ready, multi-AZ VPC architecture on AWS with the following specifications:

## Network Requirements

Design a VPC with these specifications:
- **VPC CIDR**: [CIDR block, e.g., 10.0.0.0/16]
- **Region**: [AWS region, e.g., us-east-1]
- **Availability Zones**: Use 3 AZs for high availability (e.g., us-east-1a, us-east-1b, us-east-1c)
- **Environment**: [development | staging | production]

## Subnet Design

Create the following subnet tiers across all 3 AZs:

### 1. Public Subnets (for load balancers, NAT Gateways, bastion hosts)
- CIDR: /24 subnets from the VPC range
- Route table: Direct internet access via Internet Gateway
- Use cases: ALB, NAT Gateway, bastion host, VPN gateway

### 2. Private Application Subnets (for application servers, containers, Lambda VPC)
- CIDR: /24 subnets from the VPC range
- Route table: Route to NAT Gateway in public subnet
- Use cases: EC2 instances, ECS tasks, EKS nodes, Lambda VPC attachment

### 3. Private Database Subnets (for RDS, DynamoDB VPC endpoints, ElastiCache)
- CIDR: /24 subnets from the VPC range
- Route table: No internet route (isolated)
- Use cases: RDS instances, ElastiCache clusters, document DB

## Gateway & Routing Configuration

Configure the following:
1. **Internet Gateway**: Attach to VPC for public subnet internet access
2. **NAT Gateway**: Deploy 1 NAT Gateway per AZ in public subnets (for HA)
3. **Route Tables**:
   - 1 public route table (shared across public subnets)
   - 3 private application route tables (one per AZ, routing to respective NAT)
   - 1 private database route table (shared across DB subnets, no internet route)
4. **VPC Endpoints**: Configure interface/gateway endpoints for:
   - S3 (Gateway endpoint)
   - DynamoDB (Gateway endpoint)
   - CloudWatch Logs (Interface endpoint)
   - CloudWatch Metrics (Interface endpoint)
   - Secrets Manager (Interface endpoint)
   - KMS (Interface endpoint)
   - EC2 (Interface endpoint, optional)
   - SNS/SQS (Interface endpoint, optional)

## Security Configuration

1. **VPC Flow Logs**: Enable flow logs to CloudWatch Logs with retention of 90 days
2. **Network ACLs**: Configure default deny with explicit allow rules for:
   - Public subnets: Allow inbound 80/443 from anywhere, allow all outbound
   - Private app subnets: Allow all inbound from VPC CIDR, allow outbound to NAT
   - Private DB subnets: Allow inbound only from app subnets on DB ports (3306, 5432, etc.)
3. **Security Groups**: Provide example security groups for:
   - ALB security group (allow 443 from anywhere)
   - Application security group (allow 80/443/8080 from ALB SG only)
   - Database security group (allow 3306/5432 from app SG only)
   - Bastion host security group (allow 22 from corporate IP only)

## High Availability & Resilience

1. **NAT Gateway HA**: Deploy NAT Gateway in each AZ (not shared)
2. **Route Table Design**: Each AZ's private subnet routes to its local NAT Gateway
3. **VPC Endpoint Redundancy**: Deploy interface endpoints across multiple AZs
4. **DNS Configuration**: Enable DNS hostnames and DNS support on VPC

## Tagging Strategy

Apply consistent tags to all resources:
- Name: {environment}-{tier}-{az} (e.g., prod-public-us-east-1a)
- Environment: {development | staging | production}
- Project: {project-name}
- Owner: {team-name}
- CostCenter: {cost-center-code}

## Deliverables

Provide the following in your response:

### 1. Architecture Diagram (Text-Based)
Create an ASCII diagram showing:
- VPC boundary with CIDR block
- All 3 AZs with their subnets
- Public, private app, and private DB tiers
- Internet Gateway, NAT Gateways, and routing
- VPC endpoints and their locations
- Security group boundaries

### 2. CIDR Calculation Table
Provide a table showing:
- VPC CIDR range
- All subnet CIDRs for each tier in each AZ
- Reserved IP ranges (AWS reserves 5 IPs per subnet)
- Available IP count per subnet
- Growth room for each tier

### 3. Terraform Code
Provide complete, modular Terraform configuration:
- `vpc.tf` - VPC, IGW, NAT Gateways, route tables
- `subnets.tf` - All subnets with tags
- `endpoints.tf` - VPC endpoints for AWS services
- `security-groups.tf` - Example security groups
- `nacl.tf` - Network ACL rules (optional, if using custom NACLs)
- `flow-logs.tf` - VPC Flow Logs configuration
- `variables.tf` - Input variables with descriptions and defaults
- `outputs.tf` - Exported values (VPC ID, subnet IDs, NAT Gateway IPs, etc.)
- `data-sources.tf` - Availability zone data source

Use the official `terraform-aws-modules/vpc/aws` module where appropriate.

### 4. Deployment Instructions
- Prerequisites (Terraform version, AWS credentials, required permissions)
- Step-by-step deployment commands
- How to validate the deployment
- How to test connectivity (bastion host, VPC endpoints)
- Estimated deployment time

### 5. Validation & Testing Guide
Provide commands and steps to:
- Verify subnet routing (test internet access from private subnets)
- Test VPC endpoint connectivity (access S3 without internet)
- Verify security group rules (test allowed/blocked traffic)
- Check VPC Flow Logs in CloudWatch
- Validate NAT Gateway redundancy (simulate AZ failure)

### 6. Cost Breakdown
- NAT Gateway costs (per hour + data processing)
- VPC Interface Endpoint costs (per hour + data processing)
- VPC Flow Logs costs (ingestion + storage)
- Data transfer costs between AZs
- Total monthly estimate for production usage

### 7. Troubleshooting Guide
- Common subnet routing issues
- NAT Gateway connectivity problems
- VPC endpoint DNS resolution failures
- Security group misconfigurations
- Network ACL blocking legitimate traffic
- CloudWatch Logs Insights queries for VPC Flow Logs analysis

### 8. Operational Runbook
- How to add new subnets (e.g., for new tiers)
- How to modify CIDR ranges (VPC CIDR expansion)
- How to add/remove AZs
- How to rotate NAT Gateways
- Monitoring and alerting recommendations

## Best Practices to Follow

1. **AWS Well-Architected Framework**:
   - Reliability: Multi-AZ design, no single point of failure
   - Security: Defense in depth with NACLs + Security Groups + VPC endpoints
   - Performance: VPC endpoints reduce latency to AWS services
   - Cost Optimization: Right-size NAT Gateway usage, consider NAT instances for dev
   - Operational Excellence: IaC, tagging, flow logs for troubleshooting

2. **Security**:
   - Principle of least privilege for network access
   - Private subnets have no direct internet access
   - Database tier is completely isolated
   - VPC Flow Logs enabled for security auditing
   - VPC endpoints reduce attack surface

3. **Naming Conventions**:
   - Consistent, descriptive names for all resources
   - Include environment and AZ in subnet names
   - Tag all resources for cost allocation

## Output Format

Structure your response with clear headings. Use code blocks with language specifiers (hcl, bash, json). Include comments in Terraform code explaining design decisions. Provide copy-paste ready configurations.
```

---

## 📖 Context & Documentation

### Prerequisites

Before using this prompt, ensure you have:

| Requirement | Details |
|-------------|---------|
| **AWS Account** | Active AWS account with permissions to create VPC resources |
| **AWS CLI** | Version 2.x installed and configured (`aws configure`) |
| **Terraform** | Version 1.5+ installed |
| **IAM Permissions** | `ec2:*`, `logs:*`, `iam:CreateServiceLinkedRole` (for NAT Gateway) |
| **Budget** | Estimated $50-150/month for production VPC (varies by NAT Gateway count) |

### Use Case

**Who is this for?**
- **Beginners**: Learning VPC fundamentals and AWS networking
- **Intermediate Developers**: Need a production-ready VPC template for applications
- **DevOps Engineers**: Setting up multi-environment infrastructure (dev/staging/prod)
- **Security Teams**: Implementing network segmentation and compliance requirements

**What problem does this solve?**
- Eliminates VPC design complexity (typically 4-8 hours of manual work)
- Ensures high availability across multiple AZs
- Provides secure network segmentation (public/private/database tiers)
- Reduces data transfer costs with VPC endpoints
- Creates repeatable, version-controlled network infrastructure

### Expected Outcome

After using this prompt, developers will have:

✅ A fully functional, multi-AZ VPC deployed to AWS
✅ Complete Terraform code for infrastructure as code
✅ Public, private application, and private database subnet tiers
✅ NAT Gateways for private subnet internet access
✅ VPC endpoints for secure AWS service access
✅ Security groups and NACLs configured
✅ VPC Flow Logs enabled for auditing
✅ Cost-optimized architecture with estimates provided

### Troubleshooting Tips

| Issue | Solution |
|-------|----------|
| **NAT Gateway deployment fails** | Ensure IAM has `ec2:CreateNatGateway` and `iam:CreateServiceLinkedRole` permissions |
| **Private subnet has no internet access** | Verify route table points to NAT Gateway (not IGW), check NAT Gateway is in public subnet |
| **VPC endpoint DNS not resolving** | Enable private DNS on interface endpoints, verify DNS hostnames enabled on VPC |
| **Security group blocking traffic** | Check security group rules reference correct source/destination SG IDs |
| **NACL blocking traffic** | NACLs are stateless - ensure both inbound and outbound rules allow return traffic |
| **VPC Flow Logs not appearing** | Verify CloudWatch Logs permissions, check IAM role for Flow Logs has correct trust policy |
| **Subnet CIDR overlap error** | Ensure subnet CIDRs don't overlap and fit within VPC CIDR range |
| **AZ not available error** | Use `aws az describe-availability-zones` to verify AZ names in your region |

---

## 🏗️ AWS Services & Best Practices

### AWS Services Utilized

| Service | Purpose |
|---------|---------|
| **Amazon VPC** | Core networking service for isolated cloud resources |
| **Internet Gateway** | Enables internet access for public subnets |
| **NAT Gateway** | Provides outbound internet access for private subnets |
| **Route Tables** | Controls traffic routing within and outside VPC |
| **VPC Endpoints** | Private connectivity to AWS services without internet |
| **Network ACLs** | Stateless firewall at subnet level |
| **Security Groups** | Stateful firewall at instance/ENI level |
| **VPC Flow Logs** | Captures IP traffic metadata for security analysis |
| **Amazon CloudWatch Logs** | Stores VPC Flow Logs and operational data |
| **AWS PrivateLink** | Powers interface VPC endpoints |

### AWS Well-Architected Framework Alignment

| Pillar | Implementation |
|--------|----------------|
| **Operational Excellence** | Infrastructure as Code (Terraform), consistent tagging, flow logs for debugging |
| **Security** | Network segmentation, NACLs + Security Groups, VPC endpoints, flow logs |
| **Reliability** | Multi-AZ design, NAT Gateway per AZ, no single point of failure |
| **Performance Efficiency** | VPC endpoints reduce latency, subnet sizing for growth |
| **Cost Optimization** | Right-sized NAT Gateways, VPC endpoints reduce data transfer costs |

### Security Best Practices

1. **Defense in Depth**: Multiple layers (NACLs, Security Groups, VPC endpoints)
2. **Network Segmentation**: Public, private app, and private DB tiers
3. **Least Privilege Access**: Only required ports and protocols allowed
4. **VPC Flow Logs**: Enable for security auditing and incident response
5. **VPC Endpoints**: Reduce attack surface by keeping traffic within AWS network
6. **No Direct Internet Access**: Private subnets cannot be reached from internet
7. **Bastion Host Pattern**: Use bastion in public subnet for private instance access
8. **Encryption in Transit**: TLS for all traffic, even within VPC

### VPC Design Patterns

| Pattern | Use Case | Description |
|---------|----------|-------------|
| **3-Tier Architecture** | Traditional web apps | Public (ALB) → Private App (EC2/ECS) → Private DB (RDS) |
| **Multi-AZ HA** | Production workloads | Resources spread across 3 AZs for fault tolerance |
| **VPC Endpoints** | Security-sensitive workloads | AWS service access without internet exposure |
| **Transit Gateway** | Multi-VPC environments | Central hub for VPC-to-VPC connectivity |
| **Private Subnet Only** | No internet required | All resources private, VPC endpoints for AWS services |

---

## 📝 Example: Complete VPC Architecture

Here's a complete example generated from this prompt:

### Scenario
Production VPC for a 3-tier web application:
- VPC CIDR: 10.0.0.0/16
- Region: us-east-1
- 3 Availability Zones: us-east-1a, us-east-1b, us-east-1c
- Environment: production

### CIDR Calculation Table

| Tier | AZ | Subnet CIDR | Available IPs | Use Case |
|------|-----|-------------|---------------|----------|
| **Public** | us-east-1a | 10.0.1.0/24 | 251 | NAT Gateway, ALB, Bastion |
| **Public** | us-east-1b | 10.0.2.0/24 | 251 | NAT Gateway, ALB |
| **Public** | us-east-1c | 10.0.3.0/24 | 251 | NAT Gateway, ALB |
| **Private App** | us-east-1a | 10.0.11.0/24 | 251 | ECS tasks, EC2 instances |
| **Private App** | us-east-1b | 10.0.12.0/24 | 251 | ECS tasks, EC2 instances |
| **Private App** | us-east-1c | 10.0.13.0/24 | 251 | ECS tasks, EC2 instances |
| **Private DB** | us-east-1a | 10.0.21.0/24 | 251 | RDS primary |
| **Private DB** | us-east-1b | 10.0.22.0/24 | 251 | RDS standby |
| **Private DB** | us-east-1c | 10.0.23.0/24 | 251 | RDS read replica |

*Note: AWS reserves 5 IP addresses per subnet (first 4 and last 1)*

### Architecture Diagram (ASCII)

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                              VPC: 10.0.0.0/16                                   │
│                                                                                 │
│  ┌──────────────────────────────────────────────────────────────────────────┐  │
│  │                         us-east-1a                                        │  │
│  │                                                                           │  │
│  │  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐           │  │
│  │  │   Public        │  │   Private App   │  │   Private DB    │           │  │
│  │  │   10.0.1.0/24   │  │   10.0.11.0/24  │  │   10.0.21.0/24  │           │  │
│  │  │                 │  │                 │  │                 │           │  │
│  │  │  ┌───────────┐  │  │  ┌───────────┐  │  │  ┌───────────┐  │           │  │
│  │  │  │    NAT    │  │  │  │    ECS    │  │  │  │    RDS    │  │           │  │
│  │  │  │  Gateway  │  │  │  │   Tasks   │  │  │  │  Primary  │  │           │  │
│  │  │  └───────────┘  │  │  └───────────┘  │  │  └───────────┘  │           │  │
│  │  │                 │  │                 │  │                 │           │  │
│  │  │  ┌───────────┐  │  │  ┌───────────┐  │  │  ┌───────────┐  │           │  │
│  │  │  │    ALB    │  │  │  │    EC2    │  │  │  │ ElastiCache│ │           │  │
│  │  │  └───────────┘  │  │  └───────────┘  │  │  └───────────┘  │           │  │
│  │  │                 │  │                 │  │                 │           │  │
│  │  └─────────────────┘  └─────────────────┘  └─────────────────┘           │  │
│  │         │                    │                    │                       │  │
│  └─────────┼────────────────────┼────────────────────┼───────────────────────┘  │
│            │                    │                    │                          │
│  ┌─────────┼────────────────────┼────────────────────┼───────────────────────┐  │
│  │         │                    │                    │                       │  │
│  │  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐           │  │
│  │  │   Public        │  │   Private App   │  │   Private DB    │           │  │
│  │  │   10.0.2.0/24   │  │   10.0.12.0/24  │  │   10.0.22.0/24  │           │  │
│  │  │                 │  │                 │  │                 │           │  │
│  │  │  ┌───────────┐  │  │  ┌───────────┐  │  │  ┌───────────┐  │           │  │
│  │  │  │    NAT    │  │  │  │    ECS    │  │  │  │    RDS    │  │           │  │
│  │  │  │  Gateway  │  │  │  │   Tasks   │  │  │  │  Standby  │  │           │  │
│  │  │  └───────────┘  │  │  └───────────┘  │  │  └───────────┘  │           │  │
│  │  │                 │  │                 │  │                 │           │  │
│  │  └─────────────────┘  └─────────────────┘  └─────────────────┘           │  │
│  │                                                                           │  │
│  │                         us-east-1b                                        │  │
│  └───────────────────────────────────────────────────────────────────────────┘  │
│                                                                                 │
│  ┌───────────────────────────────────────────────────────────────────────────┐  │
│  │                         us-east-1c                                        │  │
│  │                                                                           │  │
│  │  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐           │  │
│  │  │   Public        │  │   Private App   │  │   Private DB    │           │  │
│  │  │   10.0.3.0/24   │  │   10.0.13.0/24  │  │   10.0.23.0/24  │           │  │
│  │  │                 │  │                 │  │                 │           │  │
│  │  │  ┌───────────┐  │  │  ┌───────────┐  │  │  ┌───────────┐  │           │  │
│  │  │  │    NAT    │  │  │  │    ECS    │  │  │  │    RDS    │  │           │  │
│  │  │  │  Gateway  │  │  │  │   Tasks   │  │  │  │  Read Rep │  │           │  │
│  │  │  └───────────┘  │  │  └───────────┘  │  │  └───────────┘  │           │  │
│  │  │                 │  │                 │  │                 │           │  │
│  │  └─────────────────┘  └─────────────────┘  └─────────────────┘           │  │
│  │                                                                           │  │
│  └───────────────────────────────────────────────────────────────────────────┘  │
│                                                                                 │
│                                    │                                            │
│                            ┌───────────────┐                                    │
│                            │Internet Gateway│                                   │
│                            └───────────────┘                                    │
│                                    │                                            │
│                                    ▼                                            │
│                              ┌──────────┐                                       │
│                              │ Internet │                                       │
│                              └──────────┘                                       │
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                        VPC Endpoints                                     │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │   │
│  │  │    S3    │ │ DynamoDB │ │CloudWatch│ │ Secrets  │ │    KMS   │      │   │
│  │  │ (Gateway)│ │ (Gateway)│ │(Interface)│ │(Interface)│ │(Interface)│     │   │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────┘      │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### Terraform Code

```hcl
# =============================================================================
# VPC Module - Using terraform-aws-modules/vpc/aws
# =============================================================================

module "vpc" {
  source  = "terraform-aws-modules/vpc/aws"
  version = "5.5.0"

  name = "${var.environment}-vpc"
  cidr = var.vpc_cidr

  # Availability Zones
  azs = var.availability_zones

  # Public Subnets
  public_subnets = [
    cidrsubnet(var.vpc_cidr, 8, 1),  # 10.0.1.0/24
    cidrsubnet(var.vpc_cidr, 8, 2),  # 10.0.2.0/24
    cidrsubnet(var.vpc_cidr, 8, 3),  # 10.0.3.0/24
  ]

  # Private Application Subnets
  private_subnets = [
    cidrsubnet(var.vpc_cidr, 8, 11), # 10.0.11.0/24
    cidrsubnet(var.vpc_cidr, 8, 12), # 10.0.12.0/24
    cidrsubnet(var.vpc_cidr, 8, 13), # 10.0.13.0/24
  ]

  # Private Database Subnets
  database_subnets = [
    cidrsubnet(var.vpc_cidr, 8, 21), # 10.0.21.0/24
    cidrsubnet(var.vpc_cidr, 8, 22), # 10.0.22.0/24
    cidrsubnet(var.vpc_cidr, 8, 23), # 10.0.23.0/24
  ]

  # NAT Gateway Configuration (1 per AZ for HA)
  enable_nat_gateway     = true
  single_nat_gateway     = false
  one_nat_gateway_per_az = true

  # VPC Endpoints
  enable_dns_hostnames = true
  enable_dns_support   = true

  # VPC Flow Logs
  enable_flow_log           = true
  flow_log_traffic_type     = "ALL"
  flow_log_destination_type = "cloud-watch-logs"
  flow_log_destination_arn  = aws_cloudwatch_log_group.vpc_flow_logs.arn
  flow_log_retention_in_days = 90

  # VPC Endpoints for AWS Services
  create_vpc_endpoints = true
  vpc_endpoint_type    = "Interface"
  
  endpoints = {
    s3 = {
      service      = "s3"
      service_type = "Gateway"
      route_table_ids = flatten([
        module.vpc.private_route_table_ids,
        module.vpc.database_route_table_ids,
      ])
      tags = { Name = "${var.environment}-s3-endpoint" }
    }
    dynamodb = {
      service      = "dynamodb"
      service_type = "Gateway"
      route_table_ids = flatten([
        module.vpc.private_route_table_ids,
        module.vpc.database_route_table_ids,
      ])
      tags = { Name = "${var.environment}-dynamodb-endpoint" }
    }
    cloudwatch_logs = {
      service             = "logs"
      private_dns_enabled = true
      subnet_ids          = module.vpc.private_subnets
      security_group_ids  = [aws_security_group.vpc_endpoint_sg.id]
      tags = { Name = "${var.environment}-cloudwatch-logs-endpoint" }
    }
    cloudwatch_metrics = {
      service             = "monitoring"
      private_dns_enabled = true
      subnet_ids          = module.vpc.private_subnets
      security_group_ids  = [aws_security_group.vpc_endpoint_sg.id]
      tags = { Name = "${var.environment}-cloudwatch-metrics-endpoint" }
    }
    secrets_manager = {
      service             = "secretsmanager"
      private_dns_enabled = true
      subnet_ids          = module.vpc.private_subnets
      security_group_ids  = [aws_security_group.vpc_endpoint_sg.id]
      tags = { Name = "${var.environment}-secrets-endpoint" }
    }
    kms = {
      service             = "kms"
      private_dns_enabled = true
      subnet_ids          = module.vpc.private_subnets
      security_group_ids  = [aws_security_group.vpc_endpoint_sg.id]
      tags = { Name = "${var.environment}-kms-endpoint" }
    }
  }

  # Tags
  tags = merge(var.common_tags, {
    Name        = "${var.environment}-vpc"
    Environment = var.environment
  })
}

# =============================================================================
# CloudWatch Log Group for VPC Flow Logs
# =============================================================================

resource "aws_cloudwatch_log_group" "vpc_flow_logs" {
  name              = "/aws/vpc/flow-logs/${var.environment}"
  retention_in_days = 90

  tags = merge(var.common_tags, {
    Name = "${var.environment}-vpc-flow-logs"
  })
}

# =============================================================================
# Security Group for VPC Endpoints
# =============================================================================

resource "aws_security_group" "vpc_endpoint_sg" {
  name        = "${var.environment}-vpc-endpoint-sg"
  description = "Security group for VPC interface endpoints"
  vpc_id      = module.vpc.vpc_id

  # Allow inbound HTTPS from within VPC
  ingress {
    description = "HTTPS from VPC"
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = [var.vpc_cidr]
  }

  # Allow all outbound
  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = merge(var.common_tags, {
    Name = "${var.environment}-vpc-endpoint-sg"
  })
}

# =============================================================================
# Example Security Groups for 3-Tier Architecture
# =============================================================================

# ALB Security Group
resource "aws_security_group" "alb" {
  name        = "${var.environment}-alb-sg"
  description = "Security group for Application Load Balancer"
  vpc_id      = module.vpc.vpc_id

  ingress {
    description = "HTTPS from anywhere"
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    description = "HTTP from anywhere (redirect to HTTPS)"
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = merge(var.common_tags, {
    Name = "${var.environment}-alb-sg"
  })
}

# Application Security Group
resource "aws_security_group" "application" {
  name        = "${var.environment}-app-sg"
  description = "Security group for application servers"
  vpc_id      = module.vpc.vpc_id

  ingress {
    description     = "HTTP from ALB"
    from_port       = 80
    to_port         = 80
    protocol        = "tcp"
    security_groups = [aws_security_group.alb.id]
  }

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
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = merge(var.common_tags, {
    Name = "${var.environment}-app-sg"
  })
}

# Database Security Group
resource "aws_security_group" "database" {
  name        = "${var.environment}-db-sg"
  description = "Security group for database servers"
  vpc_id      = module.vpc.vpc_id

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
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = merge(var.common_tags, {
    Name = "${var.environment}-db-sg"
  })
}

# Bastion Host Security Group
resource "aws_security_group" "bastion" {
  name        = "${var.environment}-bastion-sg"
  description = "Security group for bastion host"
  vpc_id      = module.vpc.vpc_id

  ingress {
    description = "SSH from corporate network"
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = var.corporate_cidrs # e.g., ["203.0.113.0/24"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = merge(var.common_tags, {
    Name = "${var.environment}-bastion-sg"
  })
}

# =============================================================================
# Variables
# =============================================================================

variable "vpc_cidr" {
  description = "CIDR block for the VPC"
  type        = string
  default     = "10.0.0.0/16"

  validation {
    condition     = can(cidrhost(var.vpc_cidr, 0))
    error_message = "Must be a valid CIDR block."
  }
}

variable "environment" {
  description = "Environment name (development, staging, production)"
  type        = string

  validation {
    condition     = contains(["development", "staging", "production"], var.environment)
    error_message = "Environment must be development, staging, or production."
  }
}

variable "availability_zones" {
  description = "List of availability zones to use"
  type        = list(string)
  default     = ["us-east-1a", "us-east-1b", "us-east-1c"]
}

variable "corporate_cidrs" {
  description = "List of corporate IP ranges for bastion access"
  type        = list(string)
  default     = []
}

variable "common_tags" {
  description = "Common tags to apply to all resources"
  type        = map(string)
  default     = {}
}

# =============================================================================
# Outputs
# =============================================================================

output "vpc_id" {
  description = "The ID of the VPC"
  value       = module.vpc.vpc_id
}

output "vpc_cidr" {
  description = "The CIDR block of the VPC"
  value       = module.vpc.vpc_cidr_block
}

output "public_subnet_ids" {
  description = "List of public subnet IDs"
  value       = module.vpc.public_subnets
}

output "private_subnet_ids" {
  description = "List of private application subnet IDs"
  value       = module.vpc.private_subnets
}

output "database_subnet_ids" {
  description = "List of private database subnet IDs"
  value       = module.vpc.database_subnets
}

output "nat_gateway_ids" {
  description = "List of NAT Gateway IDs"
  value       = module.vpc.natgateways
}

output "vpc_endpoint_ids" {
  description = "Map of VPC endpoint IDs"
  value       = module.vpc.vpc_endpoint_ids
}

output "alb_security_group_id" {
  description = "Security group ID for ALB"
  value       = aws_security_group.alb.id
}

output "application_security_group_id" {
  description = "Security group ID for application servers"
  value       = aws_security_group.application.id
}

output "database_security_group_id" {
  description = "Security group ID for database servers"
  value       = aws_security_group.database.id
}
```

---

## 💰 Cost Breakdown

**Monthly cost estimate for production VPC (3 AZs):**

| Component | Unit Cost | Quantity | Monthly Cost |
|-----------|-----------|----------|--------------|
| **NAT Gateway** | $0.045/hour + $0.045/GB | 3 gateways | ~$97 + data transfer |
| **VPC Interface Endpoints** | $0.01/hour + $0.01/GB | 5 endpoints | ~$36 + data transfer |
| **VPC Gateway Endpoints** | Free | 2 (S3, DynamoDB) | $0 |
| **VPC Flow Logs** | $0.50/GB ingestion + storage | ~5 GB/day | ~$75 |
| **Data Transfer (inter-AZ)** | $0.01/GB each way | Varies | ~$10-50 |
| **Total (excluding data transfer)** | | | **~$208-250/month** |

### Cost Optimization Tips

| Strategy | Savings | Trade-off |
|----------|---------|-----------|
| **Single NAT Gateway** | ~$65/month | Reduced HA (single point of failure) |
| **NAT Instance instead of Gateway** | ~$50/month | Management overhead, lower throughput |
| **Reduce VPC Interface Endpoints** | ~$7/month per endpoint | Traffic goes through NAT (data transfer costs) |
| **Reduce Flow Logs Retention** | ~$25/month (90→30 days) | Less historical data for auditing |
| **Use VPC Endpoints in 2 AZs** | ~$3.50/month | Slightly reduced redundancy |

---

## 🔍 Validation & Testing Guide

### 1. Verify Subnet Routing

```bash
# Get route table for private subnet
aws ec2 describe-route-tables \
  --filters "Name=association.subnet-id,Values=<private-subnet-id>" \
  --query "RouteTables[0].Routes[]"

# Expected: Default route (0.0.0.0/0) points to NAT Gateway
```

### 2. Test Internet Access from Private Subnet

```bash
# Launch test EC2 in private subnet (no public IP)
aws ec2 run-instances \
  --image-id ami-0c55b159cbfafe1f0 \
  --instance-type t3.micro \
  --subnet-id <private-subnet-id> \
  --security-group-ids <app-sg-id> \
  --iam-instance-profile Name=<instance-profile-with-ssm>

# Connect via SSM (no bastion needed)
aws ssm start-session --target <instance-id>

# Test internet connectivity
curl -s https://checkip.amazonaws.com

# Should return NAT Gateway public IP
```

### 3. Test VPC Endpoint Connectivity

```bash
# From private subnet EC2, test S3 access (should not use internet)
aws s3 ls s3://my-bucket

# Verify traffic goes through VPC endpoint (check VPC Flow Logs)
# Look for destination = VPC endpoint ENI IP, not S3 public IP
```

### 4. Verify Security Group Rules

```bash
# Test ALB to application connectivity
# From ALB security group, verify app port is reachable
aws ec2 run-command \
  --instance-ids <app-instance-id> \
  --document-name "AWS-RunShellScript" \
  --parameters 'Commands=["nc -zv <alb-private-ip> 8080"]'

# Test database security group (should only allow from app SG)
# From bastion, attempt direct DB connection (should be blocked)
```

### 5. Check VPC Flow Logs

```sql
-- CloudWatch Logs Insights query for VPC Flow Logs
fields @timestamp, srcAddr, dstAddr, protocol, action
| filter action == "REJECT"
| stats count() by srcAddr, dstAddr
| sort count() desc
| limit 20
```

### 6. Validate NAT Gateway Redundancy

```bash
# Simulate AZ failure by blocking route to NAT
aws ec2 create-route \
  --route-table-id <private-rtb-id> \
  --destination-cidr-block 0.0.0.0/0 \
  --gateway-id <backup-nat-id>

# Verify traffic fails over to remaining NAT Gateway
```

---

## 🛠️ Troubleshooting Guide

### Common Subnet Routing Issues

| Symptom | Cause | Solution |
|---------|-------|----------|
| Private subnet cannot reach internet | Route table missing NAT Gateway route | Add 0.0.0.0/0 route pointing to NAT Gateway |
| Public subnet cannot reach internet | Internet Gateway not attached to VPC | Attach IGW and add route in public route table |
| Intermittent connectivity | NAT Gateway in different AZ | Ensure each AZ routes to local NAT Gateway |

### NAT Gateway Connectivity Problems

| Symptom | Cause | Solution |
|---------|-------|----------|
| NAT Gateway deployment fails | Missing service-linked role | Run `aws iam create-service-linked-role --aws-service-name natgateway.amazonaws.com` |
| Timeout connecting through NAT | NAT Gateway has no public IP | Ensure IGW is attached and public route table has internet route |
| High latency through NAT | NAT Gateway in different AZ | Deploy NAT Gateway in same AZ as private subnets |

### VPC Endpoint DNS Resolution Failures

| Symptom | Cause | Solution |
|---------|-------|----------|
| Endpoint DNS resolves to public IP | Private DNS not enabled | Set `private_dns_enabled = true` on endpoint |
| DNS resolution fails entirely | VPC DNS support disabled | Enable DNS support and hostnames on VPC |
| Endpoint connection refused | Security group blocking | Allow inbound 443 from VPC CIDR on endpoint SG |

### Network ACL Blocking Traffic

| Symptom | Cause | Solution |
|---------|-------|----------|
| Outbound works, inbound fails | NACL missing return rule | Add ephemeral port range (1024-65535) for return traffic |
| Specific port blocked | NACL rule order incorrect | Lower rule numbers take precedence; reorder rules |
| All traffic blocked | Default NACL modified | Reset NACL to default or add explicit allow rules |

### CloudWatch Logs Insights Queries for VPC Flow Logs

```sql
-- Find top rejected traffic sources
fields @timestamp, srcAddr, dstAddr, dstPort, action
| filter action == "REJECT"
| stats count() by srcAddr, dstAddr, dstPort
| sort count() desc
| limit 20

-- Find high-volume traffic patterns
fields @timestamp, srcAddr, dstAddr, bytes
| stats sum(bytes) as totalBytes by srcAddr, dstAddr
| sort totalBytes desc
| limit 20

-- Find potential port scans (many ports from same source)
fields @timestamp, srcAddr, dstPort
| stats count_distinct(dstPort) as portCount by srcAddr
| filter portCount > 50
| sort portCount desc

-- Find traffic to/from specific IP
fields @timestamp, srcAddr, dstAddr, dstPort, protocol, action
| filter srcAddr == "10.0.1.100" or dstAddr == "10.0.1.100"
| sort @timestamp desc
| limit 100
```

---

## 📖 Operational Runbook

### How to Add New Subnets

```hcl
# Add new private subnet in existing AZ
private_subnets = [
  cidrsubnet(var.vpc_cidr, 8, 11),
  cidrsubnet(var.vpc_cidr, 8, 12),
  cidrsubnet(var.vpc_cidr, 8, 13),
  cidrsubnet(var.vpc_cidr, 8, 14), # New subnet
]

# Apply changes
terraform apply

# Update route table associations (handled by module)
```

### How to Expand VPC CIDR

```bash
# Add secondary CIDR to VPC (max 5 CIDRs per VPC)
aws ec2 associate-vpc-cidr-block \
  --vpc-id vpc-12345678 \
  --amazon-provided-ipv6-cidr-block  # Or specify custom CIDR

# Create new subnets from secondary CIDR
# Note: Existing subnets cannot be resized
```

### How to Add/Remove AZs

```hcl
# Update availability_zones variable
availability_zones = ["us-east-1a", "us-east-1b", "us-east-1c", "us-east-1d"]

# Add subnets for new AZ
public_subnets = [
  cidrsubnet(var.vpc_cidr, 8, 1),
  cidrsubnet(var.vpc_cidr, 8, 2),
  cidrsubnet(var.vpc_cidr, 8, 3),
  cidrsubnet(var.vpc_cidr, 8, 4), # New AZ
]

# Apply (NAT Gateway will be created for new AZ if one_nat_gateway_per_az = true)
terraform apply
```

### Monitoring & Alerting Recommendations

```hcl
# CloudWatch Alarms for VPC health
resource "aws_cloudwatch_metric_alarm" "nat_gateway_health" {
  alarm_name          = "${var.environment}-nat-gateway-bytes-out"
  comparison_operator = "LessThanThreshold"
  evaluation_periods  = 2
  metric_name         = "BytesSentToDestination"
  namespace           = "AWS/NatGateway"
  period              = 300
  statistic           = "Sum"
  threshold           = 1000
  alarm_description   = "NAT Gateway has minimal outbound traffic"
  
  dimensions = {
    NatGatewayId = module.vpc.natgateways[0]
  }
}

resource "aws_cloudwatch_metric_alarm" "vpc_endpoint_health" {
  alarm_name          = "${var.environment}-vpc-endpoint-active-connections"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = 2
  metric_name         = "ActiveConnections"
  namespace           = "AWS/VpcEndpoint"
  period              = 300
  statistic           = "Average"
  threshold           = 10000
  alarm_description   = "VPC Endpoint has high connection count"
}
```

---

## 🎓 Learning Resources

- [Amazon VPC Documentation](https://docs.aws.amazon.com/vpc/latest/userguide/)
- [VPC Best Practices](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-best-practices.html)
- [Terraform VPC Module](https://registry.terraform.io/modules/terraform-aws-modules/vpc/aws/latest)
- [AWS Well-Architected - Reliability Pillar](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/)
- [VPC Flow Logs Reference](https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html)
- [VPC Endpoints Guide](https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints.html)

---

*Prompt Version: 1.0 | Last Updated: March 2026 | Author: AWS Prompt Guide*
