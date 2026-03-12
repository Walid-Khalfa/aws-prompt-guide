export interface Service {
  id: string;
  name: string;
  category: string;
  description: string;
  longDescription: string;
  icon: string; // Lucide icon name or path
  wellArchitectedPillar: string;
  bestPractices: string[];
  commonUseCases: string[];
  relatedPrompts: string[]; // Prompt IDs
}

export const services: Service[] = [
  {
    id: "s3",
    name: "Amazon S3",
    category: "Storage",
    description: "Scalable object storage for any amount of data.",
    longDescription: "Amazon Simple Storage Service (Amazon S3) is an object storage service that offers industry-leading scalability, data availability, security, and performance. It's designed for 99.999999999% (11 9's) of durability.",
    icon: "database",
    wellArchitectedPillar: "Cost Optimization & Reliability",
    bestPractices: [
      "Use S3 Lifecycle policies to transition objects to cheaper storage classes.",
      "Enable S3 Versioning to protect against accidental deletions.",
      "Use S3 Bucket Policies to enforce least-privilege access.",
      "Enable S3 Object Lock for data that requires WORM (Write Once Read Many) compliance."
    ],
    commonUseCases: [
      "Static Website Hosting",
      "Data Lakes",
      "Backup and Restore",
      "Media Hosting"
    ],
    relatedPrompts: ["s3-image-processing-pipeline", "serverless-api-starter"]
  },
  {
    id: "lambda",
    name: "AWS Lambda",
    category: "Compute",
    description: "Run code without thinking about servers.",
    longDescription: "AWS Lambda is a serverless, event-driven compute service that lets you run code for virtually any type of application or backend service without provisioning or managing servers.",
    icon: "zap",
    wellArchitectedPillar: "Performance Efficiency & Cost Optimization",
    bestPractices: [
      "Keep function code small and focused.",
      "Use Environment Variables for configuration.",
      "Optimize memory allocation using AWS Compute Optimizer.",
      "Implement proper error handling and retries."
    ],
    commonUseCases: [
      "Real-time File Processing",
      "Backend API Logic",
      "Automation Tasks",
      "IoT Backend"
    ],
    relatedPrompts: ["serverless-api-starter", "event-driven-microservices", "s3-image-processing-pipeline"]
  },
  {
    id: "dynamodb",
    name: "Amazon DynamoDB",
    category: "Database",
    description: "NoSQL database for single-digit millisecond performance at any scale.",
    longDescription: "Amazon DynamoDB is a fully managed, serverless, key-value NoSQL database designed to run high-performance applications at any scale.",
    icon: "server",
    wellArchitectedPillar: "Reliability & Performance Efficiency",
    bestPractices: [
      "Choose a partition key with high cardinality.",
      "Use Global Secondary Indexes (GSIs) for flexible querying.",
      "Enable Point-In-Time Recovery (PITR) for data protection.",
      "Use DynamoDB Streams for event-driven architectures."
    ],
    commonUseCases: [
      "User Profiles",
      "Shopping Carts",
      "Game State",
      "Metadata Storage"
    ],
    relatedPrompts: ["serverless-api-starter", "event-driven-microservices", "s3-image-processing-pipeline"]
  },
  {
    id: "iam",
    name: "AWS IAM",
    category: "Security",
    description: "Securely manage access to AWS services and resources.",
    longDescription: "AWS Identity and Access Management (IAM) provides fine-grained access control across all of AWS. With IAM, you can specify who can access which services and resources, and under which conditions.",
    icon: "shield",
    wellArchitectedPillar: "Security",
    bestPractices: [
      "Apply least-privilege permissions.",
      "Use IAM Roles instead of IAM Users whenever possible.",
      "Enable Multi-Factor Authentication (MFA) for all users.",
      "Regularly rotate credentials and audit permissions."
    ],
    commonUseCases: [
      "Cross-account Access",
      "Identity Federation",
      "Granular Resource Control",
      "Temporary Security Credentials"
    ],
    relatedPrompts: ["iam-policy-generator", "github-actions-aws-pipeline", "zero-trust-security"]
  },
  {
    id: "vpc",
    name: "Amazon VPC",
    category: "Networking",
    description: "Logically isolated section of the AWS Cloud.",
    longDescription: "Amazon Virtual Private Cloud (Amazon VPC) gives you full control over your virtual networking environment, including resource placement, connectivity, and security.",
    icon: "network",
    wellArchitectedPillar: "Reliability & Security",
    bestPractices: [
      "Use multiple Availability Zones for high availability.",
      "Implement a multi-tier architecture with public and private subnets.",
      "Use VPC Endpoints to connect to AWS services privately.",
      "Enable VPC Flow Logs for network auditing and troubleshooting."
    ],
    commonUseCases: [
      "Hybrid Cloud Connectivity",
      "Internal Application Hosting",
      "Network Security Micro-segmentation",
      "Enterprise Grade Isolation"
    ],
    relatedPrompts: ["vpc-architecture-generator", "zero-trust-security"]
  },
  {
    id: "api-gateway",
    name: "Amazon API Gateway",
    category: "Networking",
    description: "Create, maintain, and secure APIs at any scale.",
    longDescription: "Amazon API Gateway is a fully managed service that makes it easy for developers to create, publish, maintain, monitor, and secure APIs at any scale.",
    icon: "globe",
    wellArchitectedPillar: "Performance Efficiency & Security",
    bestPractices: [
      "Use API keys and usage plans for throttling.",
      "Enable CloudWatch logging for API monitoring.",
      "Use custom domains for production APIs.",
      "Implement caching to reduce backend load."
    ],
    commonUseCases: [
      "RESTful Backend APIs",
      "WebSocket Real-time Apps",
      "Third-party Data Access",
      "Internal Service Communication"
    ],
    relatedPrompts: ["serverless-api-starter", "event-driven-microservices"]
  }
];
