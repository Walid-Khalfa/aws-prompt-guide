# Right-Sizing Advisor for EC2 & RDS

## 📋 The Prompt

```
Create a production-ready, automated right-sizing advisor system for EC2 and RDS on AWS with the following specifications:

## Overview

Design a cost optimization system that:
1. Analyzes CloudWatch metrics for EC2 and RDS instances
2. Identifies underutilized and overprovisioned resources
3. Recommends optimal instance types based on usage patterns
4. Calculates potential cost savings
5. Provides automated rightsizing with approval workflow

## Data Collection

Configure metric collection with:
1. **CloudWatch Metrics** (14-day minimum, 30-day recommended):
   - EC2 CPU Utilization (Average, Maximum, Minimum)
   - EC2 Network In/Out
   - EC2 Disk Read/Write Operations
   - EC2 Memory Utilization (requires CloudWatch Agent)
   - RDS CPU Utilization
   - RDS Database Connections
   - RDS Read/Write IOPS
   - RDS Free Storage Space
   - RDS Read Replica Lag

2. **Collection Frequency**:
   - Standard metrics: 5-minute intervals
   - Detailed monitoring: 1-minute intervals (for critical workloads)
   - Memory metrics: 1-minute intervals (CloudWatch Agent)

3. **Data Aggregation**:
   - Calculate p50, p90, p95, p99 percentiles
   - Calculate daily/hourly patterns
   - Identify peak usage windows
   - Track trends over time

## Analysis Engine

Implement analysis logic for:
1. **EC2 Right-Sizing Rules**:
   - UNDERUTILIZED: CPU p95 < 20% for 14 consecutive days
   - IDLE: CPU p95 < 5% for 14 consecutive days
   - OVERPROVISIONED: Memory p95 < 30% for 14 consecutive days
   - OVERLOADED: CPU p95 > 80% for 7 consecutive days
   - NETWORK BOUND: Network utilization > 70% of instance limit

2. **RDS Right-Sizing Rules**:
   - UNDERUTILIZED: CPU p95 < 20% for 14 consecutive days
   - IDLE: CPU p95 < 5% for 14 consecutive days
   - OVERPROVISIONED: Connections p95 < 30% of max
   - OVERLOADED: CPU p95 > 80% for 7 consecutive days
   - IO BOUND: Read/Write IOPS > 80% of provisioned

3. **Instance Family Recommendations**:
   - General Purpose (M/T3): Balanced workloads
   - Compute Optimized (C): High CPU utilization
   - Memory Optimized (R/X): High memory utilization
   - Storage Optimized (I): High IOPS requirements
   - Burstable (T): Variable workloads with CPU credits

4. **Purchase Option Recommendations**:
   - On-Demand: Variable/unpredictable workloads
   - Savings Plans: Consistent baseline usage
   - Reserved Instances: Stable, predictable workloads
   - Spot Instances: Fault-tolerant, flexible workloads

## Recommendation Engine

Generate recommendations with:
1. **Current State Analysis**:
   - Instance type and family
   - Current hourly/monthly cost
   - Utilization metrics (CPU, memory, network, disk)
   - Usage patterns (peak hours, trends)

2. **Recommended State**:
   - Recommended instance type
   - Recommended hourly/monthly cost
   - Expected utilization after rightsizing
   - Confidence score (based on data quality)

3. **Savings Calculation**:
   - Monthly savings (current - recommended)
   - Annual projected savings
   - CO2 reduction estimate (optional)
   - ROI calculation (if automation implemented)

4. **Risk Assessment**:
   - Low risk: Utilization well below thresholds
   - Medium risk: Utilization near threshold boundaries
   - High risk: Insufficient data or variable patterns
   - Migration complexity (same family vs. different family)

## Automation Workflow

Implement automated rightsizing with:
1. **Approval Workflow**:
   - Low-risk recommendations: Auto-approve with notification
   - Medium-risk: Require manager approval (SNS/Email)
   - High-risk: Require architecture review

2. **Execution Steps**:
   - Create snapshot before changes (RDS)
   - Create AMI before changes (EC2)
   - Stop instance (if required for instance type change)
   - Modify instance type
   - Start instance
   - Run validation tests
   - Monitor for 24 hours post-change

3. **Rollback Plan**:
   - Automatic rollback if error rate increases > 50%
   - Automatic rollback if latency increases > 100%
   - Restore from snapshot/AMI if critical failure
   - Notification on rollback triggered

4. **Maintenance Window**:
   - Schedule changes during low-traffic periods
   - Respect RDS maintenance window settings
   - Coordinate with application teams

## Lambda Functions

Implement these Lambda functions:
1. **Metrics Collector**:
   - Runtime: Python 3.11
   - Memory: 512 MB
   - Timeout: 300 seconds
   - Fetch CloudWatch metrics for all instances
   - Store aggregated data in DynamoDB

2. **Rightsizing Analyzer**:
   - Runtime: Python 3.11
   - Memory: 512 MB
   - Timeout: 300 seconds
   - Apply analysis rules to metrics
   - Generate recommendations with savings

3. **Recommendation Publisher**:
   - Runtime: Python 3.11
   - Memory: 256 MB
   - Timeout: 60 seconds
   - Publish recommendations to SNS
   - Create tickets in Jira/ServiceNow (optional)

4. **Rightsizing Executor**:
   - Runtime: Python 3.11
   - Memory: 512 MB
   - Timeout: 300 seconds
   - Execute approved rightsizing changes
   - Create snapshots/AMIs before changes
   - Monitor post-change health

5. **Rollback Handler**:
   - Runtime: Python 3.11
   - Memory: 512 MB
   - Timeout: 300 seconds
   - Monitor post-change metrics
   - Trigger rollback if thresholds exceeded

## Data Model (DynamoDB)

Design DynamoDB tables:
1. **Metrics Table**:
   - PK: resource_id (e.g., i-1234567890abcdef0)
   - SK: metric_type#timestamp (e.g., CPU#2026-03-11T10:00:00Z)
   - Attributes:
     - resource_type (EC2 | RDS)
     - metric_name (CPUUtilization, MemoryUtilization, etc.)
     - value (N)
     - unit (Percent | Bytes | Count)
     - period (N) - seconds
     - collected_at (N) - Unix timestamp

2. **Recommendations Table**:
   - PK: recommendation_id (UUID)
   - SK: resource_id
   - Attributes:
     - resource_id (S)
     - resource_type (EC2 | RDS)
     - current_instance_type (S)
     - recommended_instance_type (S)
     - current_monthly_cost (N)
     - recommended_monthly_cost (N)
     - monthly_savings (N)
     - annual_savings (N)
     - cpu_utilization_p95 (N)
     - memory_utilization_p95 (N)
     - confidence_score (N) - 0-100
     - risk_level (LOW | MEDIUM | HIGH)
     - status (PENDING | APPROVED | REJECTED | COMPLETED | ROLLED_BACK)
     - created_at (N)
     - updated_at (N)
     - approved_by (S)
     - executed_at (N)
     - rollback_reason (S)

3. **Execution History Table**:
   - PK: execution_id (UUID)
   - SK: resource_id#timestamp
   - Attributes:
     - resource_id (S)
     - recommendation_id (S)
     - action (RIGHTSIZE | ROLLBACK)
     - from_instance_type (S)
     - to_instance_type (S)
     - status (SUCCESS | FAILED | ROLLED_BACK)
     - error_message (S)
     - snapshot_id (S)
     - ami_id (S)
     - executed_at (N)
     - execution_duration_ms (N)

## Security Configuration

Implement security best practices:
1. **IAM Roles**:
   - Least-privilege for Lambda functions
   - Separate roles for read-only analysis vs. execution
   - Resource-level permissions for EC2/RDS actions

2. **Encryption**:
   - DynamoDB encryption at rest
   - Lambda environment variable encryption
   - SNS message encryption (optional)

3. **Access Control**:
   - IAM policies for who can approve recommendations
   - Resource tags for which instances can be modified
   - CloudTrail logging of all rightsizing actions

## Observability

Implement comprehensive monitoring:
1. **CloudWatch Metrics**:
   - Recommendations generated (count)
   - Recommendations approved (count)
   - Recommendations executed (count)
   - Successful rightsizings (count)
   - Rollbacks triggered (count)
   - Total savings realized (USD)

2. **CloudWatch Alarms**:
   - Rightsizing execution failures > 10%
   - Rollback rate > 20%
   - Lambda function errors > 5%
   - Metrics collection failures > 0

3. **Dashboard**:
   - Total recommendations by status
   - Total savings (monthly, annual)
   - Top 10 savings opportunities
   - Execution success rate
   - Resources by risk level

4. **Logging**:
   - Structured JSON logging in all functions
   - Include: resource_id, recommendation_id, execution_id
   - Log level: INFO for production, DEBUG for dev
   - CloudWatch Logs retention: 90 days

## Deliverables

Provide the following in your response:

### 1. Architecture Diagram
Create an ASCII diagram showing:
- CloudWatch metrics collection
- Lambda functions (collector, analyzer, executor)
- DynamoDB tables (metrics, recommendations, history)
- SNS notifications
- EC2/RDS targets
- Approval workflow
- Rollback mechanism

### 2. Analysis Rules
Provide detailed analysis logic:
- EC2 right-sizing rules with thresholds
- RDS right-sizing rules with thresholds
- Instance family selection logic
- Purchase option recommendations

### 3. Terraform Configuration
Provide complete Infrastructure as Code:
- `dynamodb.tf` - All tables with GSIs
- `lambda.tf` - All Lambda functions, layers, permissions
- `iam.tf` - All IAM roles and policies
- `sns.tf` - Topics and subscriptions
- `events.tf` - EventBridge rules for scheduling
- `cloudwatch.tf` - Dashboards, alarms, metrics
- `variables.tf` - Input variables
- `outputs.tf` - Function names, table names, topic ARNs

### 4. Lambda Function Code
Provide Python 3.11 code for:
- `metrics-collector.py` - Fetch and aggregate CloudWatch metrics
- `rightsizing-analyzer.py` - Analyze metrics and generate recommendations
- `recommendation-publisher.py` - Send notifications
- `rightsizing-executor.py` - Execute approved changes
- `rollback-handler.py` - Monitor and rollback if needed
- Include structured logging, error handling, boto3 clients

### 5. Instance Type Mapping
Provide mapping logic:
- EC2 instance type families and generations
- RDS instance classes and generations
- Equivalent instance types across families
- Cost comparison data (per region)

### 6. Approval Workflow
Provide:
- SNS notification templates
- Approval Lambda function (if using SNS replies)
- Step Functions workflow for approval process (optional)
- Manual approval instructions (Console/CLI)

### 7. Execution Playbook
Document:
- Pre-execution checklist
- Step-by-step execution for EC2
- Step-by-step execution for RDS
- Post-execution validation
- Rollback procedures

### 8. Cost Savings Calculator
Provide:
- Pricing lookup logic (AWS Price List API)
- Monthly/annual savings calculation
- ROI calculation including implementation time
- CO2 reduction estimate (optional)

### 9. Operational Runbook
Document:
- How to review recommendations
- How to approve/reject recommendations
- How to execute rightsizing manually
- How to investigate failed executions
- How to adjust analysis thresholds
- CloudWatch Logs Insights queries

### 10. Cost Breakdown
Estimate costs for:
- Lambda functions (invocations, duration)
- DynamoDB (reads, writes, storage)
- CloudWatch (metrics, logs)
- SNS (notifications)
- Total monthly cost for analyzing 100 EC2 + 20 RDS

### 11. Troubleshooting Guide
Common issues and solutions:
- Metrics not being collected
- Recommendations not generated
- Rightsizing execution failures
- Rollback triggered unexpectedly
- Permission denied errors

## Best Practices to Follow

1. **Analysis**:
   - Use minimum 14 days of metrics
   - Consider business cycles (weekly, monthly)
   - Account for seasonality
   - Include memory metrics (not just CPU)

2. **Safety**:
   - Always create snapshot/AMI before changes
   - Start with low-risk recommendations
   - Monitor closely for 24 hours post-change
   - Have rollback plan ready

3. **Automation**:
   - Auto-approve only low-risk changes
   - Require approval for production resources
   - Schedule during maintenance windows
   - Notify stakeholders before/after

4. **Continuous Improvement**:
   - Track accuracy of recommendations
   - Adjust thresholds based on outcomes
   - Learn from rollback reasons
   - Share savings with teams

## Output Format

Structure your response with clear headings. Use code blocks with language specifiers (json, hcl, py, yaml). Include comments explaining key decisions. Provide copy-paste ready configurations.
```

---

## 📖 Context & Documentation

### Prerequisites

Before using this prompt, ensure you have:

| Requirement | Details |
|-------------|---------|
| **AWS Account** | Active AWS account with EC2, RDS, CloudWatch, DynamoDB permissions |
| **AWS CLI** | Version 2.x installed and configured |
| **Terraform** | Version 1.5+ installed |
| **Python 3.11** | For Lambda function development |
| **CloudWatch Agent** | Installed on EC2 instances for memory metrics (optional but recommended) |
| **IAM Permissions** | `ec2:*`, `rds:*`, `cloudwatch:*`, `dynamodb:*`, `sns:*`, `lambda:*`, `iam:*` |

### Use Case

**Who is this for?**
- **FinOps Teams**: Optimizing cloud spend across organization
- **DevOps Engineers**: Right-sizing infrastructure for cost efficiency
- **Engineering Managers**: Tracking and realizing cost savings
- **Cloud Architects**: Ensuring resources match workload requirements

**What problem does this solve?**
- Eliminates manual analysis of instance utilization
- Provides data-driven rightsizing recommendations
- Automates safe execution of rightsizing changes
- Tracks realized savings over time
- Saves engineering time (typically 2-3 days per analysis cycle)

### Expected Outcome

After using this prompt, developers will have:

✅ Automated right-sizing advisor for EC2 and RDS
✅ CloudWatch metrics analysis with percentile calculations
✅ Data-driven recommendations with confidence scores
✅ Approval workflow for safe execution
✅ Automated rightsizing with snapshot/AMI backup
✅ Rollback mechanism for failed changes
✅ Savings tracking and reporting
✅ Complete Terraform code for all resources
✅ Operational runbook for cost optimization

### Troubleshooting Tips

| Issue | Solution |
|-------|----------|
| **Metrics not being collected** | Check CloudWatch Agent is running, verify IAM permissions for GetMetricData |
| **No recommendations generated** | Verify instances have 14+ days of metrics, check analysis thresholds |
| **Rightsizing execution fails** | Check IAM role has ec2:ModifyInstanceAttribute/rds:ModifyDBInstance permissions |
| **Rollback triggered** | Review CloudWatch Logs for error, check post-change metrics |
| **Memory metrics missing** | Install CloudWatch Agent on EC2 instances, verify agent configuration |
| **Permission denied on snapshot** | Verify IAM role has ec2:CreateSnapshot/rds:CreateDBSnapshot permissions |

---

## 🏗️ AWS Services & Best Practices

### AWS Services Utilized

| Service | Purpose |
|---------|---------|
| **Amazon CloudWatch** | Metrics collection, alarms, dashboards |
| **AWS Lambda** | Analysis, execution, rollback functions |
| **Amazon DynamoDB** | Metrics storage, recommendations, execution history |
| **Amazon SNS** | Notifications for recommendations and approvals |
| **Amazon EC2** | Target instances for rightsizing |
| **Amazon RDS** | Target databases for rightsizing |
| **AWS EventBridge** | Scheduled execution of analysis |
| **AWS IAM** | Least-privilege access control |
| **AWS CloudTrail** | Audit logging of all changes |
| **AWS Systems Manager** | Optional: CloudWatch Agent management |

### AWS Well-Architected Framework Alignment

| Pillar | Implementation |
|--------|----------------|
| **Operational Excellence** | Automated analysis, approval workflows, runbooks |
| **Security** | Least-privilege IAM, encryption, audit logging |
| **Reliability** | Snapshots/AMIs before changes, rollback mechanism |
| **Performance Efficiency** | Right-sized instances match workload requirements |
| **Cost Optimization** | Automated rightsizing, savings tracking, purchase recommendations |

### Right-Sizing Patterns

| Pattern | Use Case | Implementation |
|---------|----------|----------------|
| **Scale Down** | Underutilized resources | Reduce instance size when CPU p95 < 20% |
| **Scale Up** | Overloaded resources | Increase instance size when CPU p95 > 80% |
| **Change Family** | Different workload profile | Move from M to R (memory-intensive) or C (compute-intensive) |
| **Purchase Option** | Stable workloads | Recommend Savings Plans or Reserved Instances |

---

## 📝 Example: Complete Right-Sizing Advisor

Here's a complete example generated from this prompt:

### Scenario
Organization with 100 EC2 instances and 20 RDS databases:
- Mixed environments (dev, staging, production)
- 30-day CloudWatch metrics history
- Target: 30% cost reduction through rightsizing
- Safety: Snapshots before all changes, auto-rollback on issues

### Architecture Diagram (ASCII)

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                         Right-Sizing Advisor Architecture                        │
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                         Data Collection                                  │   │
│  │                                                                          │   │
│  │  ┌──────────────┐         ┌──────────────┐                              │   │
│  │  │     EC2      │         │     RDS      │                              │   │
│  │  │  Instances   │         │   Databases  │                              │   │
│  │  │              │         │              │                              │   │
│  │  │ - CPU Util   │         │ - CPU Util   │                              │   │
│  │  │ - Memory     │         │ - Connections│                              │   │
│  │  │ - Network    │         │ - IOPS       │                              │   │
│  │  │ - Disk I/O   │         │ - Free Space │                              │   │
│  │  └──────┬───────┘         └──────┬───────┘                              │   │
│  │         │                        │                                      │   │
│  │         └───────────┬────────────┘                                      │   │
│  │                     │                                                   │   │
│  │                     ▼                                                   │   │
│  │         ┌───────────────────────┐                                       │   │
│  │         │   Amazon CloudWatch   │                                       │   │
│  │         │   (14-30 day metrics) │                                       │   │
│  │         └───────────┬───────────┘                                       │   │
│  └─────────────────────┼───────────────────────────────────────────────────┘   │
│                        │                                                       │
│                        │ GetMetricData                                         │
│                        ▼                                                       │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                         Analysis Engine                                  │   │
│  │                                                                          │   │
│  │  ┌─────────────────────────────────────────────────────────────────┐    │   │
│  │  │              Metrics Collector Lambda                            │    │   │
│  │  │  - Fetch metrics from CloudWatch                                 │    │   │
│  │  │  - Calculate p50, p90, p95, p99                                  │    │   │
│  │  │  - Store in DynamoDB Metrics table                               │    │   │
│  │  └─────────────────────────────────────────────────────────────────┘    │   │
│  │                              │                                           │   │
│  │                              ▼                                           │   │
│  │  ┌─────────────────────────────────────────────────────────────────┐    │   │
│  │  │              Rightsizing Analyzer Lambda                         │    │   │
│  │  │  - Apply analysis rules                                          │    │   │
│  │  │  - Generate recommendations                                      │    │   │
│  │  │  - Calculate savings                                             │    │   │
│  │  │  - Assign risk levels                                            │    │   │
│  │  └─────────────────────────────────────────────────────────────────┘    │   │
│  │                              │                                           │   │
│  │                              ▼                                           │   │
│  │  ┌─────────────────────────────────────────────────────────────────┐    │   │
│  │  │              Recommendation Publisher Lambda                     │    │   │
│  │  │  - Send SNS notifications                                        │    │   │
│  │  │  - Create tickets (optional)                                     │    │   │
│  │  └─────────────────────────────────────────────────────────────────┘    │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                        │                                                       │
│                        ▼                                                       │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                         DynamoDB Tables                                  │   │
│  │                                                                          │   │
│  │  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐         │   │
│  │  │    Metrics      │  │  Recommendations│  │  Execution      │         │   │
│  │  │    Table        │  │    Table        │  │  History Table  │         │   │
│  │  │                 │  │                 │  │                 │         │   │
│  │  │ - resource_id   │  │ - recommendation│  │ - execution_id  │         │   │
│  │  │ - metric_type   │  │ - resource_id   │  │ - resource_id   │         │   │
│  │  │ - value         │  │ - current_type  │  │ - action        │         │   │
│  │  │ - timestamp     │  │ - recommended   │  │ - status        │         │   │
│  │  │                 │  │ - savings       │  │ - snapshot_id   │         │   │
│  │  │                 │  │ - risk_level    │  │ - executed_at   │         │   │
│  │  │                 │  │ - status        │  │                 │         │   │
│  │  └─────────────────┘  └─────────────────┘  └─────────────────┘         │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                        │                                                       │
│                        ▼                                                       │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                         Approval Workflow                                │   │
│  │                                                                          │   │
│  │         ┌──────────────┐                                                │   │
│  │         │  SNS Topic   │                                                │   │
│  │         │  (Alerts)    │                                                │   │
│  │         └──────┬───────┘                                                │   │
│  │                │                                                        │   │
│  │    ┌───────────┼───────────┐                                           │   │
│  │    │           │           │                                           │   │
│  │    ▼           ▼           ▼                                           │   │
│  │ ┌──────┐  ┌────────┐  ┌────────┐                                     │   │
│  │ │ Email│  │  Slack │  │  SMS   │                                     │   │
│  │ └──────┘  └────────┘  └────────┘                                     │   │
│  │                                                                        │   │
│  │  Approval Levels:                                                      │   │
│  │  - LOW risk: Auto-approve, notify                                      │   │
│  │  - MEDIUM risk: Manager approval required                              │   │
│  │  - HIGH risk: Architecture review required                             │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                        │                                                       │
│                        ▼                                                       │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                         Execution Engine                                 │   │
│  │                                                                          │   │
│  │  ┌─────────────────────────────────────────────────────────────────┐    │   │
│  │  │              Rightsizing Executor Lambda                         │    │   │
│  │  │                                                                  │    │   │
│  │  │  For EC2:                           For RDS:                     │    │   │
│  │  │  1. Create AMI/Snapshot             1. Create DB Snapshot        │    │   │
│  │  │  2. Stop instance                   2. Modify DB instance        │    │   │
│  │  │  3. Modify instance type            3. Apply immediately         │    │   │
│  │  │  4. Start instance                  4. Monitor failover          │    │   │
│  │  │  5. Validate health                 5. Validate connections      │    │   │
│  │  │  6. Monitor 24 hours                6. Monitor 24 hours          │    │   │
│  │  └─────────────────────────────────────────────────────────────────┘    │   │
│  │                              │                                           │   │
│  │                              ▼                                           │   │
│  │  ┌─────────────────────────────────────────────────────────────────┐    │   │
│  │  │              Rollback Handler Lambda                             │    │   │
│  │  │  - Monitor post-change metrics                                   │    │   │
│  │  │  - Trigger rollback if:                                          │    │   │
│  │  │    * Error rate increases > 50%                                  │    │   │
│  │  │    * Latency increases > 100%                                    │    │   │
│  │  │    * CPU > 90% for 1 hour                                        │    │   │
│  │  │  - Restore from snapshot/AMI                                     │    │   │
│  │  └─────────────────────────────────────────────────────────────────┘    │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                        │                                                       │
│                        ▼                                                       │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                         Monitoring & Reporting                           │   │
│  │                                                                          │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                  │   │
│  │  │  CloudWatch  │  │  CloudWatch  │  │     SNS      │                  │   │
│  │  │  Dashboard   │  │   Alarms     │  │  Reports     │                  │   │
│  │  │              │  │              │  │              │                  │   │
│  │  │ - Recommendations              │  │ - Execution                      │   │
│  │  │ - Savings                      │  │   failures                       │   │
│  │  │ - Execution rate               │  │ - Rollback                       │   │
│  │  │ - Success rate                 │  │   rate                           │   │
│  │  └──────────────┘  └──────────────┘  └──────────────┘                  │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### Analysis Rules (Python)

```python
# Analysis rules for EC2 right-sizing

EC2_RIGHTSIZING_RULES = {
    'IDLE': {
        'condition': lambda m: m['cpu_p95'] < 5,
        'days_required': 14,
        'recommendation': 'Consider stopping or terminating',
        'risk_level': 'LOW',
        'savings_potential': '100%'
    },
    'UNDERUTILIZED': {
        'condition': lambda m: m['cpu_p95'] < 20,
        'days_required': 14,
        'recommendation': 'Downsize to smaller instance',
        'risk_level': 'LOW',
        'savings_potential': '50-70%'
    },
    'OPTIMIZED': {
        'condition': lambda m: 20 <= m['cpu_p95'] <= 60,
        'days_required': 0,
        'recommendation': 'No change needed',
        'risk_level': 'NONE',
        'savings_potential': '0%'
    },
    'HIGH_UTILIZATION': {
        'condition': lambda m: 60 < m['cpu_p95'] < 80,
        'days_required': 7,
        'recommendation': 'Monitor closely, consider upsizing',
        'risk_level': 'MEDIUM',
        'savings_potential': 'Negative (may need larger instance)'
    },
    'OVERLOADED': {
        'condition': lambda m: m['cpu_p95'] >= 80,
        'days_required': 7,
        'recommendation': 'Upsize to larger instance',
        'risk_level': 'HIGH',
        'savings_potential': 'Negative (performance improvement priority)'
    }
}

# Instance type mapping for recommendations
INSTANCE_DOWNSIZE_MAP = {
    'm5.4xlarge': 'm5.2xlarge',
    'm5.2xlarge': 'm5.xlarge',
    'm5.xlarge': 'm5.large',
    'm5.large': 'm5.medium',
    'm5.medium': 't3.large',
    't3.2xlarge': 't3.xlarge',
    't3.xlarge': 't3.large',
    't3.large': 't3.medium',
    't3.medium': 't3.small',
    'r5.4xlarge': 'r5.2xlarge',
    'r5.2xlarge': 'r5.xlarge',
    'r5.xlarge': 'r5.large',
    'c5.4xlarge': 'c5.2xlarge',
    'c5.2xlarge': 'c5.xlarge',
    'c5.xlarge': 'c5.large',
}

INSTANCE_UPSIZE_MAP = {
    'm5.medium': 'm5.large',
    'm5.large': 'm5.xlarge',
    'm5.xlarge': 'm5.2xlarge',
    'm5.2xlarge': 'm5.4xlarge',
    't3.small': 't3.medium',
    't3.medium': 't3.large',
    't3.large': 't3.xlarge',
    't3.xlarge': 't3.2xlarge',
    'r5.large': 'r5.xlarge',
    'r5.xlarge': 'r5.2xlarge',
    'c5.large': 'c5.xlarge',
    'c5.xlarge': 'c5.2xlarge',
}

# Family change recommendations based on workload profile
FAMILY_CHANGE_RULES = {
    'MEMORY_INTENSIVE': {
        'condition': lambda m: m['memory_p95'] > 70 and m['cpu_p95'] < 40,
        'current_families': ['m5', 't3'],
        'recommended_families': ['r5', 'x1e'],
        'reason': 'High memory utilization with low CPU - switch to memory-optimized'
    },
    'COMPUTE_INTENSIVE': {
        'condition': lambda m: m['cpu_p95'] > 70 and m.get('memory_p95', 0) < 40,
        'current_families': ['m5', 'r5'],
        'recommended_families': ['c5', 'c6i'],
        'reason': 'High CPU utilization with low memory - switch to compute-optimized'
    },
    'IO_INTENSIVE': {
        'condition': lambda m: m.get('disk_read_ops_p95', 0) > 10000 or m.get('disk_write_ops_p95', 0) > 10000,
        'current_families': ['m5', 't3'],
        'recommended_families': ['i3', 'i4i'],
        'reason': 'High disk I/O - switch to storage-optimized with NVMe'
    }
}
```

### Terraform Configuration (Key Resources)

```hcl
# =============================================================================
# DynamoDB Tables
# =============================================================================

# Metrics Table
resource "aws_dynamodb_table" "metrics" {
  name           = "${var.environment}-rightsizing-metrics"
  billing_mode   = "PAY_PER_REQUEST"
  hash_key       = "resource_id"
  range_key      = "sort_key"

  attribute {
    name = "resource_id"
    type = "S"
  }

  attribute {
    name = "sort_key"
    type = "S"
  }

  attribute {
    name = "resource_type"
    type = "S"
  }

  attribute {
    name = "collected_at"
    type = "N"
  }

  global_secondary_index {
    name            = "ResourceTypeIndex"
    hash_key        = "resource_type"
    range_key       = "collected_at"
    projection_type = "ALL"
  }

  ttl {
    attribute_name = "ttl"
    enabled        = true
  }

  point_in_time_recovery {
    enabled = true
  }

  tags = {
    Name        = "${var.environment}-rightsizing-metrics"
    Environment = var.environment
  }
}

# Recommendations Table
resource "aws_dynamodb_table" "recommendations" {
  name           = "${var.environment}-rightsizing-recommendations"
  billing_mode   = "PAY_PER_REQUEST"
  hash_key       = "recommendation_id"
  range_key      = "resource_id"

  attribute {
    name = "recommendation_id"
    type = "S"
  }

  attribute {
    name = "resource_id"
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
    range_key       = "created_at"
    projection_type = "ALL"
  }

  global_secondary_index {
    name            = "ResourceIndex"
    hash_key        = "resource_id"
    projection_type = "ALL"
  }

  ttl {
    attribute_name = "ttl"
    enabled        = true
  }

  tags = {
    Name        = "${var.environment}-rightsizing-recommendations"
    Environment = var.environment
  }
}

# Execution History Table
resource "aws_dynamodb_table" "execution_history" {
  name           = "${var.environment}-rightsizing-execution-history"
  billing_mode   = "PAY_PER_REQUEST"
  hash_key       = "execution_id"
  range_key      = "sort_key"

  attribute {
    name = "execution_id"
    type = "S"
  }

  attribute {
    name = "sort_key"
    type = "S"
  }

  attribute {
    name = "resource_id"
    type = "S"
  }

  global_secondary_index {
    name            = "ResourceIndex"
    hash_key        = "resource_id"
    projection_type = "ALL"
  }

  tags = {
    Name        = "${var.environment}-rightsizing-execution-history"
    Environment = var.environment
  }
}

# =============================================================================
# Lambda Functions
# =============================================================================

# IAM Role for Lambda Functions
resource "aws_iam_role" "rightsizing_lambda" {
  name = "${var.environment}-rightsizing-lambda-role"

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
}

resource "aws_iam_role_policy" "rightsizing_lambda" {
  name = "${var.environment}-rightsizing-lambda-policy"
  role = aws_iam_role.rightsizing_lambda.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = [
          "logs:CreateLogGroup",
          "logs:CreateLogStream",
          "logs:PutLogEvents"
        ]
        Resource = "arn:aws:logs:*:*:*"
      },
      {
        Effect = "Allow"
        Action = [
          "cloudwatch:GetMetricData",
          "cloudwatch:GetMetricStatistics",
          "cloudwatch:ListMetrics"
        ]
        Resource = "*"
      },
      {
        Effect = "Allow"
        Action = [
          "dynamodb:GetItem",
          "dynamodb:PutItem",
          "dynamodb:UpdateItem",
          "dynamodb:DeleteItem",
          "dynamodb:Query",
          "dynamodb:Scan"
        ]
        Resource = [
          aws_dynamodb_table.metrics.arn,
          aws_dynamodb_table.recommendations.arn,
          aws_dynamodb_table.execution_history.arn,
          "${aws_dynamodb_table.metrics.arn}/index/*",
          "${aws_dynamodb_table.recommendations.arn}/index/*",
          "${aws_dynamodb_table.execution_history.arn}/index/*"
        ]
      },
      {
        Effect = "Allow"
        Action = [
          "ec2:DescribeInstances",
          "ec2:ModifyInstanceAttribute",
          "ec2:StopInstances",
          "ec2:StartInstances",
          "ec2:CreateSnapshot",
          "rds:DescribeDBInstances",
          "rds:ModifyDBInstance",
          "rds:CreateDBSnapshot",
          "rds:StopDBInstance",
          "rds:StartDBInstance"
        ]
        Resource = "*"
      },
      {
        Effect = "Allow"
        Action = [
          "sns:Publish"
        ]
        Resource = [
          aws_sns_topic.recommendations.arn,
          aws_sns_topic.approvals.arn
        ]
      },
      {
        Effect = "Allow"
        Action = [
          "pricing:GetProducts"
        ]
        Resource = "*"
      }
    ]
  })
}

# Metrics Collector Lambda
resource "aws_lambda_function" "metrics_collector" {
  filename         = "lambda/metrics-collector.zip"
  function_name    = "${var.environment}-rightsizing-metrics-collector"
  role            = aws_iam_role.rightsizing_lambda.arn
  handler         = "metrics-collector.lambda_handler"
  runtime         = "python3.11"
  timeout         = 300
  memory_size     = 512

  environment {
    variables = {
      ENVIRONMENT        = var.environment
      METRICS_TABLE      = aws_dynamodb_table.metrics.name
      DAYS_OF_METRICS    = "30"
    }
  }

  tags = {
    Name        = "${var.environment}-metrics-collector"
    Environment = var.environment
  }
}

# Rightsizing Analyzer Lambda
resource "aws_lambda_function" "rightsizing_analyzer" {
  filename         = "lambda/rightsizing-analyzer.zip"
  function_name    = "${var.environment}-rightsizing-analyzer"
  role            = aws_iam_role.rightsizing_lambda.arn
  handler         = "rightsizing-analyzer.lambda_handler"
  runtime         = "python3.11"
  timeout         = 300
  memory_size     = 512

  environment {
    variables = {
      ENVIRONMENT           = var.environment
      METRICS_TABLE         = aws_dynamodb_table.metrics.name
      RECOMMENDATIONS_TABLE = aws_dynamodb_table.recommendations.name
      SNS_TOPIC_ARN         = aws_sns_topic.recommendations.arn
      CPU_IDLE_THRESHOLD    = "5"
      CPU_UNDERUTILIZED_THRESHOLD = "20"
      CPU_OVERLOADED_THRESHOLD = "80"
    }
  }

  tags = {
    Name        = "${var.environment}-rightsizing-analyzer"
    Environment = var.environment
  }
}

# Rightsizing Executor Lambda
resource "aws_lambda_function" "rightsizing_executor" {
  filename         = "lambda/rightsizing-executor.zip"
  function_name    = "${var.environment}-rightsizing-executor"
  role            = aws_iam_role.rightsizing_lambda.arn
  handler         = "rightsizing-executor.lambda_handler"
  runtime         = "python3.11"
  timeout         = 300
  memory_size     = 512

  environment {
    variables = {
      ENVIRONMENT           = var.environment
      RECOMMENDATIONS_TABLE = aws_dynamodb_table.recommendations.name
      EXECUTION_HISTORY_TABLE = aws_dynamodb_table.execution_history.name
      SNS_TOPIC_ARN         = aws_sns_topic.approvals.arn
    }
  }

  tags = {
    Name        = "${var.environment}-rightsizing-executor"
    Environment = var.environment
  }
}

# Rollback Handler Lambda
resource "aws_lambda_function" "rollback_handler" {
  filename         = "lambda/rollback-handler.zip"
  function_name    = "${var.environment}-rightsizing-rollback-handler"
  role            = aws_iam_role.rightsizing_lambda.arn
  handler         = "rollback-handler.lambda_handler"
  runtime         = "python3.11"
  timeout         = 300
  memory_size     = 512

  environment {
    variables = {
      ENVIRONMENT           = var.environment
      EXECUTION_HISTORY_TABLE = aws_dynamodb_table.execution_history.name
      METRICS_TABLE         = aws_dynamodb_table.metrics.name
      SNS_TOPIC_ARN         = aws_sns_topic.approvals.arn
      ERROR_RATE_THRESHOLD  = "50"
      LATENCY_THRESHOLD     = "100"
    }
  }

  tags = {
    Name        = "${var.environment}-rollback-handler"
    Environment = var.environment
  }
}

# =============================================================================
# EventBridge Rules (Scheduling)
# =============================================================================

# Run metrics collector daily
resource "aws_cloudwatch_event_rule" "metrics_collection" {
  name                = "${var.environment}-rightsizing-metrics-collection"
  schedule_expression = "rate(1 day)"
}

resource "aws_cloudwatch_event_target" "metrics_collector_target" {
  rule      = aws_cloudwatch_event_rule.metrics_collection.name
  target_id = "MetricsCollectorLambda"
  arn       = aws_lambda_function.metrics_collector.arn
}

# Run analyzer weekly
resource "aws_cloudwatch_event_rule" "rightsizing_analysis" {
  name                = "${var.environment}-rightsizing-analysis"
  schedule_expression = "cron(0 9 ? * MON *)"  # Every Monday at 9 AM UTC
}

resource "aws_cloudwatch_event_target" "rightsizing_analyzer_target" {
  rule      = aws_cloudwatch_event_rule.rightsizing_analysis.name
  target_id = "RightsizingAnalyzerLambda"
  arn       = aws_lambda_function.rightsizing_analyzer.arn
}

# =============================================================================
# SNS Topics
# =============================================================================

resource "aws_sns_topic" "recommendations" {
  name = "${var.environment}-rightsizing-recommendations"

  tags = {
    Name        = "${var.environment}-rightsizing-recommendations"
    Environment = var.environment
  }
}

resource "aws_sns_topic" "approvals" {
  name = "${var.environment}-rightsizing-approvals"

  tags = {
    Name        = "${var.environment}-rightsizing-approvals"
    Environment = var.environment
  }
}

resource "aws_sns_topic_subscription" "recommendations_email" {
  topic_arn = aws_sns_topic.recommendations.arn
  protocol  = "email"
  endpoint  = var.alert_email
}

resource "aws_sns_topic_subscription" "approvals_email" {
  topic_arn = aws_sns_topic.approvals.arn
  protocol  = "email"
  endpoint  = var.approval_email
}

# =============================================================================
# CloudWatch Dashboard
# =============================================================================

resource "aws_cloudwatch_dashboard" "rightsizing" {
  dashboard_name = "${var.environment}-rightsizing-dashboard"

  dashboard_body = jsonencode({
    widgets = [
      {
        type   = "text"
        x      = 0
        y      = 0
        width  = 24
        height = 1
        properties = {
          markdown = "# Right-Sizing Advisor\n\nCost optimization through automated instance rightsizing"
        }
      },
      {
        type   = "metric"
        x      = 0
        y      = 1
        width  = 8
        height = 6
        properties = {
          title  = "Recommendations by Status"
          region = var.aws_region
          metrics = [
            [var.environment, "recommendations_pending", "Environment", var.environment],
            [".", "recommendations_approved", ".", "."],
            [".", "recommendations_completed", ".", "."],
            [".", "recommendations_rejected", ".", "."]
          ]
          period = 86400
          stat   = "Sum"
          view   = "timeSeries"
        }
      },
      {
        type   = "metric"
        x      = 8
        y      = 1
        width  = 8
        height = 6
        properties = {
          title  = "Monthly Savings (USD)"
          region = var.aws_region
          metrics = [
            [var.environment, "monthly_savings", "Environment", var.environment],
            [".", "annual_savings", ".", "."]
          ]
          period = 604800
          stat   = "Sum"
          view   = "timeSeries"
        }
      },
      {
        type   = "metric"
        x      = 16
        y      = 1
        width  = 8
        height = 6
        properties = {
          title  = "Execution Success Rate"
          region = var.aws_region
          metrics = [
            [var.environment, "executions_successful", "Environment", var.environment],
            [".", "executions_failed", ".", "."],
            [".", "rollbacks_triggered", ".", "."]
          ]
          period = 604800
          stat   = "Sum"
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

variable "environment" {
  description = "Environment name"
  type        = string
  default     = "production"
}

variable "alert_email" {
  description = "Email address for recommendations alerts"
  type        = string
}

variable "approval_email" {
  description = "Email address for approval requests"
  type        = string
}

# =============================================================================
# Outputs
# =============================================================================

output "lambda_function_names" {
  description = "Names of Lambda functions"
  value = {
    metrics_collector   = aws_lambda_function.metrics_collector.function_name
    analyzer            = aws_lambda_function.rightsizing_analyzer.function_name
    executor            = aws_lambda_function.rightsizing_executor.function_name
    rollback_handler    = aws_lambda_function.rollback_handler.function_name
  }
}

output "dynamodb_tables" {
  description = "Names of DynamoDB tables"
  value = {
    metrics          = aws_dynamodb_table.metrics.name
    recommendations  = aws_dynamodb_table.recommendations.name
    execution_history = aws_dynamodb_table.execution_history.name
  }
}

output "sns_topic_arns" {
  description = "ARNs of SNS topics"
  value = {
    recommendations = aws_sns_topic.recommendations.arn
    approvals       = aws_sns_topic.approvals.arn
  }
}

output "dashboard_name" {
  description = "Name of CloudWatch dashboard"
  value       = aws_cloudwatch_dashboard.rightsizing.dashboard_name
}
```

---

## 💰 Cost Breakdown

**Monthly cost estimate for 100 EC2 + 20 RDS:**

| Component | Unit Cost | Quantity | Monthly Cost |
|-----------|-----------|----------|--------------|
| **Lambda (Metrics Collector)** | $0.0000166667/GB-s | Daily run, 512MB, 300s | ~$0.25 |
| **Lambda (Analyzer)** | $0.0000166667/GB-s | Weekly run, 512MB, 300s | ~$0.05 |
| **Lambda (Executor)** | $0.0000166667/GB-s | ~20 executions/month, 512MB, 300s | ~$0.50 |
| **Lambda (Rollback)** | $0.0000166667/GB-s | Rare, 512MB, 300s | ~$0.05 |
| **DynamoDB** | $1.25/million writes, $0.25/million reads | ~5M writes, ~1M reads | ~$6.50 |
| **DynamoDB Storage** | $0.25/GB-month | ~2 GB | ~$0.50 |
| **CloudWatch** | Custom metrics + logs | ~10 metrics + ~1 GB logs | ~$5.00 |
| **SNS** | Free for email | ~100 emails | ~$0 |
| **CloudTrail** | Free (management events) | - | ~$0 |
| **Total** | | | **~$12.85/month** |

### Potential Savings Example

| Scenario | Current | After Right-Sizing | Monthly Savings |
|----------|---------|-------------------|-----------------|
| 10 idle EC2 (m5.xlarge) | $140.16 each | $0 (terminated) | $1,401.60 |
| 20 underutilized EC2 (m5.2xlarge → m5.large) | $280.32 each | $70.08 each | $4,204.80 |
| 5 underutilized RDS (db.r5.2xlarge → db.r5.large) | $731.09 each | $182.77 each | $2,741.60 |
| **Total Potential Savings** | | | **~$8,348/month** |

*ROI: $12.85 investment → $8,348 savings = 64,800%+ return*

---

## 🛠️ Troubleshooting Guide

### Metrics Collection Issues

| Issue | Solution |
|-------|----------|
| No metrics in DynamoDB | Check CloudWatch has 14+ days of data, verify Lambda has cloudwatch:GetMetricData permissions |
| Memory metrics missing | Install CloudWatch Agent on EC2, verify agent is sending metrics |
| RDS metrics incomplete | Ensure Enhanced Monitoring is enabled for detailed metrics |

### Analysis Issues

| Issue | Solution |
|-------|----------|
| No recommendations generated | Verify instances meet threshold criteria (CPU p95 < 20% for underutilized) |
| Wrong instance recommended | Check instance type mapping, verify family change rules |
| Savings calculation wrong | Verify pricing data is current for your region |

### Execution Issues

| Issue | Solution |
|-------|----------|
| "Access Denied" on modify | Verify IAM role has ec2:ModifyInstanceAttribute or rds:ModifyDBInstance |
| Snapshot creation fails | Check IAM has ec2:CreateSnapshot or rds:CreateDBSnapshot permissions |
| Instance won't stop | Check for termination protection, stop protection, or dependent resources |

### CloudWatch Logs Insights Queries

```sql
-- Find failed executions
fields @timestamp, @message
| filter @message like /ERROR/ or @message like /Failed/
| sort @timestamp desc
| limit 100

-- Find recommendations by savings
fields @timestamp, @message
| parse @message '"monthly_savings": *' as savings
| sort savings desc
| limit 50

-- Find rollbacks triggered
fields @timestamp, @message
| filter @message like /ROLLBACK/ or @message like /rollback/
| sort @timestamp desc
| limit 50

-- Find execution duration
fields @timestamp, @message, @duration
| parse @message '"execution_id": "*"' as execution_id
| stats avg(@duration) as avgDuration by execution_id
| sort avgDuration desc
```

---

## 🎓 Learning Resources

- [EC2 Right-Sizing Guide](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/identify-ec2-rightsizing.html)
- [RDS Right-Sizing Guide](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Recommendations.html)
- [CloudWatch GetMetricData API](https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetMetricData.html)
- [AWS Cost Optimization Pillar](https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/)
- [AWS Pricing API](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/price-list-api.html)

---

*Prompt Version: 1.0 | Last Updated: March 2026 | Author: AWS Prompt Guide*
