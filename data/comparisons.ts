export interface ComparisonSide {
  name: string;
  description: string;
  pros: string[];
  cons: string[];
  idealFor: string[];
}

export interface Comparison {
  id: string;
  title: string;
  description: string;
  sides: [ComparisonSide, ComparisonSide];
  verdict: string;
  relatedPrompts: string[];
}

export const comparisons: Comparison[] = [
  {
    id: "serverless-vs-containers",
    title: "Serverless vs. Managed Containers",
    description: "Choosing between the extreme flexibility of AWS Lambda and the control of Amazon ECS/EKS.",
    sides: [
      {
        name: "Serverless (AWS Lambda)",
        description: "Event-driven, pay-per-execution compute with zero server management.",
        pros: [
          "Zero operational overhead",
          "Infinite scaling (within limits)",
          "Cost-effective for intermittent workloads",
          "Fast time-to-market"
        ],
        cons: [
          "Cold starts (latency spikes)",
          "Execution time limits (15 mins)",
          "Opaque infrastructure",
          "Potential vendor lock-in"
        ],
        idealFor: [
          "Microservices",
          "Data processing pipelines",
          "Web & Mobile backends",
          "CRON jobs"
        ]
      },
      {
        name: "Containers (ECS/EKS on Fargate)",
        description: "Run Docker containers without managing the underlying EC2 instances.",
        pros: [
          "Consistent environment (Dev/Prod parity)",
          "No execution time limits",
          "Wider choice of languages & runtimes",
          "Standardized orchestration (K8s/Docker)"
        ],
        cons: [
          "Higher operational complexity",
          "Slower scaling compared to Lambda",
          "Fixed base cost for Fargate tasks",
          "Requires container management knowledge"
        ],
        idealFor: [
          "Long-running processes",
          "Legacy application migrations",
          "Heavy compute/memory tasks",
          "Standardized enterprise environments"
        ]
      }
    ],
    verdict: "Use Serverless for new, event-driven applications and small-to-medium APIs. Use Containers for long-running processes, complex dependencies, or when migrating existing monolithic applications.",
    relatedPrompts: ["serverless-api-starter", "event-driven-microservices"]
  },
  {
    id: "nosql-vs-rdbms",
    title: "NoSQL (DynamoDB) vs. RDBMS (RDS)",
    description: "Deciding between the rigid structure of SQL and the horizontal scalability of NoSQL.",
    sides: [
      {
        name: "NoSQL (Amazon DynamoDB)",
        description: "Key-value and document database that delivers single-digit millisecond performance at any scale.",
        pros: [
          "Infinite horizontal scaling",
          "No schema management required",
          "Built-in multi-region replication (Global Tables)",
          "Serverless (zero server management)"
        ],
        cons: [
          "Limited query flexibility (No complex JOINs)",
          "Requires Careful data modeling up-front",
          "Eventual consistency by default",
          "Costs can spike with inefficient access patterns"
        ],
        idealFor: [
          "High-traffic web apps",
          "User profile management",
          "Real-time metadata storage",
          "Session handling"
        ]
      },
      {
        name: "RDBMS (Amazon RDS/Aurora)",
        description: "Relational database services supporting MySQL, PostgreSQL, and SQL Server.",
        pros: [
          "ACID compliance and strong consistency",
          "Complex queries and JOINs",
          "Familiar SQL standard",
          "Flexible data modeling"
        ],
        cons: [
          "Vertical scaling limits",
          "Requires server/cluster management",
          "Expensive multi-region setup",
          "Connection limits can be a bottleneck for Lambda"
        ],
        idealFor: [
          "ERP/Financial systems",
          "Complex relational data",
          "Applications needing ad-hoc reporting",
          "CMS systems"
        ]
      }
    ],
    verdict: "Choose DynamoDB for high-scale, simple-query applications and serverless backends. Choose RDS/Aurora for complex data relationships, financial transactions, and applications requiring traditional SQL capabilities.",
    relatedPrompts: ["serverless-api-starter", "s3-image-processing-pipeline"]
  },
  {
    id: "event-driven-vs-rest",
    title: "Event-Driven vs. RESTful API",
    description: "Comparing synchronous direct calls with asynchronous decoupled communication.",
    sides: [
      {
        name: "RESTful (API Gateway + Lambda)",
        description: "Synchronous Request/Response communication.",
        pros: [
          "Simple to implement and debug",
          "Instant feedback for users",
          "Strongly typed interfaces (OpenAPI/Swagger)",
          "Well-understood by most developers"
        ],
        cons: [
          "Tightly coupled services",
          "Can lead to distributed monoliths",
          "Cascading failures (if a downstream service fails)",
          "Scalability bottlenecks in long chains"
        ],
        idealFor: [
          "Direct User Interfaces",
          "CRUD operations",
          "Internal micro-services (with low latency needs)",
          "Public-facing APIs"
        ]
      },
      {
        name: "Event-Driven (EventBridge / SQS)",
        description: "Asynchronous communication via events and messages.",
        pros: [
          "Highly decoupled services",
          "Increased system resilience",
          "Easy to add new event consumers",
          "Buffer bursts of traffic with queues"
        ],
        cons: [
          "Higher architectural complexity",
          "Asynchronous 'eventual' feedback",
          "Difficult to trace data flow (without X-Ray)",
          "Risk of duplicate event processing"
        ],
        idealFor: [
          "Order processing",
          "Payment workflows",
          "Background tasks",
          "Multi-service integration"
        ]
      }
    ],
    verdict: "REST is best for the 'front' of your application where users need immediate results. Event-driven is best for the 'back' of your system to ensure scalability and decoupling across multiple microservices.",
    relatedPrompts: ["event-driven-microservices", "s3-image-processing-pipeline"]
  }
];
