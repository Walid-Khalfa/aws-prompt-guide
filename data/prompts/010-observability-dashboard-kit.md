# Full-Stack Observability Dashboard Kit

## 📋 The Prompt

```
Create a production-ready, comprehensive observability dashboard kit for AWS applications with the following specifications:

## Overview

Design a complete observability solution that provides:
1. **Infrastructure Visibility** - EC2, RDS, Lambda, ECS, EKS health
2. **Application Performance** - Latency, errors, throughput, saturation
3. **Distributed Tracing** - End-to-end request tracing across services
4. **Log Aggregation** - Centralized logging with search and analysis
5. **Alerting** - Intelligent alerts with minimal noise
6. **Runbooks** - Actionable guidance for common incidents

## Dashboard Architecture

Design dashboards for these personas:
1. **Executive Dashboard**:
   - Overall system health (uptime %)
   - Customer-impacting incidents (count)
   - Cost vs. budget (monthly spend)
   - Key business metrics (orders, signups, etc.)
   - SLA/SLO compliance

2. **Operations Dashboard**:
   - Resource utilization (CPU, memory, disk, network)
   - Service health status (all services)
   - Active alarms (by severity)
   - Recent deployments
   - Error rates by service

3. **Application Performance Dashboard**:
   - Request latency (p50, p90, p95, p99)
   - Request count (RPS)
   - Error rate (4XX, 5XX)
   - Saturation (queue depth, connection pool)
   - Dependency health (downstream services)

4. **Infrastructure Dashboard**:
   - EC2 instance health (by ASG, by AZ)
   - RDS instance health (CPU, connections, storage)
   - Lambda function metrics (invocations, duration, errors)
   - ECS/EKS cluster health (CPU, memory, pod status)
   - Network metrics (VPC, ALB, NLB)

5. **Service-Specific Dashboards**:
   - Per-service latency, errors, throughput
   - Service dependencies map
   - Service-level SLOs
   - Recent changes (deployments, config)

## CloudWatch Dashboards

Create CloudWatch dashboards with:
1. **Widget Types**:
   - Line graphs for time-series metrics
   - Number widgets for KPIs
   - Stacked area for error breakdown
   - Heat maps for latency distribution
   - Text widgets for annotations

2. **Key Metrics**:
   - Application: Latency, errors, requests, saturation
   - Infrastructure: CPU, memory, disk, network
   - Database: Connections, IOPS, storage, replication lag
   - Network: Request count, target response time, unhealthy hosts
   - Business: Custom metrics (orders, revenue, signups)

3. **Time Ranges**:
   - 1 hour (for incident investigation)
   - 6 hours (for shift handover)
   - 1 day (for daily trends)
   - 1 week (for weekly patterns)
   - Custom (for specific analysis)

4. **Annotations**:
   - Deployment markers
   - Incident markers
   - Maintenance windows
   - Configuration changes

## X-Ray Tracing

Configure distributed tracing with:
1. **Trace Collection**:
   - Enable active tracing on Lambda functions
   - X-Ray daemon on EC2/ECS instances
   - X-Ray SDK integration in application code
   - Sampling rules (5-10% for high-traffic, 100% for errors)

2. **Service Map**:
   - Visualize service dependencies
   - Identify bottlenecks
   - Show error rates per service
   - Display latency percentiles

3. **Trace Analysis**:
   - Filter by duration (> 1 second)
   - Filter by error (fault, error, throttle)
   - Filter by service
   - Filter by URL path
   - Filter by response code

4. **Trace Annotations**:
   - User ID (for debugging specific users)
   - Request ID (for correlation)
   - Environment (dev, staging, prod)
   - Version (for deployment comparison)

## CloudWatch Logs Insights

Configure log analysis with:
1. **Log Groups**:
   - Application logs (/app/{service-name})
   - Infrastructure logs (/infra/{resource-type})
   - Access logs (/access/{load-balancer})
   - Audit logs (/audit/{service})

2. **Log Format**:
   - Structured JSON logging
   - Required fields: timestamp, level, service, trace_id, request_id
   - Optional fields: user_id, duration, status_code, error_message

3. **Saved Queries**:
   - Find errors in last hour
   - Find slow requests (> 1 second)
   - Find requests by user ID
   - Find requests by trace ID
   - Count errors by type
   - Latency percentiles by endpoint
   - Request volume by endpoint

4. **Log Metrics**:
   - Extract error count as metric
   - Extract latency as metric
   - Extract business metrics (orders, signups)
   - Create metric filters for alerting

## Composite Alarms

Design intelligent alerting with:
1. **Alarm Types**:
   - Single metric alarms (CPU > 80%)
   - Composite alarms (CPU > 80% AND errors > 1%)
   - Alarm suppression (during deployments)
   - Alarm deduplication (related alarms)

2. **Severity Levels**:
   - Critical (P1): Customer-impacting, immediate action
   - High (P2): Potential customer impact, action within 1 hour
   - Medium (P3): Degradation, action within 4 hours
   - Low (P4): Informational, action during business hours

3. **Alert Routing**:
   - Critical: PagerDuty + Slack + Phone call
   - High: Slack + Email
   - Medium: Slack channel
   - Low: Email digest

4. **Alarm Actions**:
   - SNS notifications
   - Auto-scaling triggers
   - Lambda function invocation (auto-remediation)
   - Incident creation (Jira, ServiceNow)

## SLO/SLI Framework

Implement service level objectives:
1. **Service Level Indicators (SLIs)**:
   - Availability: Successful requests / Total requests
   - Latency: Request duration at p95/p99
   - Quality: Error-free requests / Total requests
   - Throughput: Requests per second

2. **Service Level Objectives (SLOs)**:
   - Availability: 99.9% (3 nines) for standard, 99.99% for critical
   - Latency: p95 < 200ms for API, < 2s for batch
   - Error Rate: < 0.1% for critical, < 1% for standard

3. **Error Budgets**:
   - Monthly error budget (based on SLO)
   - Burn rate tracking (fast burn, slow burn)
   - Alerts on budget depletion (50%, 80%, 100%)
   - Freeze deployments when budget exhausted

4. **SLO Dashboards**:
   - Current month progress
   - Error budget remaining
   - Burn rate trend
   - Historical SLO compliance

## Runbooks

Create actionable runbooks for:
1. **High CPU Utilization**:
   - Symptoms: CPU > 80% for 10 minutes
   - Diagnosis: Check top processes, recent deployments
   - Resolution: Scale up/out, optimize code, restart service
   - Escalation: If unresolved after 30 minutes

2. **High Error Rate**:
   - Symptoms: Error rate > 1% for 5 minutes
   - Diagnosis: Check error types, recent changes, dependencies
   - Resolution: Rollback deployment, fix configuration, restart
   - Escalation: If customer-impacting, page on-call

3. **High Latency**:
   - Symptoms: p95 latency > 500ms for 10 minutes
   - Diagnosis: Check dependencies, database queries, external APIs
   - Resolution: Scale resources, optimize queries, add caching
   - Escalation: If affecting critical user flows

4. **Database Issues**:
   - Symptoms: High connections, slow queries, storage full
   - Diagnosis: Check query performance, connection pool, storage
   - Resolution: Kill long queries, increase connections, add storage
   - Escalation: If replication lag or failover needed

5. **Deployment Failure**:
   - Symptoms: Health checks failing after deployment
   - Diagnosis: Check deployment logs, health check endpoint
   - Resolution: Rollback to previous version, fix and redeploy
   - Escalation: If rollback fails or data corruption

## Deliverables

Provide the following in your response:

### 1. Architecture Diagram
Create an ASCII diagram showing:
- Data sources (applications, infrastructure, logs)
- CloudWatch (metrics, dashboards, alarms)
- X-Ray (tracing, service map)
- CloudWatch Logs (log groups, insights, metric filters)
- SNS (alert routing)
- PagerDuty/Slack (notifications)
- Runbook integration

### 2. CloudWatch Dashboard JSON
Provide complete dashboard definitions for:
- Executive dashboard
- Operations dashboard
- Application performance dashboard
- Infrastructure dashboard
- Service-specific dashboard template

### 3. X-Ray Configuration
Provide:
- Sampling rules configuration
- Trace annotation examples
- Service map interpretation guide
- Trace analysis queries

### 4. CloudWatch Logs Insights Queries
Provide saved queries for:
- Error investigation
- Latency analysis
- Request tracing
- User impact analysis
- Security auditing
- Business metrics extraction

### 5. Composite Alarm Definitions
Provide Terraform/CloudFormation for:
- High CPU alarm (with suppression)
- High error rate alarm (composite)
- High latency alarm (percentile-based)
- Database health alarm
- SLO burn rate alarm

### 6. SLO Configuration
Provide:
- SLI definitions for common services
- SLO targets (availability, latency)
- Error budget calculation
- Burn rate alerting rules

### 7. Runbook Templates
Provide detailed runbooks for:
- High CPU utilization
- High error rate
- High latency
- Database issues
- Deployment failure
- Each with: symptoms, diagnosis, resolution, escalation

### 8. Terraform Configuration
Provide complete Infrastructure as Code:
- `dashboards.tf` - All CloudWatch dashboards
- `alarms.tf` - All alarms (single and composite)
- `logs.tf` - Log groups, metric filters, insights queries
- `xray.tf` - X-Ray sampling, groups
- `sns.tf` - Topics and subscriptions
- `slo.tf` - SLO configuration (if using CloudWatch Synthetics)
- `variables.tf` - Input variables
- `outputs.tf` - Dashboard names, alarm ARNs, topic ARNs

### 9. Integration Examples
Provide code examples for:
- Application instrumentation (X-Ray SDK)
- Structured logging (JSON format)
- Custom metrics publishing
- Trace ID propagation
- Deployment annotations

### 10. Operational Guide
Document:
- How to use each dashboard
- How to investigate alerts
- How to update runbooks
- How to adjust SLOs
- How to add new services
- Dashboard maintenance schedule

### 11. Cost Breakdown
Estimate costs for:
- CloudWatch dashboards
- CloudWatch metrics (standard vs. custom)
- CloudWatch Logs (ingestion, storage, insights)
- X-Ray (traces)
- SNS (notifications)
- Total monthly cost for typical application

### 12. Troubleshooting Guide
Common issues and solutions:
- Dashboards not showing data
- Alarms not triggering
- Logs not appearing
- X-Ray traces incomplete
- Metric filters not matching

## Best Practices to Follow

1. **Dashboard Design**:
   - Start with high-level, drill down to details
   - Use consistent color schemes (green/yellow/red)
   - Include time context (last deployment, last incident)
   - Make dashboards actionable (what to do next)

2. **Alerting**:
   - Alert on symptoms, not causes
   - Use composite alarms to reduce noise
   - Include runbook links in alarms
   - Regular alarm review (remove unused, tune thresholds)

3. **Logging**:
   - Structured JSON format
   - Include correlation IDs
   - Appropriate log levels
   - Sensitive data redaction

4. **Tracing**:
   - Sample errors at 100%
   - Sample normal traffic at 5-10%
   - Annotate with business context
   - Propagate trace IDs across services

5. **SLOs**:
   - Start with 2-3 key SLIs per service
   - Set realistic SLO targets
   - Track error budgets visibly
   - Use budgets for deployment decisions

## Output Format

Structure your response with clear headings. Use code blocks with language specifiers (json, hcl, py, yaml). Include comments explaining key decisions. Provide copy-paste ready configurations.
```

---

## 📖 Context & Documentation

### Prerequisites

Before using this prompt, ensure you have:

| Requirement | Details |
|-------------|---------|
| **AWS Account** | Active AWS account with CloudWatch, X-Ray, Logs, SNS permissions |
| **AWS CLI** | Version 2.x installed and configured |
| **Terraform** | Version 1.5+ installed |
| **Application Instrumentation** | X-Ray SDK installed in applications (optional but recommended) |
| **IAM Permissions** | `cloudwatch:*`, `logs:*`, `xray:*`, `sns:*`, `synthetics:*`, `iam:*` |

### Use Case

**Who is this for?**
- **DevOps Engineers**: Building comprehensive monitoring for applications
- **SRE Teams**: Implementing SLO-based reliability management
- **Platform Teams**: Creating standardized observability for multiple services
- **Engineering Managers**: Gaining visibility into system health and incidents

**What problem does this solve?**
- Eliminates monitoring gaps across services
- Reduces mean time to detection (MTTD) and resolution (MTTR)
- Provides actionable alerts instead of noise
- Enables data-driven incident response
- Saves engineering time (typically 3-5 days of dashboard/alert setup)

### Expected Outcome

After using this prompt, developers will have:

✅ Complete observability dashboard kit for AWS applications
✅ 5 CloudWatch dashboards (executive, operations, performance, infrastructure, service)
✅ X-Ray tracing configuration with sampling rules
✅ CloudWatch Logs Insights saved queries
✅ Composite alarms with intelligent routing
✅ SLO/SLI framework with error budget tracking
✅ 5 detailed runbooks for common incidents
✅ Complete Terraform code for all resources
✅ Operational guide for day-2 operations

### Troubleshooting Tips

| Issue | Solution |
|-------|----------|
| **Dashboards not showing data** | Verify metrics exist with correct namespace/dimensions, check time range |
| **Alarms not triggering** | Check metric data points, verify threshold and evaluation periods |
| **Logs not appearing in Insights** | Verify log group name, check log format is JSON, confirm ingestion |
| **X-Ray traces incomplete** | Enable active tracing on Lambda, install X-Ray daemon on EC2/ECS |
| **Metric filters not matching** | Verify filter pattern matches log format exactly, test with sample logs |
| **SLO calculations wrong** | Check SLI query matches your definition, verify time window |

---

## 🏗️ AWS Services & Best Practices

### AWS Services Utilized

| Service | Purpose |
|---------|---------|
| **Amazon CloudWatch** | Metrics, dashboards, alarms, Logs Insights |
| **AWS X-Ray** | Distributed tracing, service map |
| **Amazon CloudWatch Logs** | Log aggregation, metric filters, insights |
| **Amazon SNS** | Alert notifications |
| **Amazon CloudWatch Synthetics** | Canary monitoring (optional for SLOs) |
| **AWS Lambda** | Auto-remediation, custom metrics |
| **AWS IAM** | Least-privilege access control |

### AWS Well-Architected Framework Alignment

| Pillar | Implementation |
|--------|----------------|
| **Operational Excellence** | Comprehensive dashboards, runbooks, intelligent alerting |
| **Security** | Audit logs, access logging, security metric tracking |
| **Reliability** | SLO tracking, error budgets, automated remediation |
| **Performance Efficiency** | Latency tracking, saturation monitoring, capacity planning |
| **Cost Optimization** | Resource utilization dashboards, cost anomaly detection |

### Observability Patterns

| Pattern | Use Case | Implementation |
|---------|----------|----------------|
| **Four Golden Signals** | Service health monitoring | Latency, errors, traffic, saturation |
| **RED Method** | Microservices monitoring | Rate, errors, duration |
| **USE Method** | Infrastructure monitoring | Utilization, saturation, errors |
| **SLO-Based Alerting** | Reliability management | Error budget burn rate |

---

## 📝 Example: Complete Observability Dashboard Kit

Here's a complete example generated from this prompt:

### Scenario
E-commerce platform with:
- 20 microservices (Lambda + ECS)
- 5 RDS databases
- 50+ EC2 instances
- Global user base
- 99.9% availability SLO

### Architecture Diagram (ASCII)

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                         Full-Stack Observability Architecture                    │
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                           Data Sources                                   │   │
│  │                                                                          │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │   │
│  │  │   EC2    │  │   RDS    │  │  Lambda  │  │   ECS    │  │   EKS    │  │   │
│  │  │          │  │          │  │          │  │          │  │          │  │   │
│  │  │ - CPU    │  │ - CPU    │  │ - Invoc  │  │ - CPU    │  │ - CPU    │  │   │
│  │  │ - Memory │  │ - Conn   │  │ - Duration│ │ - Memory │  │ - Memory │  │   │
│  │  │ - Disk   │  │ - IOPS   │  │ - Errors │  │ - Net    │  │ - Pods   │  │   │
│  │  │ - Net    │  │ - Storage│  │          │  │          │  │          │  │   │
│  │  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘  │   │
│  │       │             │             │             │             │         │   │
│  │       └─────────────┴─────────────┴─────────────┴─────────────┘         │   │
│  │                                   │                                     │   │
│  │       ┌───────────────────────────┼───────────────────────────┐         │   │
│  │       │                           │                           │         │   │
│  │       ▼                           ▼                           │         │   │
│  │  ┌─────────┐              ┌──────────┐               ┌────────▼─────┐   │   │
│  │  │ CloudWatch│             │   X-Ray  │               │  CloudWatch  │   │   │
│  │  │  Metrics │              │  Traces  │               │     Logs     │   │   │
│  │  │          │              │          │               │              │   │   │
│  │  │ Standard │              │ - Traces │               │ - App Logs   │   │   │
│  │  │ Custom   │              │ - Segments│              │ - Access Logs│   │   │
│  │  │          │              │ - Service│               │ - Audit Logs │   │   │
│  │  └────┬─────┘              │   Map    │               └──────┬───────┘   │   │
│  │       │                    └────┬─────┘                      │           │   │
│  └───────┼─────────────────────────┼─────────────────────────────┼───────────┘   │
│          │                         │                             │               │
│          ▼                         ▼                             ▼               │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                         Processing & Analysis                            │   │
│  │                                                                          │   │
│  │  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐      │   │
│  │  │   CloudWatch     │  │   Logs Insights  │  │   Metric Filters │      │   │
│  │  │   Dashboards     │  │   Queries        │  │                  │      │   │
│  │  │                  │  │                  │  │                  │      │   │
│  │  │ - Executive      │  │ - Find errors    │  │ - Error count    │      │   │
│  │  │ - Operations     │  │ - Trace requests│  │ - Latency metric │      │   │
│  │  │ - Performance    │  │ - User analysis  │  │ - Business metrics│     │   │
│  │  │ - Infrastructure │  │ - Security audit │  │                  │      │   │
│  │  │ - Service        │  │                  │  │                  │      │   │
│  │  └──────────────────┘  └──────────────────┘  └──────────────────┘      │   │
│  │                                                                          │   │
│  │  ┌──────────────────┐  ┌──────────────────┐                            │   │
│  │  │   Composite      │  │   SLO/SLI        │                            │   │
│  │  │   Alarms         │  │   Tracking       │                            │   │
│  │  │                  │  │                  │                            │   │
│  │  │ - CPU + Errors   │  │ - Availability   │                            │   │
│  │  │ - Latency +      │  │ - Latency SLO    │                            │   │
│  │  │   Saturation     │  │ - Error Budget   │                            │   │
│  │  │ - Multi-metric   │  │ - Burn Rate      │                            │   │
│  │  └──────────────────┘  └──────────────────┘                            │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                   │                                           │
│                                   ▼                                           │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                         Alerting & Actions                               │   │
│  │                                                                          │   │
│  │  ┌─────────────────────────────────────────────────────────────────┐   │   │
│  │  │                      Amazon SNS Topics                           │   │   │
│  │  │                                                                  │   │   │
│  │  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐             │   │   │
│  │  │  │  Critical   │  │    High     │  │   Medium    │             │   │   │
│  │  │  │  (P1)       │  │   (P2)      │  │   (P3)      │             │   │   │
│  │  │  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘             │   │   │
│  │  └─────────┼────────────────┼─────────────────┼────────────────────┘   │   │
│  └────────────┼────────────────┼─────────────────┼────────────────────────┘   │
│               │                │                 │                            │
│               ▼                ▼                 ▼                            │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                      Notification Channels                               │   │
│  │                                                                          │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐               │   │
│  │  │PagerDuty │  │  Slack   │  │   SMS    │  │  Email   │               │   │
│  │  │          │  │          │  │          │  │          │               │   │
│  │  │ P1 only  │  │ All      │  │ P1 only  │  │ Digest   │               │   │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘               │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│               │                │                 │                            │
│               └────────────────┼─────────────────┘                            │
│                                │                                              │
│                                ▼                                              │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                         Runbooks & Actions                               │   │
│  │                                                                          │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                  │   │
│  │  │   High CPU   │  │  High Error  │  │  High        │                  │   │
│  │  │   Runbook    │  │  Rate        │  │  Latency     │                  │   │
│  │  │              │  │  Runbook     │  │  Runbook     │                  │   │
│  │  │ - Symptoms   │  │              │  │              │                  │   │
│  │  │ - Diagnosis  │  │              │  │              │                  │   │
│  │  │ - Resolution │  │              │  │              │                  │   │
│  │  │ - Escalation │  │              │  │              │                  │   │
│  │  └──────────────┘  └──────────────┘  └──────────────┘                  │   │
│  │                                                                          │   │
│  │  ┌──────────────┐  ┌──────────────┐                                    │   │
│  │  │   Database   │  │  Deployment  │                                    │   │
│  │  │   Issues     │  │  Failure     │                                    │   │
│  │  │   Runbook    │  │  Runbook     │                                    │   │
│  │  └──────────────┘  └──────────────┘                                    │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### CloudWatch Dashboard JSON (Executive Dashboard)

```json
{
  "widgets": [
    {
      "type": "text",
      "x": 0,
      "y": 0,
      "width": 24,
      "height": 1,
      "properties": {
        "markdown": "# Executive Dashboard\n\n**Overall System Health** | Last updated: ${AWS:Time}"
      }
    },
    {
      "type": "metric",
      "x": 0,
      "y": 1,
      "width": 6,
      "height": 4,
      "properties": {
        "title": "System Availability (30-day)",
        "region": "us-east-1",
        "metrics": [
          ["ECommerce", "Availability", "Environment", "production"]
        ],
        "view": "singleValue",
        "period": 86400,
        "stat": "Average",
        "setPeriodToTimeRange": false
      }
    },
    {
      "type": "metric",
      "x": 6,
      "y": 1,
      "width": 6,
      "height": 4,
      "properties": {
        "title": "Customer-Impacting Incidents (MTD)",
        "region": "us-east-1",
        "metrics": [
          ["ECommerce", "Incidents", "Severity", "P1"]
        ],
        "view": "singleValue",
        "period": 86400,
        "stat": "Sum",
        "setPeriodToTimeRange": false
      }
    },
    {
      "type": "metric",
      "x": 12,
      "y": 1,
      "width": 6,
      "height": 4,
      "properties": {
        "title": "Monthly Spend vs Budget",
        "region": "us-east-1",
        "metrics": [
          ["AWS/Billing", "EstimatedCharges", "Currency", "USD"],
          [".", "BudgetAmount", ".", "."]
        ],
        "view": "timeSeries",
        "period": 86400,
        "stat": "Maximum"
      }
    },
    {
      "type": "metric",
      "x": 18,
      "y": 1,
      "width": 6,
      "height": 4,
      "properties": {
        "title": "Error Budget Remaining",
        "region": "us-east-1",
        "metrics": [
          ["ECommerce", "ErrorBudgetRemaining", "Service", "checkout"],
          [".", ".", ".", "orders"],
          [".", ".", ".", "payments"]
        ],
        "view": "singleValue",
        "period": 86400,
        "stat": "Average"
      }
    },
    {
      "type": "metric",
      "x": 0,
      "y": 5,
      "width": 12,
      "height": 6,
      "properties": {
        "title": "Orders Per Minute",
        "region": "us-east-1",
        "metrics": [
          ["ECommerce", "Orders", "Environment", "production"]
        ],
        "view": "timeSeries",
        "period": 60,
        "stat": "Sum",
        "annotations": {
          "horizontal": [
            {
              "label": "Target",
              "value": 100
            }
          ]
        }
      }
    },
    {
      "type": "metric",
      "x": 12,
      "y": 5,
      "width": 12,
      "height": 6,
      "properties": {
        "title": "Revenue (Last 24 Hours)",
        "region": "us-east-1",
        "metrics": [
          ["ECommerce", "Revenue", "Environment", "production"]
        ],
        "view": "timeSeries",
        "period": 3600,
        "stat": "Sum"
      }
    },
    {
      "type": "metric",
      "x": 0,
      "y": 11,
      "width": 24,
      "height": 6,
      "properties": {
        "title": "Active Alarms by Severity",
        "region": "us-east-1",
        "metrics": [
          ["AWS/Events", "TriggeredRules", "RuleName", "critical-alarms"],
          [".", ".", ".", "high-alarms"],
          [".", ".", ".", "medium-alarms"]
        ],
        "view": "timeSeries",
        "period": 300,
        "stat": "Sum",
        "stacked": true
      }
    }
  ]
}
```

### Composite Alarm Definitions (Terraform)

```hcl
# =============================================================================
# Single Metric Alarms
# =============================================================================

# High CPU Alarm
resource "aws_cloudwatch_metric_alarm" "high_cpu" {
  alarm_name          = "${var.environment}-high-cpu"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = 2
  metric_name         = "CPUUtilization"
  namespace           = "AWS/EC2"
  period              = 300
  statistic           = "Average"
  threshold           = 80
  alarm_description   = "CPU utilization is above 80%"
  alarm_actions       = [aws_sns_topic.high.arn]
  ok_actions          = [aws_sns_topic.high.arn]

  dimensions = {
    AutoScalingGroupName = aws_autoscaling_group.main.name
  }

  tags = {
    Name        = "${var.environment}-high-cpu"
    Environment = var.environment
    Severity    = "P3"
  }
}

# High Error Rate Alarm
resource "aws_cloudwatch_metric_alarm" "high_error_rate" {
  alarm_name          = "${var.environment}-high-error-rate"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = 2
  metric_name         = "ErrorRate"
  namespace           = "ECommerce"
  period              = 60
  statistic           = "Average"
  threshold           = 1
  alarm_description   = "Error rate is above 1%"
  alarm_actions       = [aws_sns_topic.critical.arn]
  ok_actions          = [aws_sns_topic.critical.arn]

  dimensions = {
    Service = "checkout"
  }

  tags = {
    Name        = "${var.environment}-high-error-rate"
    Environment = var.environment
    Severity    = "P1"
  }
}

# High Latency Alarm (p95)
resource "aws_cloudwatch_metric_alarm" "high_latency_p95" {
  alarm_name          = "${var.environment}-high-latency-p95"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = 3
  metric_name         = "Latency"
  namespace           = "ECommerce"
  period              = 60
  extended_statistic  = "p95"
  threshold           = 500
  alarm_description   = "p95 latency is above 500ms"
  alarm_actions       = [aws_sns_topic.high.arn]
  ok_actions          = [aws_sns_topic.high.arn]

  dimensions = {
    Service = "checkout"
  }

  tags = {
    Name        = "${var.environment}-high-latency-p95"
    Environment = var.environment
    Severity    = "P2"
  }
}

# =============================================================================
# Composite Alarms
# =============================================================================

# Composite: High CPU AND High Errors (indicates real problem)
resource "aws_cloudwatch_composite_alarm" "cpu_and_errors" {
  alarm_name        = "${var.environment}-cpu-and-errors-composite"
  alarm_description = "High CPU AND high error rate - likely real issue"
  alarm_rule        = "ALARM(${aws_cloudwatch_metric_alarm.high_cpu.alarm_name}) AND ALARM(${aws_cloudwatch_metric_alarm.high_error_rate.alarm_name})"
  actions_suppressor {
    alarm_name = aws_cloudwatch_metric_alarm.deployment_in_progress.alarm_name
    period     = 600
    extension_period = 300
  }

  tags = {
    Name        = "${var.environment}-cpu-and-errors-composite"
    Environment = var.environment
    Severity    = "P1"
  }
}

# Composite: High Latency OR High Errors (customer impact)
resource "aws_cloudwatch_composite_alarm" "latency_or_errors" {
  alarm_name        = "${var.environment}-latency-or-errors-composite"
  alarm_description = "High latency OR high error rate - customer impact"
  alarm_rule        = "ALARM(${aws_cloudwatch_metric_alarm.high_latency_p95.alarm_name}) OR ALARM(${aws_cloudwatch_metric_alarm.high_error_rate.alarm_name})"

  tags = {
    Name        = "${var.environment}-latency-or-errors-composite"
    Environment = var.environment
    Severity    = "P1"
  }
}

# Composite: Database Health (CPU OR Connections OR Storage)
resource "aws_cloudwatch_composite_alarm" "database_health" {
  alarm_name        = "${var.environment}-database-health-composite"
  alarm_description = "Database health issue detected"
  alarm_rule        = <<-EOF
    ALARM(${aws_cloudwatch_metric_alarm.rds_high_cpu.alarm_name}) 
    OR ALARM(${aws_cloudwatch_metric_alarm.rds_high_connections.alarm_name}) 
    OR ALARM(${aws_cloudwatch_metric_alarm.rds_low_storage.alarm_name})
  EOF

  tags = {
    Name        = "${var.environment}-database-health-composite"
    Environment = var.environment
    Severity    = "P1"
  }
}

# SLO Burn Rate Alarm (Fast Burn)
resource "aws_cloudwatch_metric_alarm" "slo_burn_rate_fast" {
  alarm_name          = "${var.environment}-slo-burn-rate-fast"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = 1
  metric_name         = "SLOBurnRate"
  namespace           = "ECommerce"
  period              = 3600
  statistic           = "Average"
  threshold           = 14.4  # 14.4x = exhaust budget in 2 hours
  alarm_description   = "SLO burn rate is critically high - budget will be exhausted in 2 hours"
  alarm_actions       = [aws_sns_topic.critical.arn]

  dimensions = {
    Service = "checkout"
    SLI     = "availability"
  }

  tags = {
    Name        = "${var.environment}-slo-burn-rate-fast"
    Environment = var.environment
    Severity    = "P1"
  }
}

# Deployment In Progress (for alarm suppression)
resource "aws_cloudwatch_metric_alarm" "deployment_in_progress" {
  alarm_name          = "${var.environment}-deployment-in-progress"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = 1
  metric_name         = "DeploymentInProgress"
  namespace           = "ECommerce"
  period              = 60
  statistic           = "Maximum"
  threshold           = 0.5
  alarm_description   = "Deployment is in progress - suppress non-critical alarms"

  tags = {
    Name        = "${var.environment}-deployment-in-progress"
    Environment = var.environment
  }
}
```

### CloudWatch Logs Insights Queries

```sql
-- Find errors in the last hour
fields @timestamp, @message, service, level
| filter level = "ERROR"
| sort @timestamp desc
| limit 100

-- Find slow requests (> 1 second)
fields @timestamp, service, duration_ms, request_path, trace_id
| filter duration_ms > 1000
| sort duration_ms desc
| limit 50

-- Find requests by trace ID
fields @timestamp, service, duration_ms, status_code, request_path
| filter trace_id = "1-5759e988-bd862e3fe1be46a994272793"
| sort @timestamp asc

-- Find requests by user ID
fields @timestamp, service, duration_ms, status_code, user_id
| filter user_id = "user-12345"
| sort @timestamp asc
| limit 100

-- Count errors by type
fields @timestamp, error_type, service
| filter level = "ERROR"
| stats count() as errorCount by error_type, service
| sort errorCount desc
| limit 20

-- Latency percentiles by endpoint
fields @timestamp, duration_ms, request_path
| stats 
    avg(duration_ms) as avgLatency,
    pct(duration_ms, 50) as p50,
    pct(duration_ms, 90) as p90,
    pct(duration_ms, 95) as p95,
    pct(duration_ms, 99) as p99,
    count() as requestCount
    by request_path
| sort p95 desc

-- Request volume by endpoint (last hour)
fields @timestamp, request_path, status_code
| stats count() as requestCount by request_path, status_code
| sort requestCount desc

-- Find 5XX errors with stack traces
fields @timestamp, service, @message
| filter status_code >= 500
| sort @timestamp desc
| limit 50

-- Security: Find failed login attempts
fields @timestamp, user_id, ip_address, user_agent
| filter event_type = "login_failed"
| stats count() as failedAttempts by user_id, ip_address
| filter failedAttempts > 5
| sort failedAttempts desc

-- Business: Count orders by status
fields @timestamp, order_status, order_total
| filter event_type = "order_created"
| stats 
    count() as orderCount,
    sum(order_total) as totalRevenue
    by order_status

-- Extract error rate as metric
fields @timestamp, level
| filter ispresent(level)
| stats 
    count() as totalCount,
    countif(level = "ERROR") as errorCount,
    (countif(level = "ERROR") / count()) * 100 as errorRate
    by bin(5m)
```

### Runbook Template: High CPU Utilization

```markdown
# Runbook: High CPU Utilization

## Overview
This runbook provides step-by-step guidance for investigating and resolving high CPU utilization alerts.

## Alert Details
- **Alarm**: High CPU Utilization
- **Threshold**: > 80% for 10 minutes
- **Severity**: P3 (Medium)
- **Impact**: Potential performance degradation

## Symptoms
- CloudWatch alarm triggered for CPU > 80%
- Increased request latency
- Possible request timeouts
- Customer complaints about slow performance

## Diagnosis

### Step 1: Verify the Alert
1. Open CloudWatch Console → Alarms
2. Find the triggered alarm: `{alarm_name}`
3. Check the metric graph:
   - Is CPU sustained or spiky?
   - When did it start?
   - Is it affecting all instances or just one?

### Step 2: Check Recent Changes
1. Open CloudWatch Dashboard → Recent Deployments
2. Check for deployments in the last 2 hours
3. Review CodeCommit/CodePipeline for recent commits
4. Check AWS Config for configuration changes

**Questions:**
- [ ] Was there a deployment in the last 2 hours?
- [ ] Are there any configuration changes?
- [ ] Is this a known pattern (daily peak, batch job)?

### Step 3: Identify Top Processes
1. Connect to instance via SSM Session Manager:
   ```bash
   aws ssm start-session --target i-xxxxxxxxx
   ```

2. Check top CPU processes:
   ```bash
   top -bn1 | head -20
   ```

3. Check for runaway processes:
   ```bash
   ps aux --sort=-%cpu | head -10
   ```

4. Check system load:
   ```bash
   uptime
   ```

### Step 4: Check Application Metrics
1. Open CloudWatch Dashboard → Application Performance
2. Review:
   - Request rate (RPS)
   - Error rate
   - Latency percentiles
   - Queue depth (if applicable)

3. Check X-Ray Service Map:
   - Any downstream service issues?
   - Any unusual traffic patterns?

## Resolution

### If caused by increased traffic:
1. **Scale out** (if Auto Scaling is enabled):
   ```bash
   aws autoscaling set-desired-capacity \
     --auto-scaling-group-name {asg_name} \
     --desired-capacity {current + 2}
   ```

2. **Verify scaling**:
   - Check ASG activity in Console
   - Wait 3-5 minutes for new instances
   - Monitor CPU decrease

### If caused by runaway process:
1. **Identify the process**:
   ```bash
   ps aux | grep {process_name}
   ```

2. **Restart the service** (if safe):
   ```bash
   sudo systemctl restart {service_name}
   ```

3. **Kill the process** (if necessary):
   ```bash
   sudo kill -9 {pid}
   ```

### If caused by recent deployment:
1. **Rollback immediately**:
   ```bash
   aws codedeploy stop-deployment \
     --deployment-id {deployment_id}
   ```

2. **Rollback to previous version**:
   ```bash
   aws codedeploy create-deployment \
     --application-name {app_name} \
     --deployment-group-name {group_name} \
     --revision version={previous_version}
   ```

3. **Notify team** of rollback

### If cause is unknown:
1. **Capture diagnostic information**:
   ```bash
   top -bn1 > /tmp/cpu_snapshot.txt
   ps aux > /tmp/process_snapshot.txt
   ```

2. **Escalate** to senior engineer
3. **Consider scaling** as temporary mitigation

## Verification

After resolution:
- [ ] CPU utilization returned to normal (< 60%)
- [ ] Error rate is normal (< 0.1%)
- [ ] Latency is normal (p95 < 500ms)
- [ ] No customer complaints
- [ ] Alarm returned to OK state

## Escalation

Escalate if:
- CPU remains > 80% after 30 minutes of troubleshooting
- Error rate increases during troubleshooting
- Customer-impacting issues persist
- Root cause is unknown

**Escalation Path:**
1. On-call senior engineer: {phone}
2. Engineering manager: {phone}
3. VP Engineering: {phone}

## Post-Incident

After resolution:
1. Create incident report in Confluence
2. Schedule post-mortem (if P1/P2)
3. Update runbook with new learnings
4. Create tickets for:
   - Root cause investigation
   - Preventive measures
   - Monitoring improvements

## Related Resources
- [CloudWatch Console](https://console.aws.amazon.com/cloudwatch)
- [SSM Session Manager](https://console.aws.amazon.com/systems-manager/session-manager)
- [Auto Scaling Console](https://console.aws.amazon.com/autoscaling)
- [X-Ray Console](https://console.aws.amazon.com/xray)

## Revision History
| Date | Author | Changes |
|------|--------|---------|
| 2026-03-11 | Platform Team | Initial version |
```

---

## 💰 Cost Breakdown

**Monthly cost estimate for typical application:**

| Component | Unit Cost | Quantity | Monthly Cost |
|-----------|-----------|----------|--------------|
| **CloudWatch Dashboards** | $3.00/dashboard | 5 dashboards | $15.00 |
| **CloudWatch Metrics** | Free (standard), $0.30/1K (custom) | ~100 custom metrics | ~$30.00 |
| **CloudWatch Logs** | $0.50/GB ingestion + $0.03/GB storage | ~10 GB/day + 30-day retention | ~$195.00 |
| **Logs Insights** | $0.005/GB scanned | ~50 GB scanned/month | ~$0.25 |
| **X-Ray** | $5.00/million traces | ~10M traces/month | ~$50.00 |
| **SNS** | Free for email, $0.50/100 SMS | ~100 emails, ~10 SMS | ~$0.05 |
| **Composite Alarms** | $0.10/alarm-month | ~20 alarms | ~$2.00 |
| **Total** | | | **~$292.30/month** |

### Cost Optimization Tips

| Strategy | Savings | Trade-off |
|----------|---------|-----------|
| Reduce log retention (30→14 days) | ~$65/month | Less historical data |
| Reduce X-Ray sampling (10%→5%) | ~$25/month | Less tracing visibility |
| Use metric filters instead of custom metrics | ~$15/month | Slightly less flexibility |
| Consolidate dashboards (5→3) | ~$6/month | Less persona-specific views |

---

## 🛠️ Troubleshooting Guide

### Dashboard Issues

| Issue | Solution |
|-------|----------|
| Widgets showing "No data" | Verify metric namespace/dimensions match, check time range |
| Graph not updating | Check metric is being published, verify period setting |
| Annotations not showing | Verify annotation data exists, check time range |

### Alarm Issues

| Issue | Solution |
|-------|----------|
| Alarm not triggering | Check metric has sufficient data points, verify threshold |
| Alarm in "Insufficient Data" | Metric hasn't been published recently, check data source |
| Too many false positives | Increase evaluation periods, add composite conditions |

### Logs Issues

| Issue | Solution |
|-------|----------|
| Logs not appearing | Verify CloudWatch Agent is running, check log group permissions |
| Insights query returns nothing | Check log format matches query, verify time range |
| Metric filter not matching | Test pattern with sample log, escape special characters |

### X-Ray Issues

| Issue | Solution |
|-------|----------|
| Traces not appearing | Enable active tracing on Lambda, install X-Ray daemon on EC2 |
| Service map incomplete | Verify all services have tracing enabled, check IAM permissions |
| Trace segments missing | Check trace ID propagation across services |

---

## 🎓 Learning Resources

- [CloudWatch Dashboards Guide](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Dashboard.html)
- [CloudWatch Alarms Best Practices](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html)
- [X-Ray Documentation](https://docs.aws.amazon.com/xray/latest/devguide/)
- [CloudWatch Logs Insights Queries](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax.html)
- [SLO Best Practices](https://sre.google/sre-book/service-level-objectives/)
- [AWS Well-Architected - Operational Excellence](https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/)

---

*Prompt Version: 1.0 | Last Updated: March 2026 | Author: AWS Prompt Guide*
