export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Prompt {
  id: string;
  title: string;
  category: string;
  level: SkillLevel;
  shortDescription: string;
  problemDescription: string;
  promptTemplate: string;
  exampleUseCase: string;
  expectedOutput: string;
  keyServices: string[];
  // Competition-required fields
  prerequisites?: string[];
  troubleshootingTips?: string[];
  wellArchitectedAlignment?: {
    security?: string;
    reliability?: string;
    performance?: string;
    costOptimization?: string;
    operationalExcellence?: string;
  };
}

export type PromptSummary = Pick<
  Prompt,
  'id' | 'title' | 'category' | 'level' | 'shortDescription' | 'keyServices' | 'promptTemplate'
>;

export const prompts: Prompt[] = [
  {
    "id": "serverless-api-starter",
    "title": "Production-Ready Serverless API Starter",
    "category": "Serverless Architectures",
    "level": "Beginner",
    "shortDescription": "Build a complete serverless REST API with authentication and observability.",
    "problemDescription": "Eliminate manual setup for API Gateway, Lambda, and DynamoDB. Provides a secure-by-default foundation with Cognito authentication and CloudWatch observability.",
    "promptTemplate": "Create a production-ready serverless REST API on AWS with the following specifications:\n\n1. Use Amazon API Gateway (REST API) as the entry point.\n2. Implement CRUD operations for a 'Products' resource using AWS Lambda (Node.js 18+).\n3. Use Amazon DynamoDB as the persistent data store with a partition key of 'productId'.\n4. Secure the API using an Amazon Cognito User Pool Authorizer.\n5. Enable AWS X-Ray for distributed tracing and CloudWatch Logs for detailed logging.\n6. Provide a complete Terraform configuration for all infrastructure components.\n7. Include a sample Lambda function that demonstrates best practices for error handling and performance.\n",
    "exampleUseCase": "A startup needs a scalable backend for a mobile app with user authentication and high availability.",
    "expectedOutput": "Complete Terraform configuration, Lambda code, and a fully functional API with authentication and monitoring.",
    "keyServices": ["AWS Lambda", "Amazon API Gateway", "Amazon DynamoDB", "Amazon Cognito", "AWS X-Ray", "Amazon CloudWatch"],
    "prerequisites": ["AWS Account", "AWS CLI", "Terraform", "Node.js 18+"],
    "troubleshootingTips": [
      "Verify Cognito User Pool Client ID matches environment variables",
      "Ensure Lambda execution role has DynamoDB:PutItem permissions",
      "Check API Gateway logs for 5XX errors and trace with X-Ray"
    ],
    "wellArchitectedAlignment": {
      "security": "Cognito authentication and least-privilege IAM roles ensure secure access.",
      "reliability": "Multi-AZ deployment and CloudWatch alarms provide high availability.",
      "performance": "Optimized Lambda memory and DynamoDB on-demand capacity.",
      "costOptimization": "Pay-as-you-go pricing with serverless components.",
      "operationalExcellence": "Structured logging and distributed tracing enable rapid debugging."
    }
  },
  {
    "id": "iam-policy-generator",
    "title": "Least-Privilege IAM Policy Generator",
    "category": "IAM and Security",
    "level": "Intermediate",
    "shortDescription": "Create secure IAM policies with exact permissions based on natural language.",
    "problemDescription": "Developers often use overly permissive policies like AdministratorAccess because writing exact JSON policies is tedious and error-prone.",
    "promptTemplate": "Act as an AWS Security Specialist. Generate a least-privilege IAM JSON policy for a role that needs to perform specifically: [ACTIONS] on [RESOURCES]. Do not include any wildcard (*) permissions unless absolutely necessary for the service (like logs:*). Explain each statement in the policy and provide validation steps using the IAM Policy Simulator. Also, provide the corresponding Terraform 'aws_iam_policy' resource.",
    "exampleUseCase": "Creating an IAM role for a Lambda function that only needs to read from a specific S3 bucket and write to a specific DynamoDB table.",
    "expectedOutput": "A valid AWS IAM JSON policy with exact Action and Resource ARNs, plus a brief explanation of what each block allows.",
    "keyServices": ["IAM", "IAM Access Analyzer", "IAM Policy Simulator", "AWS CloudTrail"],
    "prerequisites": ["AWS account with IAM permissions", "Detailed knowledge of target resource ARNs"],
    "troubleshootingTips": [
      "If access is denied, verify the principal has the exact Action and Resource ARN",
      "Use IAM Access Analyzer to identify policies that grant broader access than needed",
      "Test policies in a non-production environment first using IAM Policy Simulator"
    ],
    "wellArchitectedAlignment": {
      "security": "Follows the principle of least privilege, reducing the blast radius of potential compromises.",
      "operationalExcellence": "Well-documented policies help teams understand permission boundaries clearly."
    }
  },
  {
    "id": "vpc-architecture-generator",
    "title": "Multi-AZ VPC Architecture Generator",
    "category": "Networking and VPC",
    "level": "Intermediate",
    "shortDescription": "Design a high-availability VPC with public, private, and database tiers.",
    "problemDescription": "Designing a secure VPC requires complex CIDR calculations, subnet layouts, and routing configurations that are difficult to get right the first time.",
    "promptTemplate": "Design a production-ready VPC with the following requirements: 3 Availability Zones, public subnets for load balancers, private subnets for application servers, and isolated database subnets. Include NAT Gateways (one per AZ for redundancy), an Internet Gateway, and VPC Endpoints for S3 and DynamoDB. Provide the complete Terraform code using the 'terraform-aws-modules/vpc/aws' module, a CIDR calculation table, and VPC Flow Logs configuration.",
    "exampleUseCase": "Setting up the network foundation for a new enterprise application that requires high availability and strict network isolation.",
    "expectedOutput": "Complete Terraform VPC configuration, CIDR allocation table, and security group definitions for a 3-tier architecture.",
    "keyServices": ["Amazon VPC", "NAT Gateway", "VPC Endpoints", "Internet Gateway", "Route 53"],
    "prerequisites": ["Knowledge of IP addressing and CIDR", "Basic Terraform familiarity"],
    "troubleshootingTips": [
      "Ensure outbound rules allow traffic to NAT Gateways from private subnets",
      "Verify that VPC Endpoints are accessible from the correct subnets",
      "Check Route Tables if instances cannot reach the internet for updates"
    ],
    "wellArchitectedAlignment": {
      "reliability": "Redundant NAT Gateways and Multi-AZ subnet layout prevent single points of failure.",
      "security": "Strict network isolation between tiers and VPC Flow Logs for auditing.",
      "performance": "VPC Endpoints keep traffic within the AWS network, reducing latency."
    }
  },
  {
    "id": "github-actions-aws-pipeline",
    "title": "GitHub Actions to AWS Deployment Pipeline",
    "category": "DevOps and CI/CD",
    "level": "Intermediate",
    "shortDescription": "Create secure CI/CD pipelines using OIDC authentication.",
    "problemDescription": "Traditional CI/CD setups often rely on long-lived AWS access keys stored in GitHub Secrets, which poses a significant security risk.",
    "promptTemplate": "Create a secure GitHub Actions workflow to deploy a [SERVICE TYPE, e.g., Lambda function] to AWS. Use OIDC (OpenID Connect) for authentication to eliminate the need for AWS access keys. Include steps to run unit tests, linting, and deploy via Terraform. Provide the YAML workflow file and the Terraform code needed to set up the OIDC Identity Provider and IAM roles in AWS.",
    "exampleUseCase": "A DevOps team wanting to modernize their CI/CD and improve security by moving away from long-lived credentials.",
    "expectedOutput": "Complete GitHub Actions YAML workflow and Terraform code for OIDC federation and deployment roles.",
    "keyServices": ["AWS IAM", "GitHub Actions", "Terraform", "AWS CloudTrail"],
    "prerequisites": ["GitHub repository", "AWS Account admin access to set up OIDC provider"],
    "troubleshootingTips": [
      "Ensure the 'sub' claim in the IAM role trust policy matches your GitHub repo path",
      "Verify the OIDC provider's audience (sts.amazonaws.com) is correctly configured",
      "Check CloudTrail 'AssumeRoleWithWebIdentity' events for authentication failures"
    ],
    "wellArchitectedAlignment": {
      "security": "OIDC federation provides short-lived credentials, following security best practices.",
      "operationalExcellence": "Automated deployments ensure consistency across development, staging, and production."
    }
  },
  {
    "id": "cost-anomaly-detection",
    "title": "AWS Cost Anomaly Detection System",
    "category": "Cost Optimization (FinOps)",
    "level": "Intermediate",
    "shortDescription": "Implement comprehensive cost monitoring with automated alerts.",
    "problemDescription": "Unforeseen AWS costs can arise quickly due to scaling errors, developer mistakes, or security breaches. Manual monitoring is often too slow.",
    "promptTemplate": "Implement an AWS Cost Anomaly Detection system. Include configuration for AWS Budgets with multiple thresholds (50%, 80%, 100%), Cost Anomaly Detection monitors for all services, and an SNS topic for alerts. provide a Lambda function that triggers on anomalies to log details and notify a Slack channel. Also, include a CloudWatch dashboard for cost visualization.",
    "exampleUseCase": "A FinOps lead needs to ensure the company never gets a 'surprise' bill at the end of the month.",
    "expectedOutput": "Terraform for budgets and anomaly monitors, alert Lambda code, and a cost dashboard definition.",
    "keyServices": ["AWS Budgets", "Cost Anomaly Detection", "AWS Cost Explorer", "Amazon SNS", "AWS Lambda"],
    "prerequisites": ["Permission to access Billing and Cost Management data"],
    "troubleshootingTips": [
      "Anomalies can take 24 hours to appear in Cost Explorer - check daily",
      "Adjust detection thresholds to reduce noise from expected usage spikes",
      "Ensure Slack webhook URL is correctly encrypted in Lambda environment variables"
    ],
    "wellArchitectedAlignment": {
      "costOptimization": "Proactive detection of cost spikes can save thousands in accidental spend.",
      "operationalExcellence": "Automated monitoring reduces the burden on Finance and DevOps teams."
    }
  },
  {
    "id": "event-driven-microservices",
    "title": "Event-Driven Microservices Architecture",
    "category": "Serverless Architectures",
    "level": "Advanced",
    "shortDescription": "Build resilient decoupled systems with EventBridge and SQS.",
    "problemDescription": "Tightly coupled microservices suffer from cascading failures and difficult scaling. Event-driven architectures solve this but are complex to design.",
    "promptTemplate": "Create a production-ready event-driven microservices architecture on AWS. Use Amazon EventBridge as the central event bus, SQS for decoupling, and Lambda for processing. Define event schemas using the CloudEvents specification. Implement the Saga pattern for a distributed transaction involving Order, Payment, and Inventory services. Include Terraform for the event bus, rules, and queues, plus Python Lambda code with structured logging.",
    "exampleUseCase": "An e-commerce platform where order creation must trigger payment, inventory, and notification services independently.",
    "expectedOutput": "EventBridge configuration, SQS/DLQ setup, Saga workflow definition (Step Functions), and event-handling Lambda code.",
    "keyServices": ["Amazon EventBridge", "Amazon SQS", "AWS Step Functions", "AWS Lambda", "Amazon DynamoDB"],
    "prerequisites": ["Advanced understanding of microservices patterns", "Familiarity with distributed transactions"],
    "troubleshootingTips": [
      "Use EventBridge Archives to replay events for debugging or recovery",
      "Always configure Dead-Letter Queues (DLQs) for failed event processing",
      "Implement idempotency in Lambda functions using an event ID in DynamoDB"
    ],
    "wellArchitectedAlignment": {
      "reliability": "Asynchronous communication and retries ensure system resilience.",
      "performance": "Independent scaling of services based on event load.",
      "operationalExcellence": "Event registry and distributed tracing provide high visibility."
    }
  },
  {
    "id": "s3-image-processing-pipeline",
    "title": "S3 Event-Driven Image Processing Pipeline",
    "category": "Serverless Architectures",
    "level": "Intermediate",
    "shortDescription": "Create a serverless pipeline with thumbnails and AI analysis.",
    "problemDescription": "Manually processing images is slow and inefficient. This pipeline automates optimization and analysis immediately upon upload.",
    "promptTemplate": "Create a serverless image processing pipeline on AWS. Trigger a Step Functions workflow when an image is uploaded to an S3 bucket. The workflow should: 1. Validate the image format. 2. Generate small/medium/large thumbnails. 3. Optimize the original image (WebP/compression). 4. Use Amazon Rekognition to detect labels and moderate content. 5. Store metadata in DynamoDB. Provide the ASL for Step Functions and Python code for all Lambda tasks.",
    "exampleUseCase": "A social media or e-commerce platform needing automated image handling and moderation for user uploads.",
    "expectedOutput": "Complete S3-triggered workflow, Lambda functions for image manipulation, and Rekognition integration code.",
    "keyServices": ["Amazon S3", "AWS Step Functions", "AWS Lambda", "Amazon Rekognition", "Amazon DynamoDB", "Amazon CloudFront"],
    "prerequisites": ["Python 3.11+", "Basic understanding of image processing libraries (Pillow)"],
    "troubleshootingTips": [
      "Increase Lambda memory for large images to avoid out-of-memory errors",
      "Implement Step Functions retries with exponential backoff for Rekognition calls",
      "Verify CloudFront OAI (Origin Access Identity) is correctly configured for privacy"
    ],
    "wellArchitectedAlignment": {
      "performance": "CloudFront CDN provides global low-latency delivery for processed images.",
      "security": "Automatic content moderation with Rekognition protects against inappropriate uploads.",
      "costOptimization": "S3 Lifecycle policies can move old images to cheaper storage tiers."
    }
  },
  {
    "id": "zero-trust-security",
    "title": "Zero-Trust Network Security Setup",
    "category": "IAM and Security",
    "level": "Advanced",
    "shortDescription": "Implement zero-trust security with PrivateLink and SSM.",
    "problemDescription": "Traditional 'castle and moat' security is no longer sufficient. This setup assumes breach and verifies every request regardless of network location.",
    "promptTemplate": "Design a zero-trust network architecture on AWS. Create a VPC with no Internet Gateway. Use Interface VPC Endpoints (PrivateLink) for all AWS service access. Replace SSH with AWS Systems Manager (SSM) Session Manager for instance access. Implement least-privilege Security Groups and restrictive VPC Endpoint Policies. Provide Terraform for the entire setup and an Operational Runbook for day-2 security operations.",
    "exampleUseCase": "A healthcare provider needing to meet strict HIPAA compliance by isolating their network from the public internet.",
    "expectedOutput": "VPC-only architecture, SSM-based management setup, and comprehensive endpoint policies.",
    "keyServices": ["Amazon VPC", "VPC Endpoints (PrivateLink)", "AWS Systems Manager", "AWS KMS", "AWS Security Hub", "Amazon GuardDuty"],
    "prerequisites": ["Advanced networking and IAM knowledge", "Strict security requirements"],
    "troubleshootingTips": [
      "If SSM won't connect, verify the instance has the required IAM profile and VPC endpoints",
      "Check VPC Endpoint policies if service calls return AccessDenied despite correct IAM",
      "Remember NACLs are stateless - ensure you allow return traffic for ephemeral ports"
    ],
    "wellArchitectedAlignment": {
      "security": "Completely eliminates public internet exposure for sensitive workloads.",
      "operationalExcellence": "Automated security monitoring with GuardDuty and Security Hub.",
      "reliability": "Multi-AZ VPC endpoints ensure consistent access to services."
    }
  },
  {
    "id": "rightsizing-advisor",
    "title": "Right-Sizing Advisor for EC2 & RDS",
    "category": "Cost Optimization (FinOps)",
    "level": "Advanced",
    "shortDescription": "Automate cost savings through metric-driven right-sizing.",
    "problemDescription": "Infrastructure overprovisioning is the #1 cause of cloud waste. This tool identifies and fixes it automatically.",
    "promptTemplate": "Implement an automated right-sizing advisor for EC2 and RDS. Fetch CloudWatch utilization metrics (CPU, Memory, IOPS) over the last 14 days. Assign a confidence score based on data quality. Generate recommendations for smaller instance types across families (e.g., move from M to T or R to X). Provide an approval workflow and a Lambda function to execute changes safely with automated snapshots. Include a rollback plan in case of performance degradation.",
    "exampleUseCase": "A multi-account enterprise looking to reduce its monthly AWS bill by 30% without affecting performance.",
    "expectedOutput": "Analysis engine code (Python), recommendation database schema, and execution/rollback Lambda functions.",
    "keyServices": ["Amazon CloudWatch", "AWS Lambda", "Amazon DynamoDB", "Amazon EC2", "Amazon RDS", "AWS EventBridge"],
    "prerequisites": ["14+ days of metrics data", "Permissions to modify instance types and take snapshots"],
    "troubleshootingTips": [
      "Use AWS Compute Optimizer for additional data-driven recommendations",
      "Test right-sizing in dev/staging environments before production and monitor latency",
      "Consider burstable performance instances for workloads with unpredictable spikes"
    ],
    "wellArchitectedAlignment": {
      "costOptimization": "Matching resource size to workload requirements maximizes ROI.",
      "performance": "Ensures instances are not 'under-provisioned', preventing bottlenecking.",
      "reliability": "Snapshots before changes enable rapid recovery if performance drops."
    }
  },
  {
    "id": "observability-dashboard-kit",
    "title": "Full-Stack Observability Dashboard Kit",
    "category": "AWS Foundations",
    "level": "Advanced",
    "shortDescription": "Comprehensive observability for multi-service AWS apps.",
    "problemDescription": "Disjointed monitoring leads to high MTTR. This kit provides a unified view across infrastructure, applications, and business metrics.",
    "promptTemplate": "Create a production-ready observability dashboard kit for a multi-service AWS application. provide 5 CloudWatch Dashboards: Executive (KPIs), Operations (System Health), Performance (Latency/Errors), Infrastructure (EC2/RDS), and Service-Specific. Include X-Ray tracing configuration, composite alarms, and saved CloudWatch Logs Insights queries for common incident patterns. Provide detailed runbooks for High CPU, High Error Rate, and Database failure scenarios.",
    "exampleUseCase": "An SRE team building out their 'Single Pane of Glass' to monitor a complex e-commerce application.",
    "expectedOutput": "Complete CloudWatch dashboard JSON definitions, Terraform for alarms, and 5 detailed runbook documents.",
    "keyServices": ["Amazon CloudWatch", "AWS X-Ray", "Amazon CloudWatch Logs", "Amazon SNS", "Amazon CloudWatch Synthetics"],
    "prerequisites": ["Structured JSON logging in application", "Existing multi-service architecture"],
    "troubleshootingTips": [
      "Use Composite Alarms to reduce 'alert fatigue' during multiple resource failures",
      "Propagate Trace IDs across all microservices for end-to-end visibility",
      "Regularly review 'Burn Rate' alerts to manage your SLO/Error Budget effectively"
    ],
    "wellArchitectedAlignment": {
      "operationalExcellence": "Actionable runbooks and unified monitoring improve incident response speed.",
      "reliability": "SLO tracking help balance feature delivery with platform stability.",
      "performance": "P95/P99 latency tracking identifies slow user experiences immediately."
    }
  }
];

export const promptSummaries: PromptSummary[] = prompts.map(
  ({ id, title, category, level, shortDescription, keyServices, promptTemplate }) => ({
    id,
    title,
    category,
    level,
    shortDescription,
    keyServices,
    promptTemplate,
  })
);
