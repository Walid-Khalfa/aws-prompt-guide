const fs = require('fs');

const categories = [
  "AWS Foundations",
  "IAM and Security",
  "Networking and VPC",
  "Compute (EC2, Lambda, ECS, EKS)",
  "Storage (S3, EFS, EBS)",
  "Databases (RDS, DynamoDB, Aurora)",
  "Serverless Architectures",
  "DevOps and CI/CD",
  "Observability and Monitoring",
  "Cost Optimization (FinOps)",
  "AI and Machine Learning on AWS",
  "Data Engineering and Analytics",
  "Startup Architecture",
  "Enterprise Architecture",
  "Disaster Recovery and High Availability"
];

const detailedPrompts = [
  {
    id: "explain-regions-azs",
    title: "Explain AWS Regions and Availability Zones",
    category: "AWS Foundations",
    level: "Beginner",
    shortDescription: "Understand the core global infrastructure of AWS.",
    problemDescription: "New developers often struggle to understand how AWS physically distributes its data centers and how to design for high availability across them.",
    promptTemplate: "Act as a senior AWS cloud architect. Explain the concepts of AWS Regions, Availability Zones (AZs), and Local Zones to a beginner. Use a real-world analogy. Then, provide a simple rule of thumb for how to choose a Region and why deploying across multiple AZs is important for high availability.",
    exampleUseCase: "A junior developer needs to decide where to deploy their first EC2 instance and RDS database.",
    expectedOutput: "A clear explanation with an analogy (e.g., city vs. neighborhoods), rules for region selection (latency, compliance, cost), and a diagram description of a Multi-AZ setup.",
    keyServices: ["Global Infrastructure", "EC2", "RDS"]
  },
  {
    id: "least-privilege-iam",
    title: "Generate Least Privilege IAM Policy",
    category: "IAM and Security",
    level: "Intermediate",
    shortDescription: "Create secure IAM policies with exact permissions.",
    problemDescription: "Developers often use overly permissive policies like AdministratorAccess or AmazonS3FullAccess because writing exact JSON policies is tedious and error-prone.",
    promptTemplate: "Act as an AWS Security Specialist. I need a least-privilege IAM JSON policy for a [SERVICE] role. The role needs to perform the following actions: [LIST ACTIONS]. It should only have access to the following specific resources: [LIST ARNs]. Do not include any wildcard (*) permissions for actions or resources unless absolutely necessary. Explain each statement in the policy.",
    exampleUseCase: "Creating an IAM role for a Lambda function that only needs to read from a specific S3 bucket and write to a specific DynamoDB table.",
    expectedOutput: "A valid AWS IAM JSON policy with exact Action and Resource ARNs, plus a brief explanation of what each block allows.",
    keyServices: ["IAM", "S3", "DynamoDB"]
  },
  {
    id: "multi-region-tgw",
    title: "Design Multi-Region Transit Gateway",
    category: "Networking and VPC",
    level: "Advanced",
    shortDescription: "Architect global network routing with Transit Gateway.",
    problemDescription: "Enterprises expanding globally need to connect hundreds of VPCs across multiple regions and on-premises data centers without creating a complex peering mesh.",
    promptTemplate: "Act as a Principal AWS Network Architect. Design a multi-region network architecture using AWS Transit Gateway. The setup involves 3 regions (us-east-1, eu-west-1, ap-northeast-1), 50 VPCs per region, and 2 on-premises data centers connecting via Direct Connect. Explain how to configure TGW peering, route table propagation, and handle overlapping CIDR blocks. Provide a Terraform snippet for the TGW peering attachment.",
    exampleUseCase: "A global enterprise is migrating to AWS and needs a scalable hub-and-spoke network topology.",
    expectedOutput: "A detailed architectural design, routing strategy, CIDR management advice, and Terraform code for TGW peering.",
    keyServices: ["Transit Gateway", "VPC", "Direct Connect"]
  },
  {
    id: "choose-ec2-instance",
    title: "Choose the Right EC2 Instance Type",
    category: "Compute (EC2, Lambda, ECS, EKS)",
    level: "Beginner",
    shortDescription: "Select the optimal EC2 instance family for your workload.",
    problemDescription: "With hundreds of EC2 instance types available, developers often overprovision or choose the wrong family, leading to wasted money or poor performance.",
    promptTemplate: "Act as an AWS Cost and Compute Optimization Expert. I am deploying a [WORKLOAD TYPE, e.g., web server, machine learning model, database]. The application is [CPU/MEMORY/NETWORK] intensive. Recommend the top 3 EC2 instance families I should consider. Explain the differences between them, when to use Graviton (ARM) processors, and provide a cost-to-performance comparison.",
    exampleUseCase: "A developer is migrating a memory-intensive Redis cache to EC2 and doesn't know whether to use R6g, M6i, or T4g instances.",
    expectedOutput: "A ranked list of 3 instance families, an explanation of their use cases, and a recommendation on whether to use Graviton.",
    keyServices: ["EC2"]
  },
  {
    id: "s3-lifecycle-generator",
    title: "S3 Lifecycle Policy Generator",
    category: "Storage (S3, EFS, EBS)",
    level: "Intermediate",
    shortDescription: "Automate S3 storage tiering to save costs.",
    problemDescription: "Companies store terabytes of data in S3 Standard indefinitely, resulting in massive storage bills for data that is rarely accessed after 30 days.",
    promptTemplate: "Act as an AWS Storage Architect. Generate an S3 Lifecycle Configuration rule in JSON format. The rule should transition objects with the prefix [PREFIX] to S3 Standard-IA after [X] days, then to S3 Glacier Deep Archive after [Y] days, and finally expire (delete) them after [Z] days. Explain the cost implications of these transitions, including retrieval fees.",
    exampleUseCase: "Moving old application logs to cheaper storage tiers automatically after 30 and 90 days.",
    expectedOutput: "A valid S3 Lifecycle JSON configuration and a breakdown of storage vs. retrieval costs for the chosen tiers.",
    keyServices: ["S3"]
  },
  {
    id: "aurora-global-failover",
    title: "Aurora Global Database Failover Strategy",
    category: "Databases (RDS, DynamoDB, Aurora)",
    level: "Advanced",
    shortDescription: "Plan and execute cross-region database failovers.",
    problemDescription: "Designing a database architecture that can survive a full region outage with minimal RPO (Recovery Point Objective) and RTO (Recovery Time Objective) is highly complex.",
    promptTemplate: "Act as a Principal AWS Database Specialist. Outline a comprehensive disaster recovery and failover strategy using Amazon Aurora Global Database. Explain the difference between managed planned failover and unplanned manual failover. Provide a step-by-step runbook for executing an unplanned failover, including how to handle application connection string updates and Route53 DNS routing.",
    exampleUseCase: "A financial services company needs to ensure their primary transactional database can fail over to a secondary region in under 5 minutes.",
    expectedOutput: "A detailed DR strategy, RPO/RTO estimates, and a step-by-step failover runbook.",
    keyServices: ["Aurora", "Route 53"]
  },
  {
    id: "simple-lambda-api",
    title: "Build a Simple Lambda API",
    category: "Serverless Architectures",
    level: "Beginner",
    shortDescription: "Create your first serverless REST API.",
    problemDescription: "Beginners struggle to connect API Gateway to AWS Lambda and handle the request/response payload formats correctly.",
    promptTemplate: "Act as a Serverless Developer. Provide a complete example of a simple REST API using AWS API Gateway and AWS Lambda (Node.js). The API should accept a POST request with a JSON body, process it, and return a 200 OK response with a JSON payload. Include the Lambda function code and explain how the API Gateway proxy integration works.",
    exampleUseCase: "Creating a simple webhook endpoint to receive data from a third-party service.",
    expectedOutput: "Node.js Lambda code, an explanation of the event object, and steps to configure API Gateway.",
    keyServices: ["Lambda", "API Gateway"]
  },
  {
    id: "codepipeline-cicd",
    title: "Create a CI/CD Pipeline with CodePipeline",
    category: "DevOps and CI/CD",
    level: "Intermediate",
    shortDescription: "Automate deployments with AWS native CI/CD tools.",
    problemDescription: "Setting up a secure, automated pipeline that pulls from GitHub, builds a Docker image, and deploys to ECS requires coordinating multiple AWS services.",
    promptTemplate: "Act as an AWS DevOps Engineer. Design a CI/CD pipeline using AWS CodePipeline, CodeBuild, and CodeDeploy. The pipeline should trigger on a push to the 'main' branch in GitHub, build a Docker image, push it to ECR, and deploy it to an ECS Fargate cluster. Provide the buildspec.yml file for the CodeBuild step and explain the IAM permissions required for the pipeline.",
    exampleUseCase: "Automating the deployment of a containerized Node.js application to ECS Fargate.",
    expectedOutput: "Architecture of the pipeline, a complete buildspec.yml, and a list of required IAM roles.",
    keyServices: ["CodePipeline", "CodeBuild", "ECS", "ECR"]
  },
  {
    id: "finops-tagging-strategy",
    title: "FinOps Tagging and Cost Allocation",
    category: "Cost Optimization (FinOps)",
    level: "Advanced",
    shortDescription: "Design an enterprise-grade AWS tagging strategy.",
    problemDescription: "Without a strict tagging strategy, enterprises cannot accurately allocate cloud costs to specific departments, projects, or environments.",
    promptTemplate: "Act as an Enterprise FinOps Lead. Design a comprehensive AWS tagging strategy for cost allocation. Define the mandatory tags (e.g., CostCenter, Environment, Owner). Explain how to enforce these tags using AWS Organizations Service Control Policies (SCPs) and AWS Tag Policies. Provide an example SCP JSON that denies the creation of EC2 instances if the 'Environment' tag is missing.",
    exampleUseCase: "A large enterprise needs to charge back AWS costs to 50 different internal product teams.",
    expectedOutput: "A tagging framework, explanation of AWS Cost Explorer integration, and a valid SCP JSON policy.",
    keyServices: ["AWS Organizations", "Billing", "EC2"]
  },
  {
    id: "bedrock-rag-app",
    title: "Deploy a RAG Application with Bedrock",
    category: "AI and Machine Learning on AWS",
    level: "Intermediate",
    shortDescription: "Build a Retrieval-Augmented Generation AI app.",
    problemDescription: "Developers want to build generative AI applications using their own company data but don't know how to connect LLMs to a vector database securely on AWS.",
    promptTemplate: "Act as an AWS AI/ML Solutions Architect. Explain how to build a Retrieval-Augmented Generation (RAG) application using Amazon Bedrock and Amazon OpenSearch Serverless as the vector database. Provide a high-level architecture diagram description. Then, write a Python code snippet using Boto3 and LangChain to query the vector database and pass the context to a Claude model in Bedrock.",
    exampleUseCase: "Building an internal company chatbot that can answer questions based on PDF HR documents.",
    expectedOutput: "Architecture description, explanation of the RAG workflow, and a Python/Boto3 code snippet.",
    keyServices: ["Bedrock", "OpenSearch", "Lambda"]
  }
];

let allPrompts = [...detailedPrompts];

let idCounter = 11;
for (let i = 0; i < 90; i++) {
  const category = categories[i % categories.length];
  
  let level = "Beginner";
  if (allPrompts.filter(p => p.level === "Beginner").length < 35) {
    level = "Beginner";
  } else if (allPrompts.filter(p => p.level === "Intermediate").length < 35) {
    level = "Intermediate";
  } else {
    level = "Advanced";
  }

  allPrompts.push({
    id: `generated-prompt-${idCounter}`,
    title: `AWS ${category} Task ${idCounter}`,
    category: category,
    level: level,
    shortDescription: `A practical prompt for ${category} at the ${level} level.`,
    problemDescription: `Developers often need help with ${category} tasks. This prompt provides structured guidance.`,
    promptTemplate: `Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the ${category} domain. Include best practices, security considerations, and infrastructure as code if applicable.`,
    exampleUseCase: `Implementing a standard pattern for ${category}.`,
    expectedOutput: `A comprehensive guide, architecture explanation, and code snippets.`,
    keyServices: [category.split(' ')[0]]
  });
  idCounter++;
}

const fileContent = `export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';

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
}

export const prompts: Prompt[] = ${JSON.stringify(allPrompts, null, 2)};
`;

fs.writeFileSync('./data/prompts.ts', fileContent);
console.log("Generated prompts.ts with " + allPrompts.length + " prompts.");
