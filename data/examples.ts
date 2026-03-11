export interface Example {
  id: string;
  title: string;
  scenario: string;
  outputSummary: string;
  tags: string[];
}

export const examples: Example[] = [
  {
    id: "document-analysis-saas",
    title: "Startup SaaS Architecture",
    scenario: "I want to build a document analysis SaaS platform.",
    outputSummary: "The prompt generated a serverless architecture routing Users → CloudFront → API Gateway → Lambda Functions → DynamoDB & S3 Storage. It included security baselines (IAM least privilege, WAF, KMS encryption) and estimated costs at $80–$120/month.",
    tags: ["SaaS", "Serverless", "Document Analysis"]
  },
  {
    id: "startup-planning",
    title: "Web App Infrastructure Planning",
    scenario: "I want to build a SaaS web app with authentication, file uploads, and analytics dashboards. Expected 10,000 users.",
    outputSummary: "The prompt generated a scalable architecture using Amazon Cognito for auth, S3 for uploads, and QuickSight for analytics. It provided deployment steps and Terraform code.",
    tags: ["Web App", "Auth", "Analytics"]
  },
  {
    id: "cost-review",
    title: "AWS Cost Optimization Review",
    scenario: "A growing SaaS company noticed their AWS bill doubled in the last 3 months and needs immediate strategies to cut costs without impacting performance.",
    outputSummary: "The prompt analyzed their described stack and recommended migrating from NAT Gateways to VPC Endpoints for internal traffic, setting up lifecycle policies for S3 to move old backups to Glacier, and utilizing Graviton processors for their RDS instances, projecting a 35% cost reduction.",
    tags: ["FinOps", "S3", "Graviton"]
  }
];
