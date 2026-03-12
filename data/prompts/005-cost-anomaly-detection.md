# AWS Cost Anomaly Detection System

## 📋 The Prompt

```
Create a comprehensive AWS cost monitoring and anomaly detection system with the following specifications:

## Budget Configuration

Set up AWS Budgets with these requirements:
1. **Cost Budgets**:
   - Monthly budget with alert thresholds at 50%, 80%, 100%, and 120%
   - Separate budgets for each environment (dev, staging, production)
   - Service-specific budgets for top cost drivers (EC2, RDS, Lambda, S3)
   - Include forecasted spend alerts

2. **Usage Budgets**:
   - Monitor compute hours (EC2 instance-hours)
   - Monitor storage usage (GB-month)
   - Monitor data transfer (GB)
   - Monitor Lambda invocations

3. **Reservation Budgets**:
   - Track Reserved Instance utilization
   - Track Savings Plans utilization
   - Alert on unused reservations

## Cost Anomaly Detection

Configure AWS Cost Anomaly Detection with:
1. **Monitors**:
   - Cost anomaly monitor for overall account spend
   - Service-specific monitors for EC2, RDS, Lambda, S3
   - Tag-based monitors for each environment/team
   - Custom threshold monitors for critical services

2. **Alert Configuration**:
   - Email notifications via SNS for all anomalies
   - Slack notifications for production environment anomalies
   - PagerDuty integration for critical anomalies (>50% spike)
   - Include anomaly details in notifications (service, amount, percentage)

3. **Anomaly Response**:
   - Automated Lambda function to investigate common anomalies
   - Auto-remediation for known issues (e.g., stop unused resources)
   - Create Jira/ServiceNow tickets for anomalies >$100

## Cost Explorer & Reporting

Implement cost reporting with:
1. **Cost Explorer Reports**:
   - Daily cost report by service
   - Weekly cost trend report by environment
   - Monthly forecast vs. actual report
   - Year-over-year comparison report

2. **Custom Cost Allocation Tags**:
   - Environment (dev, staging, prod)
   - Team/Owner (platform, backend, frontend, data)
   - Project (project-name)
   - CostCenter (cost-center-code)
   - Application (app-name)

3. **Cost Dashboard**:
   - CloudWatch dashboard with cost metrics
   - Daily spend visualization
   - Budget vs. actual comparison
   - Top 10 services by cost
   - Month-to-date forecast

## Alerting & Notifications

Configure multi-channel notifications:
1. **SNS Topics**:
   - cost-alerts-general@company.com (all cost alerts)
   - cost-alerts-critical@company.com (anomalies >$500)
   - cost-alerts-dev@company.com (dev environment only)
   - cost-alerts-prod@company.com (prod environment only)

2. **Slack Integration**:
   - Daily cost summary in #aws-costs channel
   - Immediate alert for budget threshold breaches
   - Weekly cost report every Monday

3. **Escalation Policy**:
   - Level 1: Email notification (all anomalies)
   - Level 2: Slack notification (anomalies >$100)
   - Level 3: PagerDuty alert (anomalies >$500)
   - Level 4: Executive summary (monthly spend >120% of budget)

## Cost Optimization Recommendations

Implement automated cost optimization:
1. **Rightsizing Recommendations**:
   - Identify underutilized EC2 instances (<20% CPU for 7 days)
   - Identify overprovisioned RDS instances
   - Identify idle load balancers
   - Identify unattached EBS volumes

2. **Savings Plans Recommendations**:
   - Analyze compute usage patterns
   - Recommend Savings Plans coverage
   - Calculate potential savings

3. **Automated Cleanup**:
   - Stop dev instances outside business hours (6 PM - 8 AM)
   - Delete unattached EBS volumes older than 7 days
   - Delete old Lambda deployment packages (>90 days)
   - Delete unused EIP addresses
   - Delete old RDS snapshots (retain only last 30 days)

## Deliverables

Provide the following in your response:

### 1. Architecture Diagram
Create an ASCII diagram showing:
- AWS Budgets and their alert flows
- Cost Anomaly Detection monitors
- SNS topics and notification channels
- Lambda functions for automation
- Cost Explorer data flow
- Dashboard components

### 2. Terraform Configuration
Provide complete Infrastructure as Code:
- `budgets.tf` - Cost and usage budgets with alerts
- `anomaly-detectors.tf` - Cost anomaly detection monitors
- `sns.tf` - SNS topics and subscriptions
- `lambda.tf` - Lambda functions for cost automation
- `cloudwatch.tf` - CloudWatch dashboards and alarms
- `events.tf` - EventBridge rules for scheduled reports
- `iam.tf` - IAM roles for Lambda functions
- `variables.tf` - Input variables for budget amounts
- `outputs.tf` - Budget ARNs, SNS topic ARNs

### 3. Lambda Functions
Provide Python 3.11 Lambda functions for:
- `cost-anomaly-investigator.py` - Investigate anomalies automatically
- `cost-report-generator.py` - Generate and send daily/weekly reports
- `dev-instance-scheduler.py` - Stop/start dev instances on schedule
- `unused-resource-cleanup.py` - Delete unused resources
- `savings-plans-analyzer.py` - Analyze and recommend Savings Plans

### 4. AWS CLI Commands
Provide commands for:
- Enabling Cost Explorer
- Configuring cost allocation tags
- Setting up Cost Anomaly Detection via CLI
- Testing budget alerts
- Generating cost reports

### 5. Dashboard Configuration
Provide:
- CloudWatch dashboard JSON for cost visualization
- QuickSight analysis for cost trends (optional)
- Cost Explorer saved reports configuration

### 6. Runbook & Procedures
Document:
- How to respond to cost anomalies
- How to adjust budget thresholds
- How to add new cost allocation tags
- How to review and act on optimization recommendations
- Monthly cost review meeting agenda

### 7. Cost Breakdown
Estimate costs for:
- Cost Anomaly Detection (free, but alerts cost)
- SNS notifications (email, SMS, HTTP endpoints)
- Lambda functions for automation
- CloudWatch dashboards and logs
- Total monthly cost of the monitoring system itself

### 8. Troubleshooting Guide
Common issues and solutions:
- Budget alerts not triggering
- Anomaly detection not finding issues
- Cost data delayed or missing
- Tag-based filtering not working
- Lambda function failures
- SNS notification delivery issues

## Best Practices to Follow

1. **Cost Management**:
   - Set budgets at realistic levels based on historical spend
   - Use multiple alert thresholds for early warning
   - Review and adjust budgets monthly
   - Tag all resources for cost allocation

2. **Security**:
   - Least-privilege IAM for cost management functions
   - Encrypt SNS messages if containing sensitive data
   - Restrict Lambda VPC access if accessing internal resources

3. **Operational Excellence**:
   - Automate responses to common anomalies
   - Document escalation procedures
   - Review cost reports regularly
   - Continuously optimize based on recommendations

## Output Format

Structure your response with clear headings. Use code blocks with language specifiers (hcl, py, json, bash). Include comments explaining key decisions. Provide copy-paste ready configurations.
```

---

## 📖 Context & Documentation

### Prerequisites

Before using this prompt, ensure you have:

| Requirement | Details |
|-------------|---------|
| **AWS Account** | Active AWS account with billing access |
| **AWS Organizations** | (Optional) For consolidated billing across accounts |
| **Cost Explorer Enabled** | Must be enabled in AWS Billing Console (takes 24 hours to activate) |
| **AWS CLI** | Version 2.x installed and configured |
| **Terraform** | Version 1.5+ installed |
| **IAM Permissions** | `budgets:*`, `ce:*`, `sns:*`, `lambda:*`, `cloudwatch:*`, `tag:*` |
| **Billing Console Access** | To enable cost allocation tags |

### Use Case

**Who is this for?**
- **Beginners**: Learning AWS cost management fundamentals
- **Intermediate Developers**: Need visibility into their project's AWS spend
- **DevOps Engineers**: Managing production infrastructure costs
- **FinOps Teams**: Implementing cost governance and optimization
- **Engineering Managers**: Tracking team/cloud spending

**What problem does this solve?**
- Prevents bill shock with proactive alerts
- Identifies cost anomalies before they become major issues
- Automates cost optimization (rightsizing, cleanup)
- Provides visibility into spending by team/project/environment
- Saves money through automated recommendations (typically 20-40% reduction)

### Expected Outcome

After using this prompt, developers will have:

✅ Complete cost monitoring system with budgets and anomaly detection
✅ Multi-channel alerts (email, Slack, PagerDuty)
✅ Automated cost optimization Lambda functions
✅ CloudWatch dashboard for cost visualization
✅ Daily/weekly cost reports
✅ Automated resource cleanup for waste reduction
✅ Complete Terraform code for all resources
✅ Runbook for cost incident response

### Troubleshooting Tips

| Issue | Solution |
|-------|----------|
| **Cost Explorer not enabled** | Go to AWS Billing Console → Cost Explorer → Enable (takes 24 hours) |
| **Budget alerts not triggering** | Verify budget threshold is correct, check SNS subscription is confirmed |
| **Anomaly detection not finding issues** | Wait 24-48 hours for baseline, ensure sufficient historical data |
| **Cost allocation tags not working** | Tags must be activated in Billing Console (separate from resource tags) |
| **Lambda function timeout** | Increase timeout for cost report generation (may take 2-5 minutes) |
| **SNS notifications not delivered** | Check subscription confirmation, verify email/SMS endpoint is valid |
| **CloudWatch dashboard empty** | Cost metrics have 24-hour delay, wait for data to populate |

---

## 🏗️ AWS Services & Best Practices

### AWS Services Utilized

| Service | Purpose |
|---------|---------|
| **AWS Budgets** | Define cost/usage budgets with alert thresholds |
| **AWS Cost Anomaly Detection** | ML-powered anomaly detection for unusual spend |
| **AWS Cost Explorer** | Analyze and visualize cost data |
| **Amazon SNS** | Notification delivery (email, SMS, HTTP, Lambda) |
| **AWS Lambda** | Automated cost investigation and optimization |
| **Amazon CloudWatch** | Dashboards, alarms, logs |
| **Amazon EventBridge** | Scheduled events for reports and cleanup |
| **AWS IAM** | Least-privilege access for cost management |
| **AWS Systems Manager** | Instance scheduling (optional, for dev instances) |
| **AWS Tag Editor** | Bulk tag management |

### AWS Well-Architected Framework Alignment

| Pillar | Implementation |
|--------|----------------|
| **Operational Excellence** | Automated monitoring, alerting, runbooks, regular cost reviews |
| **Security** | Least-privilege IAM, encrypted notifications, audit trails |
| **Reliability** | Multi-channel notifications, escalation policies |
| **Performance Efficiency** | Rightsizing recommendations, automated cleanup |
| **Cost Optimization** | Budgets, anomaly detection, Savings Plans analysis, waste elimination |

### Cost Management Best Practices

1. **Tag Everything**: Consistent tagging enables cost allocation by team/project
2. **Set Realistic Budgets**: Base on historical spend with 10-20% growth buffer
3. **Multiple Alert Thresholds**: 50% (awareness), 80% (warning), 100% (action), 120% (critical)
4. **Review Weekly**: Regular cost reviews catch issues early
5. **Automate Optimization**: Stop dev instances, delete unused resources
6. **Use Savings Plans**: Commit to consistent usage for 30-50% discounts
7. **Right-Size Resources**: Match capacity to actual usage patterns
8. **Enable All Features**: Cost Explorer, anomaly detection, budgets are free/low-cost

### Cost Anomaly Patterns

| Pattern | Likely Cause | Response |
|---------|--------------|----------|
| **Sudden EC2 spike** | New instances, wrong instance type | Investigate launch events, rightsizing |
| **Data transfer spike** | Cross-AZ traffic, internet egress | Review architecture, use VPC endpoints |
| **S3 storage spike** | Unintended uploads, no lifecycle | Review bucket policies, add lifecycle rules |
| **Lambda spike** | Unexpected invocations, large payloads | Check triggers, optimize function size |
| **RDS spike** | New instances, unused instances | Review DB usage, stop unused instances |
| **NAT Gateway spike** | Traffic patterns changed | Review routing, use VPC endpoints |

---

## 📝 Example: Complete Cost Monitoring System

Here's a complete example generated from this prompt:

### Scenario
Production AWS account with:
- Monthly budget: $5,000
- Environments: dev ($500), staging ($1,000), production ($3,500)
- Top services: EC2, RDS, Lambda, S3
- Team tags: platform, backend, frontend, data

### Architecture Diagram (ASCII)

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           AWS Cost Monitoring Architecture                       │
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                         AWS Billing & Cost Management                    │   │
│  │                                                                          │   │
│  │  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐      │   │
│  │  │   AWS Budgets    │  │  Cost Anomaly    │  │  Cost Explorer   │      │   │
│  │  │                  │  │   Detection      │  │                  │      │   │
│  │  │  - Cost Budgets  │  │                  │  │  - Reports       │      │   │
│  │  │  - Usage Budgets │  │  - Monitors      │  │  - Forecasts     │      │   │
│  │  └────────┬─────────┘  └────────┬─────────┘  └────────┬─────────┘      │   │
│  │           │                     │                     │                 │   │
│  └───────────┼─────────────────────┼─────────────────────┼─────────────────┘   │
│              │                     │                     │                      │
│              ▼                     ▼                     ▼                      │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                         Amazon SNS Topics                               │   │
│  │                                                                          │   │
│  │  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐      │   │
│  │  │ cost-alerts-     │  │ cost-alerts-     │  │ cost-alerts-     │      │   │
│  │  │ general          │  │ critical         │  │ environment      │      │   │
│  │  └────────┬─────────┘  └────────┬─────────┘  └────────┬─────────┘      │   │
│  └───────────┼─────────────────────┼─────────────────────┼─────────────────┘   │
│              │                     │                     │                      │
│              ▼                     ▼                     ▼                      │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                      Notification Channels                              │   │
│  │                                                                          │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │   │
│  │  │  Email   │  │  Slack   │  │  SMS     │  │ Lambda   │  │ PagerDuty│  │   │
│  │  └──────────┘  └──────────┘  └──────────┘  └────┬─────┘  └──────────┘  │   │
│  └──────────────────────────────────────────────────┼─────────────────────┘   │
│                                                     │                         │
│                                                     ▼                         │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                      AWS Lambda Functions                               │   │
│  │                                                                          │   │
│  │  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐      │   │
│  │  │ Cost Anomaly     │  │ Cost Report      │  │ Dev Instance     │      │   │
│  │  │ Investigator     │  │ Generator        │  │ Scheduler        │      │   │
│  │  └──────────────────┘  └──────────────────┘  └──────────────────┘      │   │
│  │                                                                          │   │
│  │  ┌──────────────────┐  ┌──────────────────┐                             │   │
│  │  │ Unused Resource  │  │ Savings Plans    │                             │   │
│  │  │ Cleanup          │  │ Analyzer         │                             │   │
│  │  └──────────────────┘  └──────────────────┘                             │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                                     │                         │
│                                                     ▼                         │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                      Amazon CloudWatch                                  │   │
│  │                                                                          │   │
│  │  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐      │   │
│  │  │ Cost Dashboard   │  │ Cost Alarms      │  │ Logs & Metrics   │      │   │
│  │  └──────────────────┘  └──────────────────┘  └──────────────────┘      │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### Terraform Configuration

```hcl
# =============================================================================
# Provider Configuration
# =============================================================================

provider "aws" {
  region = var.aws_region
}

# =============================================================================
# SNS Topics for Cost Alerts
# =============================================================================

resource "aws_sns_topic" "cost_alerts_general" {
  name = "cost-alerts-general"
  
  tags = {
    Name        = "cost-alerts-general"
    Environment = "all"
  }
}

resource "aws_sns_topic" "cost_alerts_critical" {
  name = "cost-alerts-critical"
  
  tags = {
    Name        = "cost-alerts-critical"
    Environment = "all"
  }
}

resource "aws_sns_topic" "cost_alerts_dev" {
  name = "cost-alerts-dev"
  
  tags = {
    Name        = "cost-alerts-dev"
    Environment = "development"
  }
}

resource "aws_sns_topic" "cost_alerts_staging" {
  name = "cost-alerts-staging"
  
  tags = {
    Name        = "cost-alerts-staging"
    Environment = "staging"
  }
}

resource "aws_sns_topic" "cost_alerts_prod" {
  name = "cost-alerts-prod"
  
  tags = {
    Name        = "cost-alerts-prod"
    Environment = "production"
  }
}

# Email Subscriptions
resource "aws_sns_topic_subscription" "general_email" {
  topic_arn = aws_sns_topic.cost_alerts_general.arn
  protocol  = "email"
  endpoint  = var.general_alert_email
}

resource "aws_sns_topic_subscription" "critical_email" {
  topic_arn = aws_sns_topic.cost_alerts_critical.arn
  protocol  = "email"
  endpoint  = var.critical_alert_email
}

resource "aws_sns_topic_subscription" "dev_team_email" {
  topic_arn = aws_sns_topic.cost_alerts_dev.arn
  protocol  = "email"
  endpoint  = var.dev_team_email
}

resource "aws_sns_topic_subscription" "prod_team_email" {
  topic_arn = aws_sns_topic.cost_alerts_prod.arn
  protocol  = "email"
  endpoint  = var.prod_team_email
}

# Slack Integration (via HTTPS webhook)
resource "aws_sns_topic_subscription" "critical_slack" {
  topic_arn = aws_sns_topic.cost_alerts_critical.arn
  protocol  = "https"
  endpoint  = var.slack_webhook_url
}

# =============================================================================
# AWS Budgets
# =============================================================================

# Monthly Total Cost Budget
resource "aws_budgets_budget" "monthly_total" {
  name              = "monthly-total-budget"
  budget_type       = "COST"
  limit_amount      = var.monthly_budget_total
  limit_unit        = "USD"
  time_unit         = "MONTHLY"
  cost_filter {
    name = "IncludeCredits"
    values = ["false"]
  }

  notification {
    comparison_operator        = "GREATER_THAN"
    threshold                  = 50
    threshold_type             = "PERCENTAGE"
    notification_type          = "ACTUAL"
    subscriber_email_addresses = [var.general_alert_email]
  }

  notification {
    comparison_operator        = "GREATER_THAN"
    threshold                  = 80
    threshold_type             = "PERCENTAGE"
    notification_type          = "ACTUAL"
    subscriber_email_addresses = [var.general_alert_email]
  }

  notification {
    comparison_operator        = "GREATER_THAN"
    threshold                  = 100
    threshold_type             = "PERCENTAGE"
    notification_type          = "ACTUAL"
    subscriber_email_addresses = [var.critical_alert_email]
  }

  notification {
    comparison_operator        = "GREATER_THAN"
    threshold                  = 120
    threshold_type             = "PERCENTAGE"
    notification_type          = "ACTUAL"
    subscriber_email_addresses = [var.critical_alert_email]
  }

  notification {
    comparison_operator        = "GREATER_THAN"
    threshold                  = 80
    threshold_type             = "PERCENTAGE"
    notification_type          = "FORECASTED"
    subscriber_email_addresses = [var.general_alert_email]
  }

  tags = {
    Name        = "monthly-total-budget"
    Environment = "all"
  }
}

# Development Environment Budget
resource "aws_budgets_budget" "dev_budget" {
  name              = "dev-environment-budget"
  budget_type       = "COST"
  limit_amount      = var.monthly_budget_dev
  limit_unit        = "USD"
  time_unit         = "MONTHLY"
  cost_filter {
    name = "TagKeyValue"
    values = ["user:Environment$development"]
  }

  notification {
    comparison_operator        = "GREATER_THAN"
    threshold                  = 50
    threshold_type             = "PERCENTAGE"
    notification_type          = "ACTUAL"
    subscriber_email_addresses = [var.dev_team_email]
  }

  notification {
    comparison_operator        = "GREATER_THAN"
    threshold                  = 80
    threshold_type             = "PERCENTAGE"
    notification_type          = "ACTUAL"
    subscriber_email_addresses = [var.dev_team_email]
  }

  notification {
    comparison_operator        = "GREATER_THAN"
    threshold                  = 100
    threshold_type             = "PERCENTAGE"
    notification_type          = "ACTUAL"
    subscriber_email_addresses = [var.dev_team_email]
  }

  tags = {
    Name        = "dev-environment-budget"
    Environment = "development"
  }
}

# Staging Environment Budget
resource "aws_budgets_budget" "staging_budget" {
  name              = "staging-environment-budget"
  budget_type       = "COST"
  limit_amount      = var.monthly_budget_staging
  limit_unit        = "USD"
  time_unit         = "MONTHLY"
  cost_filter {
    name = "TagKeyValue"
    values = ["user:Environment$staging"]
  }

  notification {
    comparison_operator        = "GREATER_THAN"
    threshold                  = 50
    threshold_type             = "PERCENTAGE"
    notification_type          = "ACTUAL"
    subscriber_email_addresses = [var.general_alert_email]
  }

  notification {
    comparison_operator        = "GREATER_THAN"
    threshold                  = 80
    threshold_type             = "PERCENTAGE"
    notification_type          = "ACTUAL"
    subscriber_email_addresses = [var.general_alert_email]
  }

  notification {
    comparison_operator        = "GREATER_THAN"
    threshold                  = 100
    threshold_type             = "PERCENTAGE"
    notification_type          = "ACTUAL"
    subscriber_email_addresses = [var.critical_alert_email]
  }

  tags = {
    Name        = "staging-environment-budget"
    Environment = "staging"
  }
}

# Production Environment Budget
resource "aws_budgets_budget" "prod_budget" {
  name              = "production-environment-budget"
  budget_type       = "COST"
  limit_amount      = var.monthly_budget_prod
  limit_unit        = "USD"
  time_unit         = "MONTHLY"
  cost_filter {
    name = "TagKeyValue"
    values = ["user:Environment$production"]
  }

  notification {
    comparison_operator        = "GREATER_THAN"
    threshold                  = 50
    threshold_type             = "PERCENTAGE"
    notification_type          = "ACTUAL"
    subscriber_email_addresses = [var.prod_team_email]
  }

  notification {
    comparison_operator        = "GREATER_THAN"
    threshold                  = 80
    threshold_type             = "PERCENTAGE"
    notification_type          = "ACTUAL"
    subscriber_email_addresses = [var.prod_team_email]
  }

  notification {
    comparison_operator        = "GREATER_THAN"
    threshold                  = 100
    threshold_type             = "PERCENTAGE"
    notification_type          = "ACTUAL"
    subscriber_email_addresses = [var.critical_alert_email]
  }

  notification {
    comparison_operator        = "GREATER_THAN"
    threshold                  = 120
    threshold_type             = "PERCENTAGE"
    notification_type          = "ACTUAL"
    subscriber_email_addresses = [var.critical_alert_email]
  }

  tags = {
    Name        = "production-environment-budget"
    Environment = "production"
  }
}

# EC2 Service Budget
resource "aws_budgets_budget" "ec2_budget" {
  name              = "ec2-service-budget"
  budget_type       = "COST"
  limit_amount      = var.monthly_budget_ec2
  limit_unit        = "USD"
  time_unit         = "MONTHLY"
  cost_filter {
    name = "Service"
    values = ["Amazon Elastic Compute Cloud - Compute"]
  }

  notification {
    comparison_operator        = "GREATER_THAN"
    threshold                  = 80
    threshold_type             = "PERCENTAGE"
    notification_type          = "ACTUAL"
    subscriber_email_addresses = [var.general_alert_email]
  }

  notification {
    comparison_operator        = "GREATER_THAN"
    threshold                  = 100
    threshold_type             = "PERCENTAGE"
    notification_type          = "ACTUAL"
    subscriber_email_addresses = [var.critical_alert_email]
  }

  tags = {
    Name        = "ec2-service-budget"
    Service     = "EC2"
  }
}

# =============================================================================
# Cost Anomaly Detection Monitors
# =============================================================================

resource "aws_ce_anomaly_monitor" "account_spending" {
  name      = "account-spending-monitor"
  monitor_type = "DIMENSIONAL"

  monitor_dimension = "SERVICE"

  monitor_specification {
    dimensions {
      key    = "SERVICE"
      values = ["Amazon Elastic Compute Cloud - Compute", "Amazon Relational Database Service", "AWS Lambda", "Amazon Simple Storage Service"]
    }
  }
}

resource "aws_ce_anomaly_subscription" "account_spending_subscription" {
  name            = "account-spending-subscription"
  monitor_arn_list = [aws_ce_anomaly_monitor.account_spending.arn]
  threshold       = 100
  frequency       = "DAILY"

  subscriber {
    address = var.critical_alert_email
    type    = "EMAIL"
  }

  subscription {
    address = aws_sns_topic.cost_alerts_critical.arn
    type    = "SNS"
  }
}

# Tag-based anomaly monitor for production
resource "aws_ce_anomaly_monitor" "prod_spending" {
  name      = "production-spending-monitor"
  monitor_type = "DIMENSIONAL"

  monitor_dimension = "TAG"

  monitor_specification {
    tags {
      key    = "Environment"
      values = ["production"]
    }
  }
}

resource "aws_ce_anomaly_subscription" "prod_spending_subscription" {
  name            = "production-spending-subscription"
  monitor_arn_list = [aws_ce_anomaly_monitor.prod_spending.arn]
  threshold       = 200
  frequency       = "DAILY"

  subscriber {
    address = var.prod_team_email
    type    = "EMAIL"
  }

  subscription {
    address = aws_sns_topic.cost_alerts_prod.arn
    type    = "SNS"
  }
}

# =============================================================================
# Lambda Functions for Cost Automation
# =============================================================================

# IAM Role for Cost Lambda Functions
resource "aws_iam_role" "cost_automation_role" {
  name = "cost-automation-lambda-role"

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
    Name        = "cost-automation-lambda-role"
    Environment = "all"
  }
}

resource "aws_iam_role_policy" "cost_automation_policy" {
  name = "cost-automation-policy"
  role = aws_iam_role.cost_automation_role.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = [
          "ce:GetCostAndUsage",
          "ce:GetCostForecast",
          "ce:GetAnomalies",
          "budgets:ViewBudget",
          "budgets:DescribeBudgets",
          "cloudwatch:PutMetricData",
          "cloudwatch:DescribeAlarms",
          "logs:CreateLogGroup",
          "logs:CreateLogStream",
          "logs:PutLogEvents"
        ]
        Resource = "*"
      },
      {
        Effect = "Allow"
        Action = [
          "ec2:DescribeInstances",
          "ec2:StopInstances",
          "ec2:StartInstances",
          "ec2:DescribeVolumes",
          "ec2:DeleteVolume",
          "ec2:DescribeAddresses",
          "ec2:ReleaseAddress"
        ]
        Resource = "*"
        Condition = {
          StringEquals = {
            "ec2:ResourceTag/Environment" = "development"
          }
        }
      },
      {
        Effect = "Allow"
        Action = [
          "lambda:ListFunctions",
          "lambda:GetFunction",
          "lambda:DeleteFunction"
        ]
        Resource = "*"
      },
      {
        Effect = "Allow"
        Action = [
          "rds:DescribeDBInstances",
          "rds:StopDBInstance",
          "rds:DescribeDBSnapshots",
          "rds:DeleteDBSnapshot"
        ]
        Resource = "*"
      },
      {
        Effect = "Allow"
        Action = [
          "sns:Publish"
        ]
        Resource = [
          aws_sns_topic.cost_alerts_general.arn,
          aws_sns_topic.cost_alerts_critical.arn
        ]
      }
    ]
  })
}

resource "aws_iam_role_policy_attachment" "cost_automation_vpc" {
  role       = aws_iam_role.cost_automation_role.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaVPCAccessExecutionRole"
}

# Cost Anomaly Investigator Lambda
resource "aws_lambda_function" "cost_anomaly_investigator" {
  filename         = "lambda/cost-anomaly-investigator.zip"
  function_name    = "cost-anomaly-investigator"
  role            = aws_iam_role.cost_automation_role.arn
  handler         = "cost-anomaly-investigator.lambda_handler"
  runtime         = "python3.11"
  timeout         = 60
  memory_size     = 256

  environment {
    variables = {
      SNS_TOPIC_CRITICAL = aws_sns_topic.cost_alerts_critical.arn
      SNS_TOPIC_GENERAL  = aws_sns_topic.cost_alerts_general.arn
    }
  }

  tags = {
    Name        = "cost-anomaly-investigator"
    Environment = "all"
  }
}

# Dev Instance Scheduler Lambda
resource "aws_lambda_function" "dev_instance_scheduler" {
  filename         = "lambda/dev-instance-scheduler.zip"
  function_name    = "dev-instance-scheduler"
  role            = aws_iam_role.cost_automation_role.arn
  handler         = "dev-instance-scheduler.lambda_handler"
  runtime         = "python3.11"
  timeout         = 120
  memory_size     = 512

  environment {
    variables = {
      STOP_TIME  = "18:00"  # 6 PM UTC
      START_TIME = "08:00"  # 8 AM UTC
      TIMEZONE   = "UTC"
    }
  }

  tags = {
    Name        = "dev-instance-scheduler"
    Environment = "all"
  }
}

# Unused Resource Cleanup Lambda
resource "aws_lambda_function" "unused_resource_cleanup" {
  filename         = "lambda/unused-resource-cleanup.zip"
  function_name    = "unused-resource-cleanup"
  role            = aws_iam_role.cost_automation_role.arn
  handler         = "unused-resource-cleanup.lambda_handler"
  runtime         = "python3.11"
  timeout         = 300
  memory_size     = 512

  environment {
    variables = {
      EBS_VOLUME_AGE_DAYS    = "7"
      LAMBDA_PACKAGE_DAYS    = "90"
      RDS_SNAPSHOT_DAYS      = "30"
      DRY_RUN               = "false"
    }
  }

  tags = {
    Name        = "unused-resource-cleanup"
    Environment = "all"
  }
}

# Cost Report Generator Lambda
resource "aws_lambda_function" "cost_report_generator" {
  filename         = "lambda/cost-report-generator.zip"
  function_name    = "cost-report-generator"
  role            = aws_iam_role.cost_automation_role.arn
  handler         = "cost-report-generator.lambda_handler"
  runtime         = "python3.11"
  timeout         = 300
  memory_size     = 512

  environment {
    variables = {
      SLACK_WEBHOOK_URL = var.slack_webhook_url
      REPORT_EMAIL      = var.general_alert_email
    }
  }

  tags = {
    Name        = "cost-report-generator"
    Environment = "all"
  }
}

# =============================================================================
# EventBridge Rules for Scheduled Execution
# =============================================================================

# Stop dev instances at 6 PM UTC
resource "aws_cloudwatch_event_rule" "stop_dev_instances" {
  name                = "stop-dev-instances"
  schedule_expression = "cron(0 18 * * ? *)"
}

resource "aws_cloudwatch_event_target" "stop_dev_instances_target" {
  rule      = aws_cloudwatch_event_rule.stop_dev_instances.name
  target_id = "CostAutomationLambda"
  arn       = aws_lambda_function.dev_instance_scheduler.arn
}

# Start dev instances at 8 AM UTC
resource "aws_cloudwatch_event_rule" "start_dev_instances" {
  name                = "start-dev-instances"
  schedule_expression = "cron(0 8 * * ? *)"
}

resource "aws_cloudwatch_event_target" "start_dev_instances_target" {
  rule      = aws_cloudwatch_event_rule.start_dev_instances.name
  target_id = "CostAutomationLambda"
  arn       = aws_lambda_function.dev_instance_scheduler.arn
}

# Cleanup unused resources weekly (Sunday 2 AM UTC)
resource "aws_cloudwatch_event_rule" "cleanup_unused_resources" {
  name                = "cleanup-unused-resources"
  schedule_expression = "cron(0 2 ? * SUN *)"
}

resource "aws_cloudwatch_event_target" "cleanup_unused_resources_target" {
  rule      = aws_cloudwatch_event_rule.cleanup_unused_resources.name
  target_id = "CostAutomationLambda"
  arn       = aws_lambda_function.unused_resource_cleanup.arn
}

# Generate daily cost report at 9 AM UTC
resource "aws_cloudwatch_event_rule" "daily_cost_report" {
  name                = "daily-cost-report"
  schedule_expression = "cron(0 9 * * ? *)"
}

resource "aws_cloudwatch_event_target" "daily_cost_report_target" {
  rule      = aws_cloudwatch_event_rule.daily_cost_report.name
  target_id = "CostAutomationLambda"
  arn       = aws_lambda_function.cost_report_generator.arn
}

# =============================================================================
# CloudWatch Dashboard for Cost Visualization
# =============================================================================

resource "aws_cloudwatch_dashboard" "cost_dashboard" {
  dashboard_name = "aws-cost-dashboard"

  dashboard_body = jsonencode({
    widgets = [
      {
        type   = "text"
        x      = 0
        y      = 0
        width  = 24
        height = 1
        properties = {
          markdown = "# AWS Cost Overview\n\nReal-time cost monitoring and budget tracking"
        }
      },
      {
        type   = "metric"
        x      = 0
        y      = 1
        width  = 12
        height = 6
        properties = {
          title  = "Daily Cost (Last 30 Days)"
          region = var.aws_region
          metrics = [
            ["AWS/Billing", "EstimatedCharges", "Currency", "USD"]
          ]
          period = 86400
          stat   = "Maximum"
          view   = "timeSeries"
        }
      },
      {
        type   = "metric"
        x      = 12
        y      = 1
        width  = 12
        height = 6
        properties = {
          title  = "Cost by Service (Current Month)"
          region = var.aws_region
          metrics = [
            ["AWS/Billing", "EstimatedCharges", "ServiceName", "AmazonEC2"],
            [".", ".", ".", "AmazonRDS"],
            [".", ".", ".", "AWSLambda"],
            [".", ".", ".", "AmazonS3"]
          ]
          period = 2592000
          stat   = "Maximum"
          view   = "timeSeries"
        }
      },
      {
        type   = "metric"
        x      = 0
        y      = 7
        width  = 24
        height = 6
        properties = {
          title  = "Budget vs Actual (All Budgets)"
          region = var.aws_region
          metrics = [
            ["AWS/Budgets", "BudgetedAmount", "BudgetName", "monthly-total-budget"],
            [".", "ActualAmount", ".", "."]
          ]
          period = 86400
          stat   = "Maximum"
          view   = "timeSeries"
        }
      }
    ]
  })
}

# =============================================================================
# Variables
# =============================================================================

variable "aws_region" {
  description = "AWS region"
  type        = string
  default     = "us-east-1"
}

variable "monthly_budget_total" {
  description = "Total monthly budget in USD"
  type        = number
  default     = 5000
}

variable "monthly_budget_dev" {
  description = "Development environment monthly budget in USD"
  type        = number
  default     = 500
}

variable "monthly_budget_staging" {
  description = "Staging environment monthly budget in USD"
  type        = number
  default     = 1000
}

variable "monthly_budget_prod" {
  description = "Production environment monthly budget in USD"
  type        = number
  default     = 3500
}

variable "monthly_budget_ec2" {
  description = "EC2 service monthly budget in USD"
  type        = number
  default     = 2000
}

variable "general_alert_email" {
  description = "Email address for general cost alerts"
  type        = string
}

variable "critical_alert_email" {
  description = "Email address for critical cost alerts"
  type        = string
}

variable "dev_team_email" {
  description = "Email address for dev team alerts"
  type        = string
}

variable "prod_team_email" {
  description = "Email address for prod team alerts"
  type        = string
}

variable "slack_webhook_url" {
  description = "Slack webhook URL for notifications"
  type        = string
  sensitive   = true
}

# =============================================================================
# Outputs
# =============================================================================

output "sns_topic_arns" {
  description = "ARNs of SNS topics created"
  value = {
    general   = aws_sns_topic.cost_alerts_general.arn
    critical  = aws_sns_topic.cost_alerts_critical.arn
    dev       = aws_sns_topic.cost_alerts_dev.arn
    staging   = aws_sns_topic.cost_alerts_staging.arn
    prod      = aws_sns_topic.cost_alerts_prod.arn
  }
}

output "budget_arns" {
  description = "ARNs of budgets created"
  value = {
    monthly_total = aws_budgets_budget.monthly_total.arn
    dev           = aws_budgets_budget.dev_budget.arn
    staging       = aws_budgets_budget.staging_budget.arn
    prod          = aws_budgets_budget.prod_budget.arn
    ec2           = aws_budgets_budget.ec2_budget.arn
  }
}

output "lambda_function_names" {
  description = "Names of Lambda functions created"
  value = {
    cost_anomaly_investigator = aws_lambda_function.cost_anomaly_investigator.function_name
    dev_instance_scheduler    = aws_lambda_function.dev_instance_scheduler.function_name
    unused_resource_cleanup   = aws_lambda_function.unused_resource_cleanup.function_name
    cost_report_generator     = aws_lambda_function.cost_report_generator.function_name
  }
}

output "cloudwatch_dashboard_name" {
  description = "Name of CloudWatch dashboard"
  value       = aws_cloudwatch_dashboard.cost_dashboard.dashboard_name
}
```

### Lambda Function: Cost Anomaly Investigator

```python
# lambda/cost-anomaly-investigator.py
"""
Cost Anomaly Investigator Lambda Function

Automatically investigates cost anomalies by:
1. Fetching anomaly details from Cost Explorer
2. Analyzing the affected service/resources
3. Identifying potential root causes
4. Sending detailed notifications
5. Creating remediation recommendations
"""

import json
import os
import boto3
from datetime import datetime, timedelta
from typing import Dict, List, Any

ce_client = boto3.client('ce')
sns_client = boto3.client('sns')

SNS_TOPIC_CRITICAL = os.environ['SNS_TOPIC_CRITICAL']
SNS_TOPIC_GENERAL = os.environ['SNS_TOPIC_GENERAL']


def lambda_handler(event: Dict[str, Any], context: Any) -> Dict[str, Any]:
    """
    Main Lambda handler for cost anomaly investigation.
    
    Args:
        event: EventBridge event trigger
        context: Lambda context
        
    Returns:
        Dict with investigation results
    """
    print(f"Starting cost anomaly investigation at {datetime.utcnow()}")
    
    # Get anomalies from last 24 hours
    anomalies = get_recent_anomalies()
    
    if not anomalies:
        print("No anomalies found in the last 24 hours")
        return {"statusCode": 200, "body": "No anomalies found"}
    
    results = []
    for anomaly in anomalies:
        investigation = investigate_anomaly(anomaly)
        results.append(investigation)
        
        # Send notification based on severity
        if investigation['severity'] == 'HIGH':
            send_notification(investigation, SNS_TOPIC_CRITICAL)
        else:
            send_notification(investigation, SNS_TOPIC_GENERAL)
    
    print(f"Investigated {len(results)} anomalies")
    return {"statusCode": 200, "body": f"Investigated {len(results)} anomalies"}


def get_recent_anomalies() -> List[Dict[str, Any]]:
    """
    Fetch cost anomalies from the last 24 hours.
    
    Returns:
        List of anomaly dictionaries
    """
    end_date = datetime.utcnow()
    start_date = end_date - timedelta(days=1)
    
    response = ce_client.get_anomalies(
        StartDate=start_date.strftime('%Y-%m-%d'),
        EndDate=end_date.strftime('%Y-%m-%d'),
        MaxResults=50
    )
    
    return response.get('Anomalies', [])


def investigate_anomaly(anomaly: Dict[str, Any]) -> Dict[str, Any]:
    """
    Investigate a single cost anomaly.
    
    Args:
        anomaly: Anomaly dictionary from Cost Explorer
        
    Returns:
        Investigation results dictionary
    """
    anomaly_arn = anomaly['AnomalyArn']
    anomaly_name = anomaly['AnomalyName']
    
    # Get detailed anomaly information
    details = ce_client.get_anomaly(
        AnomalyArn=anomaly_arn
    )
    
    anomaly_details = details['Anomaly']
    
    # Calculate severity based on impact
    total_impact = abs(float(anomaly_details['TotalImpact']['Amount']))
    severity = calculate_severity(total_impact)
    
    # Analyze root cause
    root_cause = analyze_root_cause(anomaly_details)
    
    # Generate recommendations
    recommendations = generate_recommendations(anomaly_details, root_cause)
    
    investigation = {
        'anomaly_name': anomaly_name,
        'anomaly_arn': anomaly_arn,
        'severity': severity,
        'total_impact': total_impact,
        'affected_service': anomaly_details['AnomalyServiceName'],
        'root_cause': root_cause,
        'recommendations': recommendations,
        'start_date': anomaly_details['StartDate'],
        'end_date': anomaly_details.get('EndDate', 'Ongoing'),
        'dimension': anomaly_details['Dimension'],
        'instance_id': extract_instance_id(anomaly_details)
    }
    
    print(f"Investigation complete for {anomaly_name}: Severity={severity}, Impact=${total_impact}")
    return investigation


def calculate_severity(impact: float) -> str:
    """
    Calculate severity level based on financial impact.
    
    Args:
        impact: Dollar amount of anomaly impact
        
    Returns:
        Severity level (LOW, MEDIUM, HIGH, CRITICAL)
    """
    if impact >= 1000:
        return 'CRITICAL'
    elif impact >= 500:
        return 'HIGH'
    elif impact >= 100:
        return 'MEDIUM'
    else:
        return 'LOW'


def analyze_root_cause(anomaly_details: Dict[str, Any]) -> str:
    """
    Analyze potential root cause of the anomaly.
    
    Args:
        anomaly_details: Detailed anomaly information
        
    Returns:
        Root cause description
    """
    service = anomaly_details.get('AnomalyServiceName', 'Unknown')
    dimension = anomaly_details.get('Dimension', 'Unknown')
    
    root_causes = {
        'Amazon Elastic Compute Cloud - Compute': {
            'USAGE': 'Unexpected EC2 usage increase - possible runaway instances or new deployments',
            'SERVICE': 'EC2 service cost increase - check for new instance launches or instance type changes'
        },
        'Amazon Relational Database Service': {
            'USAGE': 'Unexpected RDS usage increase - check for new DB instances or instance type changes',
            'SERVICE': 'RDS service cost increase - review DB instance count and sizes'
        },
        'AWS Lambda': {
            'USAGE': 'Unexpected Lambda invocations - check for increased traffic or infinite loops',
            'SERVICE': 'Lambda service cost increase - review function invocations and duration'
        },
        'Amazon Simple Storage Service': {
            'USAGE': 'Unexpected S3 usage - check for large uploads or increased data transfer',
            'SERVICE': 'S3 service cost increase - review storage volume and request counts'
        }
    }
    
    service_causes = root_causes.get(service, {})
    return service_causes.get(dimension, f'Unexpected {service} cost increase in {dimension}')


def generate_recommendations(anomaly_details: Dict[str, Any], root_cause: str) -> List[str]:
    """
    Generate remediation recommendations.
    
    Args:
        anomaly_details: Detailed anomaly information
        root_cause: Identified root cause
        
    Returns:
        List of recommendation strings
    """
    service = anomaly_details.get('AnomalyServiceName', '')
    
    recommendations = []
    
    if 'EC2' in service:
        recommendations.extend([
            'Check for newly launched EC2 instances in the affected region',
            'Review CloudTrail for RunInstances events',
            'Verify instance types match intended configurations',
            'Check for instances running outside business hours (dev environments)',
            'Consider using Spot instances for non-critical workloads',
            'Review Auto Scaling group configurations'
        ])
    elif 'RDS' in service:
        recommendations.extend([
            'Check for newly created RDS instances',
            'Review DB instance classes and storage allocations',
            'Verify Multi-AZ deployments are necessary',
            'Check for unused or idle database instances',
            'Consider Reserved Instances for predictable workloads'
        ])
    elif 'Lambda' in service:
        recommendations.extend([
            'Review Lambda invocation metrics in CloudWatch',
            'Check for unexpected event source triggers',
            'Verify function timeout settings are appropriate',
            'Review function memory allocation',
            'Check for retry loops or duplicate invocations'
        ])
    elif 'S3' in service:
        recommendations.extend([
            'Review S3 storage metrics by bucket',
            'Check for large or unexpected data uploads',
            'Verify lifecycle policies are configured',
            'Review data transfer patterns',
            'Consider S3 Intelligent-Tiering for variable access patterns'
        ])
    
    # Add general recommendations
    recommendations.extend([
        f'Review Cost Explorer for detailed breakdown of {service} costs',
        'Set up budget alerts if not already configured',
        'Tag all resources for better cost allocation'
    ])
    
    return recommendations[:5]  # Return top 5 recommendations


def extract_instance_id(anomaly_details: Dict[str, Any]) -> str:
    """
    Extract instance ID from anomaly details if available.
    
    Args:
        anomaly_details: Detailed anomaly information
        
    Returns:
        Instance ID or empty string
    """
    # Implementation depends on anomaly structure
    # This is a placeholder for actual extraction logic
    return ''


def send_notification(investigation: Dict[str, Any], topic_arn: str) -> None:
    """
    Send notification with investigation results.
    
    Args:
        investigation: Investigation results dictionary
        topic_arn: SNS topic ARN to publish to
    """
    subject = f"[{investigation['severity']}] Cost Anomaly: {investigation['anomaly_name']} - ${investigation['total_impact']:.2f}"
    
    message = f"""
COST ANOMALY ALERT

Severity: {investigation['severity']}
Anomaly: {investigation['anomaly_name']}
Service: {investigation['affected_service']}
Impact: ${investigation['total_impact']:.2f}
Period: {investigation['start_date']} to {investigation['end_date']}

ROOT CAUSE:
{investigation['root_cause']}

RECOMMENDATIONS:
{chr(10).join(['• ' + rec for rec in investigation['recommendations']])}

ANOMALY ARN: {investigation['anomaly_arn']}

---
AWS Cost Anomaly Detection System
Generated at: {datetime.utcnow().isoformat()}
    """.strip()
    
    sns_client.publish(
        TopicArn=topic_arn,
        Subject=subject,
        Message=message
    )
    
    print(f"Notification sent to {topic_arn}")
```

### Lambda Function: Dev Instance Scheduler

```python
# lambda/dev-instance-scheduler.py
"""
Dev Instance Scheduler Lambda Function

Automatically stops development EC2 instances outside business hours
to reduce costs. Runs twice daily via EventBridge.
"""

import json
import os
import boto3
from datetime import datetime
from typing import Dict, Any, List

ec2_client = boto3.client('ec2')
sns_client = boto3.client('sns')

STOP_TIME = os.environ.get('STOP_TIME', '18:00')  # 6 PM UTC
START_TIME = os.environ.get('START_TIME', '08:00')  # 8 AM UTC


def lambda_handler(event: Dict[str, Any], context: Any) -> Dict[str, Any]:
    """
    Main Lambda handler for dev instance scheduling.
    
    Args:
        event: EventBridge event trigger
        context: Lambda context
        
    Returns:
        Dict with scheduling results
    """
    current_time = datetime.utcnow().strftime('%H:%M')
    
    # Determine action based on current time
    if current_time == STOP_TIME:
        action = 'stop'
    elif current_time == START_TIME:
        action = 'start'
    else:
        print(f"Current time {current_time} does not match schedule")
        return {"statusCode": 200, "body": "No action required"}
    
    # Get all dev instances
    dev_instances = get_dev_instances()
    
    if not dev_instances:
        print("No dev instances found")
        return {"statusCode": 200, "body": "No dev instances found"}
    
    # Perform action
    if action == 'stop':
        result = stop_instances(dev_instances)
    else:
        result = start_instances(dev_instances)
    
    print(f"{action.capitalize()} action completed: {result}")
    return {"statusCode": 200, "body": f"{len(result['instance_ids'])} instances {action}ped"}


def get_dev_instances() -> List[Dict[str, Any]]:
    """
    Get all EC2 instances tagged as development environment.
    
    Returns:
        List of instance dictionaries
    """
    response = ec2_client.describe_instances(
        Filters=[
            {'Name': 'tag:Environment', 'Values': ['development', 'dev']},
            {'Name': 'instance-state-name', 'Values': ['running', 'stopped']}
        ]
    )
    
    instances = []
    for reservation in response.get('Reservations', []):
        instances.extend(reservation.get('Instances', []))
    
    return instances


def stop_instances(instances: List[Dict[str, Any]]) -> Dict[str, Any]:
    """
    Stop running dev instances.
    
    Args:
        instances: List of instance dictionaries
        
    Returns:
        Dict with stopped instance IDs
    """
    running_instances = [
        i['InstanceId'] for i in instances 
        if i['State']['Name'] == 'running'
    ]
    
    if not running_instances:
        print("No running instances to stop")
        return {"instance_ids": [], "action": "stop"}
    
    ec2_client.stop_instances(InstanceIds=running_instances)
    
    print(f"Stopped {len(running_instances)} instances: {running_instances}")
    
    # Send notification
    send_notification('stop', running_instances)
    
    return {"instance_ids": running_instances, "action": "stop"}


def start_instances(instances: List[Dict[str, Any]]) -> Dict[str, Any]:
    """
    Start stopped dev instances.
    
    Args:
        instances: List of instance dictionaries
        
    Returns:
        Dict with started instance IDs
    """
    stopped_instances = [
        i['InstanceId'] for i in instances 
        if i['State']['Name'] == 'stopped'
    ]
    
    if not stopped_instances:
        print("No stopped instances to start")
        return {"instance_ids": [], "action": "start"}
    
    ec2_client.start_instances(InstanceIds=stopped_instances)
    
    print(f"Started {len(stopped_instances)} instances: {stopped_instances}")
    
    # Send notification
    send_notification('start', stopped_instances)
    
    return {"instance_ids": stopped_instances, "action": "start"}


def send_notification(action: str, instance_ids: List[str]) -> None:
    """
    Send notification about instance scheduling action.
    
    Args:
        action: 'stop' or 'start'
        instance_ids: List of affected instance IDs
    """
    subject = f"Dev Instances {action.capitalize()}d - {len(instance_ids)} instances"
    
    message = f"""
DEV INSTANCE SCHEDULING

Action: {action.upper()}
Count: {len(instance_ids)} instances
Time: {datetime.utcnow().isoformat()}

Instance IDs:
{chr(10).join(instance_ids)}

---
AWS Dev Instance Scheduler
    """.strip()
    
    # Publish to general cost alerts topic
    sns_client.publish(
        TopicArn=os.environ.get('SNS_TOPIC_GENERAL'),
        Subject=subject,
        Message=message
    )
```

---

## 💰 Cost Breakdown

**Monthly cost estimate for the monitoring system itself:**

| Component | Unit Cost | Quantity | Monthly Cost |
|-----------|-----------|----------|--------------|
| **Cost Anomaly Detection** | Free | Unlimited monitors | $0 |
| **AWS Budgets** | Free | Up to 20 budgets | $0 |
| **SNS (Email)** | Free for email | ~100 emails/month | $0 |
| **SNS (SMS)** | $0.00645/message | ~20 SMS/month | ~$0.13 |
| **Lambda (5 functions)** | $0.0000166667/GB-s | ~10M GB-s/month | ~$0.50 |
| **CloudWatch Dashboard** | $3.00/dashboard | 1 dashboard | $3.00 |
| **CloudWatch Logs** | $0.50/GB | ~0.5 GB | ~$0.25 |
| **EventBridge** | $1.00/million events | ~2000 events | ~$0.002 |
| **Total** | | | **~$3.88/month** |

### Potential Savings

| Optimization | Estimated Monthly Savings |
|--------------|---------------------------|
| Stop dev instances nights/weekends | 60-70% of dev EC2 costs (~$300-500) |
| Delete unused EBS volumes | $0.10/GB-month (~$20-50) |
| Rightsizing recommendations | 20-40% of EC2/RDS costs (~$200-800) |
| Savings Plans for consistent workloads | 30-50% of compute costs (~$500-1000) |
| **Total Potential Savings** | **~$1,000-2,350/month** |

*ROI: $3.88 investment → $1,000+ savings = 25,000%+ return*

---

## 🛠️ Troubleshooting Guide

### Budget Alerts Not Triggering

| Issue | Solution |
|-------|----------|
| Alert not received | Check SNS subscription is confirmed (check email for confirmation) |
| Threshold not met | Verify budget amount and threshold percentage |
| Cost data delayed | Cost data has 24-hour delay, wait for data to populate |

### Anomaly Detection Issues

| Issue | Solution |
|-------|----------|
| No anomalies detected | Wait 24-48 hours for baseline, ensure sufficient spend history |
| Too many false positives | Increase anomaly threshold, refine monitor dimensions |
| Missing expected anomalies | Check monitor specification filters match resources |

### Lambda Function Failures

| Issue | Solution |
|-------|----------|
| Timeout on cost report | Increase timeout to 300 seconds, cost queries can be slow |
| Permission denied | Verify IAM role has ce:*, budgets:*, SNS publish permissions |
| No instances stopped | Check instances have correct Environment tag (dev/development) |

### Cost Data Issues

| Issue | Solution |
|-------|----------|
| Cost Explorer empty | Enable Cost Explorer in Billing Console (takes 24 hours) |
| Tags not showing | Activate tags in Billing Console → Cost Allocation Tags |
| Forecast inaccurate | Forecasts improve with more historical data (3+ months) |

### CloudWatch Logs Insights Queries

```sql
-- Find Lambda errors
fields @timestamp, @message
| filter @message like /ERROR/
| sort @timestamp desc
| limit 100

-- Find cost anomaly investigations
fields @timestamp, @message
| filter @message like /anomaly/
| stats count() by bin(1h)
| sort @timestamp desc

-- Find instance scheduling actions
fields @timestamp, @message
| filter @message like /Stopped/ or @message like /Started/
| sort @timestamp desc
| limit 50
```

---

## 📖 Runbook: Cost Incident Response

### Level 1: Budget Alert (50-80% of budget)

**Action Required:** Awareness only

1. Review current spend in Cost Explorer
2. Verify spend is expected (new deployments, increased traffic)
3. No immediate action required

### Level 2: Budget Alert (100% of budget)

**Action Required:** Investigation within 24 hours

1. Review Cost Explorer by service and day
2. Identify top cost drivers
3. Check for anomalies in Cost Anomaly Detection
4. Verify with team if spend is expected
5. Adjust budget if growth is planned

### Level 3: Critical Alert (120%+ or anomaly >$500)

**Action Required:** Immediate investigation

1. Review anomaly notification details
2. Check CloudWatch for resource metrics
3. Run Cost Anomaly Investigator Lambda manually if needed
4. Identify root cause (new resources, misconfiguration, attack)
5. Take corrective action (stop resources, fix configuration)
6. Document incident and prevention measures

### Level 4: Monthly Review

**Action Required:** Monthly cost review meeting

1. Review monthly spend vs. budget by environment
2. Review top 10 services by cost
3. Review optimization recommendations
4. Plan rightsizing actions
5. Review Savings Plans coverage
6. Update budgets for next month

---

## 🎓 Learning Resources

- [AWS Budgets Documentation](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/budgets-managing-costs.html)
- [Cost Anomaly Detection Guide](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/manage-anomaly-detection.html)
- [Cost Explorer User Guide](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/ce-access.html)
- [AWS Well-Architected - Cost Optimization Pillar](https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/)
- [AWS Cost Management Best Practices](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/best-practices.html)

---

*Prompt Version: 1.0 | Last Updated: March 2026 | Author: AWS Prompt Guide*
