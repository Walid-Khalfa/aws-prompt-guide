# Event-Driven Microservices Architecture Builder

## 📋 The Prompt

```
Create a production-ready event-driven microservices architecture on AWS with the following specifications:

## Architecture Overview

Design an event-driven system using these AWS services:
1. **Amazon EventBridge** - Central event bus for event routing and filtering
2. **Amazon SQS** - Message queues for decoupling and buffering
3. **Amazon SNS** - Pub/sub notifications for fan-out patterns
4. **AWS Lambda** - Event processors and business logic
5. **Amazon DynamoDB** - Event store and state management
6. **AWS Step Functions** - Orchestration for complex workflows

## Event Schema & Contracts

Define event schemas with:
1. **Event Structure** (CloudEvents specification):
   - specversion: "1.0"
   - id: Unique event ID (UUID v4)
   - source: Service identifier (e.g., "order-service")
   - specversion: Event type (e.g., "order.created")
   - datacontenttype: "application/json"
   - time: ISO 8601 timestamp
   - data: Event payload
   - metadata: Correlation ID, causation ID, tenant ID

2. **Event Versioning**:
   - Schema versioning strategy (e.g., order.created.v1, order.created.v2)
   - Backward compatibility requirements
   - Deprecation policy (90-day notice)

3. **Event Catalog**:
   - Central registry of all events
   - Schema documentation
   - Producer/consumer mappings

## Event Producers

Configure event producers with:
1. **Order Service Events**:
   - order.created
   - order.confirmed
   - order.shipped
   - order.cancelled
   - order.refunded

2. **Payment Service Events**:
   - payment.initiated
   - payment.completed
   - payment.failed
   - payment.refunded

3. **Inventory Service Events**:
   - inventory.reserved
   - inventory.released
   - inventory.depleted
   - inventory.restocked

4. **Notification Service Events**:
   - notification.email.sent
   - notification.sms.sent
   - notification.push.sent

## Event Consumers & Processing

Configure event consumers with:
1. **EventBridge Rules**:
   - Pattern-based routing to targets
   - Input transformers for payload modification
   - Retry policies (3 retries with exponential backoff)
   - Dead-letter queues for failed events

2. **SQS Queues**:
   - Standard queues for high throughput
   - FIFO queues for ordered processing (if needed)
   - Visibility timeout: 5 minutes
   - Message retention: 7 days
   - Redrive policy to DLQ after 3 failures

3. **Lambda Event Processors**:
   - Event source mappings from SQS
   - Batch size: 10 messages
   - Batch window: 5 seconds
   - Concurrency: Reserved concurrency per function
   - Timeout: 30 seconds

## Error Handling & Resilience

Implement comprehensive error handling:
1. **Dead-Letter Queues (DLQ)**:
   - SQS DLQ for each queue
   - Lambda DLQ for synchronous invocations
   - EventBridge DLQ for rule failures
   - CloudWatch alarms on DLQ message count

2. **Retry Logic**:
   - SQS: 3 retries with visibility timeout
   - Lambda: 2 async retries
   - EventBridge: 5 retries with exponential backoff
   - Idempotency keys for duplicate detection

3. **Circuit Breaker Pattern**:
   - Track failure rates per downstream service
   - Open circuit after 50% failure rate (1-minute window)
   - Half-open after 60 seconds
   - Close circuit after 10 successful requests

4. **Saga Pattern** (for distributed transactions):
   - Choreography-based sagas with events
   - Compensating transactions for rollbacks
   - Example: Order cancellation triggers inventory release + payment refund

## Observability

Implement comprehensive observability:
1. **Distributed Tracing**:
   - AWS X-Ray integration on all Lambda functions
   - Trace ID propagation through events (X-Ray trace ID in event metadata)
   - Service map visualization

2. **Logging**:
   - Structured JSON logging (correlation ID, trace ID, event ID)
   - Log levels: DEBUG, INFO, WARN, ERROR
   - CloudWatch Logs with retention: 30 days
   - Log insights queries for debugging

3. **Metrics**:
   - Custom CloudWatch metrics for business events
   - Event counts by type
   - Processing latency (p50, p95, p99)
   - Error rates by consumer
   - DLQ message counts

4. **Alarms**:
   - DLQ message count > 0 (immediate alert)
   - Error rate > 1% (5-minute window)
   - Processing latency p99 > 5 seconds
   - EventBridge rule failures > 10/hour

## Security

Implement security best practices:
1. **Authentication & Authorization**:
   - IAM roles with least-privilege for each service
   - EventBridge resource policies for cross-account events
   - API Gateway authentication for external event producers

2. **Encryption**:
   - SQS encryption at rest (SSE-SQS or SSE-KMS)
   - EventBridge encryption (enabled by default)
   - Lambda environment variable encryption
   - TLS 1.2+ for all data in transit

3. **Data Protection**:
   - PII masking in event payloads
   - Separate events for sensitive data
   - Field-level encryption for sensitive attributes

## Scalability & Performance

Design for scale:
1. **Throughput**:
   - SQS: Nearly unlimited throughput (standard queues)
   - EventBridge: 10,000 events/second per event bus
   - Lambda: Auto-scaling up to account concurrency limit

2. **Performance Optimization**:
   - Lambda provisioned concurrency for critical paths
   - SQS batching for efficient processing
   - DynamoDB on-demand capacity for variable workloads
   - EventBridge archive for replay capability

3. **Cost Optimization**:
   - SQS request cost optimization (batching)
   - Lambda memory optimization (right-sizing)
   - EventBridge archive retention policies

## Deliverables

Provide the following in your response:

### 1. Architecture Diagram
Create an ASCII diagram showing:
- Event producers (Order, Payment, Inventory services)
- EventBridge event bus with rules
- SQS queues and DLQs
- Lambda consumers
- DynamoDB tables
- X-Ray tracing flow
- CloudWatch monitoring

### 2. Event Schema Definitions
Provide JSON Schema for:
- order.created event
- order.confirmed event
- payment.completed event
- inventory.reserved event
- Include examples for each

### 3. Terraform Configuration
Provide complete Infrastructure as Code:
- `eventbridge.tf` - Event bus, rules, archive, replay
- `sqs.tf` - Queues, DLQs, queue policies
- `sns.tf` - Topics, subscriptions
- `lambda.tf` - Lambda functions, event source mappings
- `dynamodb.tf` - Event store table, GSIs
- `iam.tf` - Least-privilege IAM roles
- `xray.tf` - X-Ray sampling, permissions
- `cloudwatch.tf` - Alarms, dashboards, metrics
- `variables.tf` - Input variables
- `outputs.tf` - Queue URLs, function names, event bus ARN

### 4. Lambda Function Code
Provide Python 3.11 Lambda functions for:
- `order-processor.py` - Process order.created events
- `payment-handler.py` - Process payment events
- `inventory-manager.py` - Process inventory events
- `notification-sender.py` - Send notifications based on events
- Include structured logging, X-Ray instrumentation, error handling

### 5. Step Functions Workflow
Provide state machine for order fulfillment:
- Wait for payment confirmation
- Reserve inventory
- Ship order
- Handle failures with compensating transactions
- Include Terraform code for state machine

### 6. Event Publishing Examples
Provide code examples for:
- Publishing events to EventBridge (Python, Node.js)
- Publishing from Lambda functions
- Publishing from ECS/EKS services
- Include correlation ID propagation

### 7. Testing Guide
Provide:
- Unit test examples for event handlers
- Integration test with localstack
- Event replay testing
- Load testing with AWS Lambda Power Tuning

### 8. Operational Runbook
Document:
- How to add new event types
- How to add new event consumers
- How to replay events from archive
- How to investigate DLQ messages
- How to troubleshoot event processing failures
- CloudWatch Logs Insights queries

### 9. Cost Breakdown
Estimate costs for:
- EventBridge (events, archive, replay)
- SQS (requests, data transfer)
- Lambda (invocations, duration)
- DynamoDB (reads, writes, storage)
- X-Ray (traces)
- CloudWatch (logs, metrics, alarms)
- Total monthly estimate for 10M events/month

### 10. Troubleshooting Guide
Common issues and solutions:
- Events not being delivered
- Lambda function timeouts
- DLQ messages accumulating
- Duplicate event processing
- Schema validation failures
- X-Ray traces not appearing

## Best Practices to Follow

1. **Event Design**:
   - Use CloudEvents specification for consistency
   - Include correlation ID in all events
   - Version all events (event.type.v1)
   - Keep payloads small (<256 KB)
   - Document all events in event catalog

2. **Error Handling**:
   - Always configure DLQs
   - Implement idempotency
   - Use exponential backoff for retries
   - Log all errors with context

3. **Observability**:
   - Propagate trace IDs through events
   - Log at key processing points
   - Create custom metrics for business events
   - Set up comprehensive alarms

4. **Security**:
   - Least-privilege IAM for all functions
   - Encrypt all queues and topics
   - Validate event schemas
   - Audit event access with CloudTrail

## Output Format

Structure your response with clear headings. Use code blocks with language specifiers (json, hcl, py, yaml). Include comments explaining key decisions. Provide copy-paste ready configurations.
```

---

## 📖 Context & Documentation

### Prerequisites

Before using this prompt, ensure you have:

| Requirement | Details |
|-------------|---------|
| **AWS Account** | Active AWS account with permissions to create EventBridge, SQS, Lambda, DynamoDB resources |
| **AWS CLI** | Version 2.x installed and configured |
| **Terraform** | Version 1.5+ installed |
| **Python 3.11** | For Lambda function development |
| **IAM Permissions** | `events:*`, `sqs:*`, `lambda:*`, `dynamodb:*`, `xray:*`, `logs:*`, `iam:*` |

### Use Case

**Who is this for?**
- **Beginners**: Learning event-driven architecture patterns
- **Intermediate Developers**: Building decoupled microservices
- **Advanced Architects**: Designing resilient distributed systems
- **DevOps Engineers**: Implementing observability and monitoring

**What problem does this solve?**
- Eliminates tight coupling between services
- Provides resilience through async processing and retries
- Enables independent scaling of services
- Facilitates audit trails with event sourcing
- Saves development time (typically 3-5 days of architecture work)

### Expected Outcome

After using this prompt, developers will have:

✅ Complete event-driven microservices architecture
✅ EventBridge event bus with rules and routing
✅ SQS queues with DLQs for error handling
✅ Lambda event processors with X-Ray tracing
✅ Step Functions workflow for order fulfillment
✅ Comprehensive observability (logs, metrics, traces, alarms)
✅ Complete Terraform code for all resources
✅ Operational runbook for day-2 operations

### Troubleshooting Tips

| Issue | Solution |
|-------|----------|
| **Events not delivered to target** | Check EventBridge rule pattern matches event, verify target permissions |
| **Lambda not processing SQS messages** | Verify event source mapping is enabled, check IAM permissions |
| **DLQ filling up** | Check Lambda function logs for errors, verify retry count is sufficient |
| **Duplicate event processing** | Implement idempotency using event ID in DynamoDB |
| **X-Ray traces not appearing** | Enable active tracing on Lambda, verify IAM has xray:PutTraceSegments |
| **Step Functions execution failing** | Check IAM role has permissions for all service actions in workflow |
| **EventBridge archive not capturing** | Verify archive is enabled for event bus, check retention policy |

---

## 🏗️ AWS Services & Best Practices

### AWS Services Utilized

| Service | Purpose |
|---------|---------|
| **Amazon EventBridge** | Central event bus, event routing, filtering, archive |
| **Amazon SQS** | Message queues for decoupling, buffering, DLQs |
| **Amazon SNS** | Pub/sub notifications, fan-out patterns |
| **AWS Lambda** | Event processors, business logic |
| **Amazon DynamoDB** | Event store, state management, idempotency table |
| **AWS Step Functions** | Workflow orchestration for complex processes |
| **AWS X-Ray** | Distributed tracing across services |
| **Amazon CloudWatch** | Logs, metrics, alarms, dashboards |
| **AWS IAM** | Least-privilege access control |
| **AWS KMS** | Encryption for SQS, Lambda environment variables |

### AWS Well-Architected Framework Alignment

| Pillar | Implementation |
|--------|----------------|
| **Operational Excellence** | Event catalog, runbooks, comprehensive observability, event replay |
| **Security** | Least-privilege IAM, encryption at rest and in transit, PII masking |
| **Reliability** | DLQs, retries, circuit breakers, saga pattern for transactions |
| **Performance Efficiency** | Async processing, auto-scaling, provisioned concurrency |
| **Cost Optimization** | Batching, right-sizing, on-demand DynamoDB, archive retention policies |

### Event-Driven Architecture Patterns

| Pattern | Use Case | Implementation |
|---------|----------|----------------|
| **Event Notification** | Notify consumers of state changes | EventBridge → SQS → Lambda |
| **Event-Carried State Transfer** | Share state between services | Include state in event payload |
| **Event Sourcing** | Store state as event sequence | DynamoDB event store |
| **CQRS** | Separate read/write models | Events update read projections |
| **Saga** | Distributed transactions | Choreography with compensating events |
| **Fan-Out** | Multiple consumers for same event | EventBridge → Multiple SQS queues |

---

## 📝 Example: Complete Event-Driven Architecture

Here's a complete example generated from this prompt:

### Scenario
E-commerce order processing system with:
- Order Service (creates orders)
- Payment Service (processes payments)
- Inventory Service (manages stock)
- Notification Service (sends customer updates)
- 10M events/month throughput

### Architecture Diagram (ASCII)

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                         Event-Driven Microservices Architecture                  │
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                           Event Producers                                │   │
│  │                                                                          │   │
│  │  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐              │   │
│  │  │ Order Service│    │Payment Service│   │Inventory Svc │              │   │
│  │  │              │    │               │   │              │              │   │
│  │  │ order.created│    │payment.completed│ │inventory.    │              │   │
│  │  │ order.updated│    │payment.failed │   │  reserved    │              │   │
│  │  └──────┬───────┘    └───────┬───────┘   └──────┬───────┘              │   │
│  └─────────┼────────────────────┼───────────────────┼─────────────────────┘   │
│            │                    │                   │                          │
│            └────────────────────┼───────────────────┘                          │
│                                 │                                              │
│                                 ▼                                              │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                       Amazon EventBridge                                │   │
│  │                          (Event Bus)                                    │   │
│  │                                                                          │   │
│  │  ┌──────────────────────────────────────────────────────────────────┐  │   │
│  │  │                        Event Archive                              │  │   │
│  │  │                  (30-day retention, replay)                       │  │   │
│  │  └──────────────────────────────────────────────────────────────────┘  │   │
│  │                                                                          │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌────────────┐ │   │
│  │  │ Rule: Order  │  │ Rule:Payment │  │ Rule:Inventory│ │Rule:Notify │ │   │
│  │  │ Events       │  │ Events       │  │ Events        │ │Events      │ │   │
│  │  └──────┬───────┘  └──────┬───────┘  └───────┬───────┘ └─────┬──────┘ │   │
│  └─────────┼─────────────────┼──────────────────┼───────────────┼────────┘   │
│            │                 │                  │               │            │
│            ▼                 ▼                  ▼               ▼            │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                         SQS Queues + DLQs                               │   │
│  │                                                                          │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌────────────┐ │   │
│  │  │ order-queue  │  │payment-queue │  │inventory-queue│ │notify-queue│ │   │
│  │  │     ↓        │  │     ↓        │  │      ↓       │  │     ↓      │ │   │
│  │  │ order-dlq    │  │payment-dlq   │  │ inventory-dlq│  │ notify-dlq │ │   │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  └────────────┘ │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│            │                 │                  │               │            │
│            ▼                 ▼                  ▼               ▼            │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                         AWS Lambda Functions                            │   │
│  │                                                                          │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌────────────┐ │   │
│  │  │ Order        │  │ Payment      │  │ Inventory    │  │ Notification│ │   │
│  │  │ Processor    │  │ Handler      │  │ Manager      │  │ Sender      │ │   │
│  │  │              │  │              │  │              │  │             │ │   │
│  │  │ [X-Ray]      │  │ [X-Ray]      │  │ [X-Ray]      │  │ [X-Ray]     │ │   │
│  │  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  └──────┬──────┘ │   │
│  └─────────┼─────────────────┼──────────────────┼─────────────────┼────────┘   │
│            │                 │                  │                 │            │
│            └─────────────────┼──────────────────┘                 │            │
│                              │                                    │            │
│                              ▼                                    ▼            │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                      Amazon DynamoDB                                     │   │
│  │                                                                          │   │
│  │  ┌──────────────────┐                          ┌─────────────────────┐  │   │
│  │  │  Event Store     │                          │  Idempotency Table  │  │   │
│  │  │  (PK: event_id)  │                          │  (PK: event_id)     │  │   │
│  │  │  GSI: by_type    │                          │  GSI: by_correlation│  │   │
│  │  └──────────────────┘                          └─────────────────────┘  │   │
│  │                                                                          │   │
│  │  ┌──────────────────┐                          ┌─────────────────────┐  │   │
│  │  │  Orders Table    │                          │  Inventory Table    │  │   │
│  │  │  (PK: order_id)  │                          │  (PK: product_id)   │  │   │
│  │  └──────────────────┘                          └─────────────────────┘  │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                      AWS Step Functions                                  │   │
│  │                    (Order Fulfillment Workflow)                          │   │
│  │                                                                          │   │
│  │  ┌─────────┐    ┌─────────┐    ┌──────────┐    ┌─────────┐            │   │
│  │  │  Start  │───▶│ Payment │───▶│ Inventory│───▶│  Ship   │            │   │
│  │  │  Order  │    │ Confirm │    │ Reserve  │    │  Order  │            │   │
│  │  └─────────┘    └────┬────┘    └────┬─────┘    └────┬────┘            │   │
│  │                      │              │               │                  │   │
│  │               ┌──────▼──────┐  ┌────▼─────┐        │                  │   │
│  │               │   Refund    │  │ Release  │        │                  │   │
│  │               │  (Compensate)│  │(Compensate)│      │                  │   │
│  │               └─────────────┘  └──────────┘        │                  │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                      Amazon CloudWatch                                   │   │
│  │                                                                          │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                  │   │
│  │  │   Metrics    │  │    Alarms    │  │  Dashboards  │                  │   │
│  │  │              │  │              │  │              │                  │   │
│  │  │ - Event count│  │ - DLQ > 0    │  │ - Overview   │                  │   │
│  │  │ - Latency    │  │ - Error > 1% │  │ - Per service│                  │   │
│  │  │ - Error rate │  │ - Latency    │  │ - Errors     │                  │   │
│  │  └──────────────┘  └──────────────┘  └──────────────┘                  │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                         AWS X-Ray                                        │   │
│  │                    (Distributed Tracing)                                 │   │
│  │                                                                          │   │
│  │  Event → Lambda → DynamoDB → Lambda → SQS → Lambda                      │   │
│  │    │        │          │           │        │       │                   │   │
│  │    └────────┴──────────┴───────────┴────────┴───────┘                   │   │
│  │                         │                                                │   │
│  │                         ▼                                                │   │
│  │              ┌─────────────────────┐                                     │   │
│  │              │   Service Map       │                                     │   │
│  │              │   (Dependency Graph)│                                     │   │
│  │              └─────────────────────┘                                     │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### Event Schema Definitions

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "$id": "https://example.com/events/order.created.v1.json",
  "title": "Order Created Event",
  "description": "Event published when a new order is created",
  "type": "object",
  "properties": {
    "specversion": {
      "type": "string",
      "const": "1.0",
      "description": "CloudEvents specification version"
    },
    "id": {
      "type": "string",
      "format": "uuid",
      "description": "Unique event identifier",
      "example": "550e8400-e29b-41d4-a716-446655440000"
    },
    "source": {
      "type": "string",
      "format": "uri",
      "description": "Service that produced the event",
      "example": "order-service"
    },
    "type": {
      "type": "string",
      "description": "Event type with version",
      "example": "com.ecommerce.order.created.v1"
    },
    "datacontenttype": {
      "type": "string",
      "const": "application/json",
      "description": "Content type of the data field"
    },
    "time": {
      "type": "string",
      "format": "date-time",
      "description": "Time when the event occurred",
      "example": "2026-03-11T10:00:00Z"
    },
    "data": {
      "type": "object",
      "description": "Event payload",
      "properties": {
        "order_id": {
          "type": "string",
          "format": "uuid",
          "example": "123e4567-e89b-12d3-a456-426614174000"
        },
        "customer_id": {
          "type": "string",
          "format": "uuid",
          "example": "987fcdeb-51a2-43d4-b890-123456789abc"
        },
        "items": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "product_id": {
                "type": "string"
              },
              "quantity": {
                "type": "integer",
                "minimum": 1
              },
              "unit_price": {
                "type": "number",
                "format": "float"
              }
            },
            "required": ["product_id", "quantity", "unit_price"]
          }
        },
        "total_amount": {
          "type": "number",
          "format": "float",
          "example": 99.99
        },
        "currency": {
          "type": "string",
          "enum": ["USD", "EUR", "GBP"],
          "example": "USD"
        },
        "shipping_address": {
          "type": "object",
          "properties": {
            "street": {"type": "string"},
            "city": {"type": "string"},
            "state": {"type": "string"},
            "zip_code": {"type": "string"},
            "country": {"type": "string"}
          }
        }
      },
      "required": ["order_id", "customer_id", "items", "total_amount", "currency"]
    },
    "metadata": {
      "type": "object",
      "description": "Event metadata for tracing and routing",
      "properties": {
        "correlation_id": {
          "type": "string",
          "format": "uuid",
          "description": "ID to trace related events",
          "example": "11111111-2222-3333-4444-555555555555"
        },
        "causation_id": {
          "type": "string",
          "format": "uuid",
          "description": "ID of the event that caused this one",
          "example": "00000000-0000-0000-0000-000000000000"
        },
        "tenant_id": {
          "type": "string",
          "description": "Multi-tenant identifier",
          "example": "tenant-123"
        },
        "xray_trace_id": {
          "type": "string",
          "description": "AWS X-Ray trace ID",
          "example": "1-5759e988-bd862e3fe1be46a994272793"
        }
      },
      "required": ["correlation_id"]
    }
  },
  "required": ["specversion", "id", "source", "type", "datacontenttype", "time", "data", "metadata"]
}
```

### Example Event Payload

```json
{
  "specversion": "1.0",
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "source": "order-service",
  "type": "com.ecommerce.order.created.v1",
  "datacontenttype": "application/json",
  "time": "2026-03-11T10:00:00Z",
  "data": {
    "order_id": "123e4567-e89b-12d3-a456-426614174000",
    "customer_id": "987fcdeb-51a2-43d4-b890-123456789abc",
    "items": [
      {
        "product_id": "prod-001",
        "quantity": 2,
        "unit_price": 29.99
      },
      {
        "product_id": "prod-002",
        "quantity": 1,
        "unit_price": 39.99
      }
    ],
    "total_amount": 99.97,
    "currency": "USD",
    "shipping_address": {
      "street": "123 Main St",
      "city": "Seattle",
      "state": "WA",
      "zip_code": "98101",
      "country": "USA"
    }
  },
  "metadata": {
    "correlation_id": "11111111-2222-3333-4444-555555555555",
    "causation_id": "00000000-0000-0000-0000-000000000000",
    "tenant_id": "tenant-123",
    "xray_trace_id": "1-5759e988-bd862e3fe1be46a994272793"
  }
}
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
# EventBridge Configuration
# =============================================================================

# Custom Event Bus
resource "aws_cloudwatch_event_bus" "main" {
  name = "${var.environment}-event-bus"

  tags = {
    Name        = "${var.environment}-event-bus"
    Environment = var.environment
  }
}

# Event Archive (30-day retention)
resource "aws_cloudwatch_event_archive" "main" {
  name             = "${var.environment}-event-archive"
  event_bus_name   = aws_cloudwatch_event_bus.main.name
  retention_days   = 30

  event_pattern = jsonencode({
    source = ["order-service", "payment-service", "inventory-service", "notification-service"]
  })
}

# EventBridge Rule for Order Events
resource "aws_cloudwatch_event_rule" "order_events" {
  name           = "${var.environment}-order-events-rule"
  event_bus_name = aws_cloudwatch_event_bus.main.name
  event_pattern = jsonencode({
    source = ["order-service"]
    "detail-type" = ["order.created", "order.confirmed", "order.cancelled"]
  })

  tags = {
    Name        = "${var.environment}-order-events-rule"
    Environment = var.environment
  }
}

# EventBridge Rule for Payment Events
resource "aws_cloudwatch_event_rule" "payment_events" {
  name           = "${var.environment}-payment-events-rule"
  event_bus_name = aws_cloudwatch_event_bus.main.name
  event_pattern = jsonencode({
    source = ["payment-service"]
    "detail-type" = ["payment.completed", "payment.failed", "payment.refunded"]
  })

  tags = {
    Name        = "${var.environment}-payment-events-rule"
    Environment = var.environment
  }
}

# EventBridge Rule for Inventory Events
resource "aws_cloudwatch_event_rule" "inventory_events" {
  name           = "${var.environment}-inventory-events-rule"
  event_bus_name = aws_cloudwatch_event_bus.main.name
  event_pattern = jsonencode({
    source = ["inventory-service"]
    "detail-type" = ["inventory.reserved", "inventory.released", "inventory.depleted"]
  })

  tags = {
    Name        = "${var.environment}-inventory-events-rule"
    Environment = var.environment
  }
}

# EventBridge Rule for Notification Events
resource "aws_cloudwatch_event_rule" "notification_events" {
  name           = "${var.environment}-notification-events-rule"
  event_bus_name = aws_cloudwatch_event_bus.main.name
  event_pattern = jsonencode({
    source = ["notification-service"]
  })

  tags = {
    Name        = "${var.environment}-notification-events-rule"
    Environment = var.environment
  }
}

# =============================================================================
# SQS Queues and DLQs
# =============================================================================

# Order Processing Queue
resource "aws_sqs_queue" "order_queue" {
  name                       = "${var.environment}-order-queue"
  visibility_timeout_seconds = 300
  message_retention_seconds  = 604800  # 7 days
  receive_wait_time_seconds  = 20       # Long polling
  redrive_policy = jsonencode({
    deadLetterTargetArn = aws_sqs_queue.order_dlq.arn
    maxReceiveCount     = 3
  })

  kms_master_key_id = "alias/aws/sqs"  # SSE-SQS encryption

  tags = {
    Name        = "${var.environment}-order-queue"
    Environment = var.environment
  }
}

resource "aws_sqs_queue" "order_dlq" {
  name                      = "${var.environment}-order-dlq"
  message_retention_seconds = 1209600  # 14 days

  kms_master_key_id = "alias/aws/sqs"

  tags = {
    Name        = "${var.environment}-order-dlq"
    Environment = var.environment
  }
}

# Payment Processing Queue
resource "aws_sqs_queue" "payment_queue" {
  name                       = "${var.environment}-payment-queue"
  visibility_timeout_seconds = 300
  message_retention_seconds  = 604800
  receive_wait_time_seconds  = 20
  redrive_policy = jsonencode({
    deadLetterTargetArn = aws_sqs_queue.payment_dlq.arn
    maxReceiveCount     = 3
  })

  kms_master_key_id = "alias/aws/sqs"

  tags = {
    Name        = "${var.environment}-payment-queue"
    Environment = var.environment
  }
}

resource "aws_sqs_queue" "payment_dlq" {
  name                      = "${var.environment}-payment-dlq"
  message_retention_seconds = 1209600

  kms_master_key_id = "alias/aws/sqs"

  tags = {
    Name        = "${var.environment}-payment-dlq"
    Environment = var.environment
  }
}

# Inventory Processing Queue
resource "aws_sqs_queue" "inventory_queue" {
  name                       = "${var.environment}-inventory-queue"
  visibility_timeout_seconds = 300
  message_retention_seconds  = 604800
  receive_wait_time_seconds  = 20
  redrive_policy = jsonencode({
    deadLetterTargetArn = aws_sqs_queue.inventory_dlq.arn
    maxReceiveCount     = 3
  })

  kms_master_key_id = "alias/aws/sqs"

  tags = {
    Name        = "${var.environment}-inventory-queue"
    Environment = var.environment
  }
}

resource "aws_sqs_queue" "inventory_dlq" {
  name                      = "${var.environment}-inventory-dlq"
  message_retention_seconds = 1209600

  kms_master_key_id = "alias/aws/sqs"

  tags = {
    Name        = "${var.environment}-inventory-dlq"
    Environment = var.environment
  }
}

# Notification Queue
resource "aws_sqs_queue" "notification_queue" {
  name                       = "${var.environment}-notification-queue"
  visibility_timeout_seconds = 60
  message_retention_seconds  = 604800
  receive_wait_time_seconds  = 20
  redrive_policy = jsonencode({
    deadLetterTargetArn = aws_sqs_queue.notification_dlq.arn
    maxReceiveCount     = 3
  })

  kms_master_key_id = "alias/aws/sqs"

  tags = {
    Name        = "${var.environment}-notification-queue"
    Environment = var.environment
  }
}

resource "aws_sqs_queue" "notification_dlq" {
  name                      = "${var.environment}-notification-dlq"
  message_retention_seconds = 1209600

  kms_master_key_id = "alias/aws/sqs"

  tags = {
    Name        = "${var.environment}-notification-dlq"
    Environment = var.environment
  }
}

# =============================================================================
# EventBridge Targets (SQS Queues)
# =============================================================================

resource "aws_cloudwatch_event_target" "order_queue_target" {
  rule           = aws_cloudwatch_event_rule.order_events.name
  event_bus_name = aws_cloudwatch_event_bus.main.name
  target_id      = "OrderQueue"
  arn            = aws_sqs_queue.order_queue.arn

  dead_letter_config {
    arn = aws_sqs_queue.order_dlq.arn
  }

  retry_policy {
    maximum_event_age_in_seconds = 3600
    maximum_retry_attempts       = 5
  }
}

resource "aws_cloudwatch_event_target" "payment_queue_target" {
  rule           = aws_cloudwatch_event_rule.payment_events.name
  event_bus_name = aws_cloudwatch_event_bus.main.name
  target_id      = "PaymentQueue"
  arn            = aws_sqs_queue.payment_queue.arn

  dead_letter_config {
    arn = aws_sqs_queue.payment_dlq.arn
  }

  retry_policy {
    maximum_event_age_in_seconds = 3600
    maximum_retry_attempts       = 5
  }
}

resource "aws_cloudwatch_event_target" "inventory_queue_target" {
  rule           = aws_cloudwatch_event_rule.inventory_events.name
  event_bus_name = aws_cloudwatch_event_bus.main.name
  target_id      = "InventoryQueue"
  arn            = aws_sqs_queue.inventory_queue.arn

  dead_letter_config {
    arn = aws_sqs_queue.inventory_dlq.arn
  }

  retry_policy {
    maximum_event_age_in_seconds = 3600
    maximum_retry_attempts       = 5
  }
}

resource "aws_cloudwatch_event_target" "notification_queue_target" {
  rule           = aws_cloudwatch_event_rule.notification_events.name
  event_bus_name = aws_cloudwatch_event_bus.main.name
  target_id      = "NotificationQueue"
  arn            = aws_sqs_queue.notification_queue.arn

  dead_letter_config {
    arn = aws_sqs_queue.notification_dlq.arn
  }

  retry_policy {
    maximum_event_age_in_seconds = 3600
    maximum_retry_attempts       = 5
  }
}

# =============================================================================
# DynamoDB Tables
# =============================================================================

# Event Store Table
resource "aws_dynamodb_table" "event_store" {
  name           = "${var.environment}-event-store"
  billing_mode   = "PAY_PER_REQUEST"
  hash_key       = "event_id"
  stream_enabled = true
  stream_view_type = "NEW_AND_OLD_IMAGES"

  attribute {
    name = "event_id"
    type = "S"
  }

  attribute {
    name = "event_type"
    type = "S"
  }

  attribute {
    name = "timestamp"
    type = "S"
  }

  global_secondary_index {
    name            = "EventTypeIndex"
    hash_key        = "event_type"
    range_key       = "timestamp"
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
    Name        = "${var.environment}-event-store"
    Environment = var.environment
  }
}

# Idempotency Table
resource "aws_dynamodb_table" "idempotency" {
  name         = "${var.environment}-idempotency"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "event_id"

  attribute {
    name = "event_id"
    type = "S"
  }

  attribute {
    name = "correlation_id"
    type = "S"
  }

  global_secondary_index {
    name            = "CorrelationIndex"
    hash_key        = "correlation_id"
    projection_type = "ALL"
  }

  ttl {
    attribute_name = "ttl"
    enabled        = true
  }

  tags = {
    Name        = "${var.environment}-idempotency"
    Environment = var.environment
  }
}

# Orders Table
resource "aws_dynamodb_table" "orders" {
  name         = "${var.environment}-orders"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "order_id"

  attribute {
    name = "order_id"
    type = "S"
  }

  attribute {
    name = "customer_id"
    type = "S"
  }

  attribute {
    name = "status"
    type = "S"
  }

  global_secondary_index {
    name            = "CustomerIndex"
    hash_key        = "customer_id"
    range_key       = "status"
    projection_type = "ALL"
  }

  point_in_time_recovery {
    enabled = true
  }

  tags = {
    Name        = "${var.environment}-orders"
    Environment = var.environment
  }
}

# =============================================================================
# Lambda Functions
# =============================================================================

# IAM Role for Lambda Functions
resource "aws_iam_role" "lambda_execution" {
  name = "${var.environment}-lambda-execution-role"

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
    Name        = "${var.environment}-lambda-execution-role"
    Environment = var.environment
  }
}

resource "aws_iam_role_policy" "lambda_policy" {
  name = "${var.environment}-lambda-policy"
  role = aws_iam_role.lambda_execution.id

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
          "sqs:ReceiveMessage",
          "sqs:DeleteMessage",
          "sqs:GetQueueAttributes",
          "sqs:ChangeMessageVisibility"
        ]
        Resource = [
          aws_sqs_queue.order_queue.arn,
          aws_sqs_queue.payment_queue.arn,
          aws_sqs_queue.inventory_queue.arn,
          aws_sqs_queue.notification_queue.arn
        ]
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
          aws_dynamodb_table.event_store.arn,
          aws_dynamodb_table.idempotency.arn,
          aws_dynamodb_table.orders.arn,
          "${aws_dynamodb_table.event_store.arn}/index/*",
          "${aws_dynamodb_table.idempotency.arn}/index/*",
          "${aws_dynamodb_table.orders.arn}/index/*"
        ]
      },
      {
        Effect = "Allow"
        Action = [
          "events:PutEvents"
        ]
        Resource = aws_cloudwatch_event_bus.main.arn
      },
      {
        Effect = "Allow"
        Action = [
          "xray:PutTraceSegments",
          "xray:PutTelemetryRecords"
        ]
        Resource = "*"
      },
      {
        Effect = "Allow"
        Action = [
          "kms:Decrypt",
          "kms:GenerateDataKey"
        ]
        Resource = "*"
      }
    ]
  })
}

resource "aws_iam_role_policy_attachment" "lambda_vpc" {
  role       = aws_iam_role.lambda_execution.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaVPCAccessExecutionRole"
}

# Order Processor Lambda
resource "aws_lambda_function" "order_processor" {
  filename         = "lambda/order-processor.zip"
  function_name    = "${var.environment}-order-processor"
  role            = aws_iam_role.lambda_execution.arn
  handler         = "order-processor.lambda_handler"
  runtime         = "python3.11"
  timeout         = 30
  memory_size     = 512

  environment {
    variables = {
      ENVIRONMENT           = var.environment
      EVENT_BUS_NAME        = aws_cloudwatch_event_bus.main.name
      EVENT_STORE_TABLE     = aws_dynamodb_table.event_store.name
      ORDERS_TABLE          = aws_dynamodb_table.orders.name
      IDEMPOTENCY_TABLE     = aws_dynamodb_table.idempotency.name
      ENABLE_XRAY          = "true"
    }
  }

  tracing_config {
    mode = "Active"
  }

  tags = {
    Name        = "${var.environment}-order-processor"
    Environment = var.environment
  }
}

# Payment Handler Lambda
resource "aws_lambda_function" "payment_handler" {
  filename         = "lambda/payment-handler.zip"
  function_name    = "${var.environment}-payment-handler"
  role            = aws_iam_role.lambda_execution.arn
  handler         = "payment-handler.lambda_handler"
  runtime         = "python3.11"
  timeout         = 30
  memory_size     = 512

  environment {
    variables = {
      ENVIRONMENT           = var.environment
      EVENT_BUS_NAME        = aws_cloudwatch_event_bus.main.name
      EVENT_STORE_TABLE     = aws_dynamodb_table.event_store.name
      IDEMPOTENCY_TABLE     = aws_dynamodb_table.idempotency.name
      ENABLE_XRAY          = "true"
    }
  }

  tracing_config {
    mode = "Active"
  }

  tags = {
    Name        = "${var.environment}-payment-handler"
    Environment = var.environment
  }
}

# Inventory Manager Lambda
resource "aws_lambda_function" "inventory_manager" {
  filename         = "lambda/inventory-manager.zip"
  function_name    = "${var.environment}-inventory-manager"
  role            = aws_iam_role.lambda_execution.arn
  handler         = "inventory-manager.lambda_handler"
  runtime         = "python3.11"
  timeout         = 30
  memory_size     = 512

  environment {
    variables = {
      ENVIRONMENT           = var.environment
      EVENT_BUS_NAME        = aws_cloudwatch_event_bus.main.name
      EVENT_STORE_TABLE     = aws_dynamodb_table.event_store.name
      IDEMPOTENCY_TABLE     = aws_dynamodb_table.idempotency.name
      ENABLE_XRAY          = "true"
    }
  }

  tracing_config {
    mode = "Active"
  }

  tags = {
    Name        = "${var.environment}-inventory-manager"
    Environment = var.environment
  }
}

# Notification Sender Lambda
resource "aws_lambda_function" "notification_sender" {
  filename         = "lambda/notification-sender.zip"
  function_name    = "${var.environment}-notification-sender"
  role            = aws_iam_role.lambda_execution.arn
  handler         = "notification-sender.lambda_handler"
  runtime         = "python3.11"
  timeout         = 15
  memory_size     = 256

  environment {
    variables = {
      ENVIRONMENT           = var.environment
      EVENT_BUS_NAME        = aws_cloudwatch_event_bus.main.name
      EVENT_STORE_TABLE     = aws_dynamodb_table.event_store.name
      ENABLE_XRAY          = "true"
    }
  }

  tracing_config {
    mode = "Active"
  }

  tags = {
    Name        = "${var.environment}-notification-sender"
    Environment = var.environment
  }
}

# =============================================================================
# Lambda Event Source Mappings (SQS → Lambda)
# =============================================================================

resource "aws_lambda_event_source_mapping" "order_processor_mapping" {
  event_source_arn  = aws_sqs_queue.order_queue.arn
  function_name     = aws_lambda_function.order_processor.arn
  batch_size        = 10
  enabled           = true
  report_batch_item_failures = true

  scaling_config {
    maximum_concurrency = 100
  }
}

resource "aws_lambda_event_source_mapping" "payment_handler_mapping" {
  event_source_arn  = aws_sqs_queue.payment_queue.arn
  function_name     = aws_lambda_function.payment_handler.arn
  batch_size        = 10
  enabled           = true
  report_batch_item_failures = true

  scaling_config {
    maximum_concurrency = 100
  }
}

resource "aws_lambda_event_source_mapping" "inventory_manager_mapping" {
  event_source_arn  = aws_sqs_queue.inventory_queue.arn
  function_name     = aws_lambda_function.inventory_manager.arn
  batch_size        = 10
  enabled           = true
  report_batch_item_failures = true

  scaling_config {
    maximum_concurrency = 100
  }
}

resource "aws_lambda_event_source_mapping" "notification_sender_mapping" {
  event_source_arn  = aws_sqs_queue.notification_queue.arn
  function_name     = aws_lambda_function.notification_sender.arn
  batch_size        = 10
  enabled           = true
  report_batch_item_failures = true

  scaling_config {
    maximum_concurrency = 50
  }
}

# =============================================================================
# CloudWatch Alarms
# =============================================================================

# DLQ Alarms
resource "aws_cloudwatch_metric_alarm" "order_dlq_alarm" {
  alarm_name          = "${var.environment}-order-dlq-messages"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = 1
  metric_name         = "ApproximateNumberOfMessagesVisible"
  namespace           = "AWS/SQS"
  period              = 60
  statistic           = "Sum"
  threshold           = 0
  alarm_description   = "Messages in Order DLQ"
  alarm_actions       = [aws_sns_topic.alerts.arn]

  dimensions = {
    QueueName = aws_sqs_queue.order_dlq.name
  }

  tags = {
    Name        = "${var.environment}-order-dlq-alarm"
    Environment = var.environment
  }
}

resource "aws_cloudwatch_metric_alarm" "payment_dlq_alarm" {
  alarm_name          = "${var.environment}-payment-dlq-messages"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = 1
  metric_name         = "ApproximateNumberOfMessagesVisible"
  namespace           = "AWS/SQS"
  period              = 60
  statistic           = "Sum"
  threshold           = 0
  alarm_description   = "Messages in Payment DLQ"
  alarm_actions       = [aws_sns_topic.alerts.arn]

  dimensions = {
    QueueName = aws_sqs_queue.payment_dlq.name
  }

  tags = {
    Name        = "${var.environment}-payment-dlq-alarm"
    Environment = var.environment
  }
}

# Lambda Error Rate Alarm
resource "aws_cloudwatch_metric_alarm" "lambda_errors" {
  alarm_name          = "${var.environment}-lambda-error-rate"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = 2
  metric_name         = "Errors"
  namespace           = "AWS/Lambda"
  period              = 300
  statistic           = "Sum"
  threshold           = 10
  alarm_description   = "Lambda function errors"
  alarm_actions       = [aws_sns_topic.alerts.arn]

  dimensions = {
    FunctionName = aws_lambda_function.order_processor.function_name
  }

  tags = {
    Name        = "${var.environment}-lambda-error-alarm"
    Environment = var.environment
  }
}

# =============================================================================
# SNS Topic for Alerts
# =============================================================================

resource "aws_sns_topic" "alerts" {
  name = "${var.environment}-event-architecture-alerts"

  tags = {
    Name        = "${var.environment}-event-architecture-alerts"
    Environment = var.environment
  }
}

resource "aws_sns_topic_subscription" "alerts_email" {
  topic_arn = aws_sns_topic.alerts.arn
  protocol  = "email"
  endpoint  = var.alert_email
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
  description = "Email address for alerts"
  type        = string
}

# =============================================================================
# Outputs
# =============================================================================

output "event_bus_arn" {
  description = "ARN of the EventBridge event bus"
  value       = aws_cloudwatch_event_bus.main.arn
}

output "event_bus_name" {
  description = "Name of the EventBridge event bus"
  value       = aws_cloudwatch_event_bus.main.name
}

output "queue_urls" {
  description = "URLs of SQS queues"
  value = {
    order         = aws_sqs_queue.order_queue.url
    payment       = aws_sqs_queue.payment_queue.url
    inventory     = aws_sqs_queue.inventory_queue.url
    notification  = aws_sqs_queue.notification_queue.url
    order_dlq     = aws_sqs_queue.order_dlq.url
    payment_dlq   = aws_sqs_queue.payment_dlq.url
    inventory_dlq = aws_sqs_queue.inventory_dlq.url
    notification_dlq = aws_sqs_queue.notification_dlq.url
  }
}

output "lambda_function_names" {
  description = "Names of Lambda functions"
  value = {
    order_processor    = aws_lambda_function.order_processor.function_name
    payment_handler    = aws_lambda_function.payment_handler.function_name
    inventory_manager  = aws_lambda_function.inventory_manager.function_name
    notification_sender = aws_lambda_function.notification_sender.function_name
  }
}

output "dynamodb_tables" {
  description = "Names of DynamoDB tables"
  value = {
    event_store   = aws_dynamodb_table.event_store.name
    idempotency   = aws_dynamodb_table.idempotency.name
    orders        = aws_dynamodb_table.orders.name
  }
}
```

---

## 💰 Cost Breakdown

**Monthly cost estimate for 10M events:**

| Component | Unit Cost | Quantity | Monthly Cost |
|-----------|-----------|----------|--------------|
| **EventBridge** | $1.00/million events | 10M events | $10.00 |
| **EventBridge Archive** | $0.10/GB-month | ~5 GB | $0.50 |
| **SQS** | $0.40/million requests | 20M requests (send + receive) | $8.00 |
| **Lambda** | $0.0000166667/GB-s | 10M invocations, 512MB, 500ms avg | ~$42.00 |
| **DynamoDB** | $1.25/million writes, $0.25/million reads | 10M writes, 20M reads | ~$17.50 |
| **DynamoDB Storage** | $0.25/GB-month | ~10 GB | $2.50 |
| **X-Ray** | $5.00/million traces | 10M traces | $50.00 |
| **CloudWatch Logs** | $0.50/GB | ~5 GB | $2.50 |
| **CloudWatch Alarms** | $0.10/alarm-month | 10 alarms | $1.00 |
| **SNS** | Free for email | ~100 emails | $0 |
| **Total** | | | **~$134/month** |

### Cost Optimization Tips

| Strategy | Savings | Trade-off |
|----------|---------|-----------|
| Reduce X-Ray sampling to 10% | ~$45/month | Less tracing visibility |
| Reduce Lambda memory to 256MB | ~$21/month | Slightly longer execution time |
| Reduce archive retention to 7 days | ~$0.35/month | Less historical data |
| Use SQS standard (not FIFO) | Already using | FIFO costs 14x more |

---

## 🛠️ Troubleshooting Guide

### Events Not Being Delivered

| Issue | Solution |
|-------|----------|
| Rule not matching events | Verify event pattern JSON matches event structure exactly |
| Target not receiving events | Check IAM permissions on SQS queue policy |
| EventBridge service quota exceeded | Request quota increase, implement backpressure |

### Lambda Function Issues

| Issue | Solution |
|-------|----------|
| Timeout processing messages | Increase timeout, reduce batch size, optimize code |
| Messages returning to queue | Check visibility timeout > function timeout |
| Duplicate processing | Implement idempotency using event ID in DynamoDB |

### DLQ Messages Accumulating

| Issue | Solution |
|-------|----------|
| Schema validation failures | Add schema evolution handling, version events |
| Downstream service failures | Implement circuit breaker, add retry logic |
| Permission errors | Verify IAM role has all required permissions |

### CloudWatch Logs Insights Queries

```sql
-- Find errors in event processing
fields @timestamp, @message
| filter @message like /ERROR/
| sort @timestamp desc
| limit 100

-- Find slow processing events
fields @timestamp, @message, @duration
| filter @duration > 5000
| sort @duration desc
| limit 50

-- Find DLQ events by event type
fields @timestamp, @message
| filter @message like /DLQ/ or @message like /dead-letter/
| parse @message '"event_type": "*"' as event_type
| stats count() by event_type
| sort count() desc

-- Find duplicate event IDs
fields @timestamp, @message
| parse @message '"event_id": "*"' as event_id
| stats count() by event_id
| filter count > 1
| sort count() desc
```

---

## 🎓 Learning Resources

- [Amazon EventBridge Documentation](https://docs.aws.amazon.com/eventbridge/latest/)
- [SQS Best Practices](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-best-practices.html)
- [Lambda Event Source Mappings](https://docs.aws.amazon.com/lambda/latest/dg/invocation-eventsourcemapping.html)
- [Building Event-Driven Architectures on AWS](https://aws.amazon.com/event-driven-architecture/)
- [CloudEvents Specification](https://cloudevents.io/)
- [Saga Pattern Implementation](https://docs.aws.amazon.com/step-functions/latest/dg/saga.html)

---

*Prompt Version: 1.0 | Last Updated: March 2026 | Author: AWS Prompt Guide*
