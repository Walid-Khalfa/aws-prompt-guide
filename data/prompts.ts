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
}

export const prompts: Prompt[] = [
  {
    "id": "explain-regions-azs",
    "title": "Explain AWS Regions and Availability Zones",
    "category": "AWS Foundations",
    "level": "Beginner",
    "shortDescription": "Understand the core global infrastructure of AWS.",
    "problemDescription": "New developers often struggle to understand how AWS physically distributes its data centers and how to design for high availability across them.",
    "promptTemplate": "Act as a senior AWS cloud architect. Explain the concepts of AWS Regions, Availability Zones (AZs), and Local Zones to a beginner. Use a real-world analogy. Then, provide a simple rule of thumb for how to choose a Region and why deploying across multiple AZs is important for high availability.",
    "exampleUseCase": "A junior developer needs to decide where to deploy their first EC2 instance and RDS database.",
    "expectedOutput": "A clear explanation with an analogy (e.g., city vs. neighborhoods), rules for region selection (latency, compliance, cost), and a diagram description of a Multi-AZ setup.",
    "keyServices": [
      "Global Infrastructure",
      "EC2",
      "RDS"
    ]
  },
  {
    "id": "least-privilege-iam",
    "title": "Generate Least Privilege IAM Policy",
    "category": "IAM and Security",
    "level": "Intermediate",
    "shortDescription": "Create secure IAM policies with exact permissions.",
    "problemDescription": "Developers often use overly permissive policies like AdministratorAccess or AmazonS3FullAccess because writing exact JSON policies is tedious and error-prone.",
    "promptTemplate": "Act as an AWS Security Specialist. I need a least-privilege IAM JSON policy for a [SERVICE] role. The role needs to perform the following actions: [LIST ACTIONS]. It should only have access to the following specific resources: [LIST ARNs]. Do not include any wildcard (*) permissions for actions or resources unless absolutely necessary. Explain each statement in the policy.",
    "exampleUseCase": "Creating an IAM role for a Lambda function that only needs to read from a specific S3 bucket and write to a specific DynamoDB table.",
    "expectedOutput": "A valid AWS IAM JSON policy with exact Action and Resource ARNs, plus a brief explanation of what each block allows.",
    "keyServices": [
      "IAM",
      "S3",
      "DynamoDB"
    ]
  },
  {
    "id": "multi-region-tgw",
    "title": "Design Multi-Region Transit Gateway",
    "category": "Networking and VPC",
    "level": "Advanced",
    "shortDescription": "Architect global network routing with Transit Gateway.",
    "problemDescription": "Enterprises expanding globally need to connect hundreds of VPCs across multiple regions and on-premises data centers without creating a complex peering mesh.",
    "promptTemplate": "Act as a Principal AWS Network Architect. Design a multi-region network architecture using AWS Transit Gateway. The setup involves 3 regions (us-east-1, eu-west-1, ap-northeast-1), 50 VPCs per region, and 2 on-premises data centers connecting via Direct Connect. Explain how to configure TGW peering, route table propagation, and handle overlapping CIDR blocks. Provide a Terraform snippet for the TGW peering attachment.",
    "exampleUseCase": "A global enterprise is migrating to AWS and needs a scalable hub-and-spoke network topology.",
    "expectedOutput": "A detailed architectural design, routing strategy, CIDR management advice, and Terraform code for TGW peering.",
    "keyServices": [
      "Transit Gateway",
      "VPC",
      "Direct Connect"
    ]
  },
  {
    "id": "choose-ec2-instance",
    "title": "Choose the Right EC2 Instance Type",
    "category": "Compute (EC2, Lambda, ECS, EKS)",
    "level": "Beginner",
    "shortDescription": "Select the optimal EC2 instance family for your workload.",
    "problemDescription": "With hundreds of EC2 instance types available, developers often overprovision or choose the wrong family, leading to wasted money or poor performance.",
    "promptTemplate": "Act as an AWS Cost and Compute Optimization Expert. I am deploying a [WORKLOAD TYPE, e.g., web server, machine learning model, database]. The application is [CPU/MEMORY/NETWORK] intensive. Recommend the top 3 EC2 instance families I should consider. Explain the differences between them, when to use Graviton (ARM) processors, and provide a cost-to-performance comparison.",
    "exampleUseCase": "A developer is migrating a memory-intensive Redis cache to EC2 and doesn't know whether to use R6g, M6i, or T4g instances.",
    "expectedOutput": "A ranked list of 3 instance families, an explanation of their use cases, and a recommendation on whether to use Graviton.",
    "keyServices": [
      "EC2"
    ]
  },
  {
    "id": "s3-lifecycle-generator",
    "title": "S3 Lifecycle Policy Generator",
    "category": "Storage (S3, EFS, EBS)",
    "level": "Intermediate",
    "shortDescription": "Automate S3 storage tiering to save costs.",
    "problemDescription": "Companies store terabytes of data in S3 Standard indefinitely, resulting in massive storage bills for data that is rarely accessed after 30 days.",
    "promptTemplate": "Act as an AWS Storage Architect. Generate an S3 Lifecycle Configuration rule in JSON format. The rule should transition objects with the prefix [PREFIX] to S3 Standard-IA after [X] days, then to S3 Glacier Deep Archive after [Y] days, and finally expire (delete) them after [Z] days. Explain the cost implications of these transitions, including retrieval fees.",
    "exampleUseCase": "Moving old application logs to cheaper storage tiers automatically after 30 and 90 days.",
    "expectedOutput": "A valid S3 Lifecycle JSON configuration and a breakdown of storage vs. retrieval costs for the chosen tiers.",
    "keyServices": [
      "S3"
    ]
  },
  {
    "id": "aurora-global-failover",
    "title": "Aurora Global Database Failover Strategy",
    "category": "Databases (RDS, DynamoDB, Aurora)",
    "level": "Advanced",
    "shortDescription": "Plan and execute cross-region database failovers.",
    "problemDescription": "Designing a database architecture that can survive a full region outage with minimal RPO (Recovery Point Objective) and RTO (Recovery Time Objective) is highly complex.",
    "promptTemplate": "Act as a Principal AWS Database Specialist. Outline a comprehensive disaster recovery and failover strategy using Amazon Aurora Global Database. Explain the difference between managed planned failover and unplanned manual failover. Provide a step-by-step runbook for executing an unplanned failover, including how to handle application connection string updates and Route53 DNS routing.",
    "exampleUseCase": "A financial services company needs to ensure their primary transactional database can fail over to a secondary region in under 5 minutes.",
    "expectedOutput": "A detailed DR strategy, RPO/RTO estimates, and a step-by-step failover runbook.",
    "keyServices": [
      "Aurora",
      "Route 53"
    ]
  },
  {
    "id": "simple-lambda-api",
    "title": "Build a Simple Lambda API",
    "category": "Serverless Architectures",
    "level": "Beginner",
    "shortDescription": "Create your first serverless REST API.",
    "problemDescription": "Beginners struggle to connect API Gateway to AWS Lambda and handle the request/response payload formats correctly.",
    "promptTemplate": "Act as a Serverless Developer. Provide a complete example of a simple REST API using AWS API Gateway and AWS Lambda (Node.js). The API should accept a POST request with a JSON body, process it, and return a 200 OK response with a JSON payload. Include the Lambda function code and explain how the API Gateway proxy integration works.",
    "exampleUseCase": "Creating a simple webhook endpoint to receive data from a third-party service.",
    "expectedOutput": "Node.js Lambda code, an explanation of the event object, and steps to configure API Gateway.",
    "keyServices": [
      "Lambda",
      "API Gateway"
    ]
  },
  {
    "id": "codepipeline-cicd",
    "title": "Create a CI/CD Pipeline with CodePipeline",
    "category": "DevOps and CI/CD",
    "level": "Intermediate",
    "shortDescription": "Automate deployments with AWS native CI/CD tools.",
    "problemDescription": "Setting up a secure, automated pipeline that pulls from GitHub, builds a Docker image, and deploys to ECS requires coordinating multiple AWS services.",
    "promptTemplate": "Act as an AWS DevOps Engineer. Design a CI/CD pipeline using AWS CodePipeline, CodeBuild, and CodeDeploy. The pipeline should trigger on a push to the 'main' branch in GitHub, build a Docker image, push it to ECR, and deploy it to an ECS Fargate cluster. Provide the buildspec.yml file for the CodeBuild step and explain the IAM permissions required for the pipeline.",
    "exampleUseCase": "Automating the deployment of a containerized Node.js application to ECS Fargate.",
    "expectedOutput": "Architecture of the pipeline, a complete buildspec.yml, and a list of required IAM roles.",
    "keyServices": [
      "CodePipeline",
      "CodeBuild",
      "ECS",
      "ECR"
    ]
  },
  {
    "id": "finops-tagging-strategy",
    "title": "FinOps Tagging and Cost Allocation",
    "category": "Cost Optimization (FinOps)",
    "level": "Advanced",
    "shortDescription": "Design an enterprise-grade AWS tagging strategy.",
    "problemDescription": "Without a strict tagging strategy, enterprises cannot accurately allocate cloud costs to specific departments, projects, or environments.",
    "promptTemplate": "Act as an Enterprise FinOps Lead. Design a comprehensive AWS tagging strategy for cost allocation. Define the mandatory tags (e.g., CostCenter, Environment, Owner). Explain how to enforce these tags using AWS Organizations Service Control Policies (SCPs) and AWS Tag Policies. Provide an example SCP JSON that denies the creation of EC2 instances if the 'Environment' tag is missing.",
    "exampleUseCase": "A large enterprise needs to charge back AWS costs to 50 different internal product teams.",
    "expectedOutput": "A tagging framework, explanation of AWS Cost Explorer integration, and a valid SCP JSON policy.",
    "keyServices": [
      "AWS Organizations",
      "Billing",
      "EC2"
    ]
  },
  {
    "id": "bedrock-rag-app",
    "title": "Deploy a RAG Application with Bedrock",
    "category": "AI and Machine Learning on AWS",
    "level": "Intermediate",
    "shortDescription": "Build a Retrieval-Augmented Generation AI app.",
    "problemDescription": "Developers want to build generative AI applications using their own company data but don't know how to connect LLMs to a vector database securely on AWS.",
    "promptTemplate": "Act as an AWS AI/ML Solutions Architect. Explain how to build a Retrieval-Augmented Generation (RAG) application using Amazon Bedrock and Amazon OpenSearch Serverless as the vector database. Provide a high-level architecture diagram description. Then, write a Python code snippet using Boto3 and LangChain to query the vector database and pass the context to a Claude model in Bedrock.",
    "exampleUseCase": "Building an internal company chatbot that can answer questions based on PDF HR documents.",
    "expectedOutput": "Architecture description, explanation of the RAG workflow, and a Python/Boto3 code snippet.",
    "keyServices": [
      "Bedrock",
      "OpenSearch",
      "Lambda"
    ]
  },
  {
    "id": "generated-prompt-11",
    "title": "AWS AWS Foundations Task 11",
    "category": "AWS Foundations",
    "level": "Beginner",
    "shortDescription": "A practical prompt for AWS Foundations at the Beginner level.",
    "problemDescription": "Developers often need help with AWS Foundations tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the AWS Foundations domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for AWS Foundations.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "AWS"
    ]
  },
  {
    "id": "generated-prompt-12",
    "title": "AWS IAM and Security Task 12",
    "category": "IAM and Security",
    "level": "Beginner",
    "shortDescription": "A practical prompt for IAM and Security at the Beginner level.",
    "problemDescription": "Developers often need help with IAM and Security tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the IAM and Security domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for IAM and Security.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "IAM"
    ]
  },
  {
    "id": "generated-prompt-13",
    "title": "AWS Networking and VPC Task 13",
    "category": "Networking and VPC",
    "level": "Beginner",
    "shortDescription": "A practical prompt for Networking and VPC at the Beginner level.",
    "problemDescription": "Developers often need help with Networking and VPC tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Networking and VPC domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Networking and VPC.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Networking"
    ]
  },
  {
    "id": "generated-prompt-14",
    "title": "AWS Compute (EC2, Lambda, ECS, EKS) Task 14",
    "category": "Compute (EC2, Lambda, ECS, EKS)",
    "level": "Beginner",
    "shortDescription": "A practical prompt for Compute (EC2, Lambda, ECS, EKS) at the Beginner level.",
    "problemDescription": "Developers often need help with Compute (EC2, Lambda, ECS, EKS) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Compute (EC2, Lambda, ECS, EKS) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Compute (EC2, Lambda, ECS, EKS).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Compute"
    ]
  },
  {
    "id": "generated-prompt-15",
    "title": "AWS Storage (S3, EFS, EBS) Task 15",
    "category": "Storage (S3, EFS, EBS)",
    "level": "Beginner",
    "shortDescription": "A practical prompt for Storage (S3, EFS, EBS) at the Beginner level.",
    "problemDescription": "Developers often need help with Storage (S3, EFS, EBS) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Storage (S3, EFS, EBS) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Storage (S3, EFS, EBS).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Storage"
    ]
  },
  {
    "id": "generated-prompt-16",
    "title": "AWS Databases (RDS, DynamoDB, Aurora) Task 16",
    "category": "Databases (RDS, DynamoDB, Aurora)",
    "level": "Beginner",
    "shortDescription": "A practical prompt for Databases (RDS, DynamoDB, Aurora) at the Beginner level.",
    "problemDescription": "Developers often need help with Databases (RDS, DynamoDB, Aurora) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Databases (RDS, DynamoDB, Aurora) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Databases (RDS, DynamoDB, Aurora).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Databases"
    ]
  },
  {
    "id": "generated-prompt-17",
    "title": "AWS Serverless Architectures Task 17",
    "category": "Serverless Architectures",
    "level": "Beginner",
    "shortDescription": "A practical prompt for Serverless Architectures at the Beginner level.",
    "problemDescription": "Developers often need help with Serverless Architectures tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Serverless Architectures domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Serverless Architectures.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Serverless"
    ]
  },
  {
    "id": "generated-prompt-18",
    "title": "AWS DevOps and CI/CD Task 18",
    "category": "DevOps and CI/CD",
    "level": "Beginner",
    "shortDescription": "A practical prompt for DevOps and CI/CD at the Beginner level.",
    "problemDescription": "Developers often need help with DevOps and CI/CD tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the DevOps and CI/CD domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for DevOps and CI/CD.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "DevOps"
    ]
  },
  {
    "id": "generated-prompt-19",
    "title": "AWS Observability and Monitoring Task 19",
    "category": "Observability and Monitoring",
    "level": "Beginner",
    "shortDescription": "A practical prompt for Observability and Monitoring at the Beginner level.",
    "problemDescription": "Developers often need help with Observability and Monitoring tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Observability and Monitoring domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Observability and Monitoring.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Observability"
    ]
  },
  {
    "id": "generated-prompt-20",
    "title": "AWS Cost Optimization (FinOps) Task 20",
    "category": "Cost Optimization (FinOps)",
    "level": "Beginner",
    "shortDescription": "A practical prompt for Cost Optimization (FinOps) at the Beginner level.",
    "problemDescription": "Developers often need help with Cost Optimization (FinOps) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Cost Optimization (FinOps) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Cost Optimization (FinOps).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Cost"
    ]
  },
  {
    "id": "generated-prompt-21",
    "title": "AWS AI and Machine Learning on AWS Task 21",
    "category": "AI and Machine Learning on AWS",
    "level": "Beginner",
    "shortDescription": "A practical prompt for AI and Machine Learning on AWS at the Beginner level.",
    "problemDescription": "Developers often need help with AI and Machine Learning on AWS tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the AI and Machine Learning on AWS domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for AI and Machine Learning on AWS.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "AI"
    ]
  },
  {
    "id": "generated-prompt-22",
    "title": "AWS Data Engineering and Analytics Task 22",
    "category": "Data Engineering and Analytics",
    "level": "Beginner",
    "shortDescription": "A practical prompt for Data Engineering and Analytics at the Beginner level.",
    "problemDescription": "Developers often need help with Data Engineering and Analytics tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Data Engineering and Analytics domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Data Engineering and Analytics.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Data"
    ]
  },
  {
    "id": "generated-prompt-23",
    "title": "AWS Startup Architecture Task 23",
    "category": "Startup Architecture",
    "level": "Beginner",
    "shortDescription": "A practical prompt for Startup Architecture at the Beginner level.",
    "problemDescription": "Developers often need help with Startup Architecture tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Startup Architecture domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Startup Architecture.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Startup"
    ]
  },
  {
    "id": "generated-prompt-24",
    "title": "AWS Enterprise Architecture Task 24",
    "category": "Enterprise Architecture",
    "level": "Beginner",
    "shortDescription": "A practical prompt for Enterprise Architecture at the Beginner level.",
    "problemDescription": "Developers often need help with Enterprise Architecture tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Enterprise Architecture domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Enterprise Architecture.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Enterprise"
    ]
  },
  {
    "id": "generated-prompt-25",
    "title": "AWS Disaster Recovery and High Availability Task 25",
    "category": "Disaster Recovery and High Availability",
    "level": "Beginner",
    "shortDescription": "A practical prompt for Disaster Recovery and High Availability at the Beginner level.",
    "problemDescription": "Developers often need help with Disaster Recovery and High Availability tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Disaster Recovery and High Availability domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Disaster Recovery and High Availability.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Disaster"
    ]
  },
  {
    "id": "generated-prompt-26",
    "title": "AWS AWS Foundations Task 26",
    "category": "AWS Foundations",
    "level": "Beginner",
    "shortDescription": "A practical prompt for AWS Foundations at the Beginner level.",
    "problemDescription": "Developers often need help with AWS Foundations tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the AWS Foundations domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for AWS Foundations.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "AWS"
    ]
  },
  {
    "id": "generated-prompt-27",
    "title": "AWS IAM and Security Task 27",
    "category": "IAM and Security",
    "level": "Beginner",
    "shortDescription": "A practical prompt for IAM and Security at the Beginner level.",
    "problemDescription": "Developers often need help with IAM and Security tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the IAM and Security domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for IAM and Security.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "IAM"
    ]
  },
  {
    "id": "generated-prompt-28",
    "title": "AWS Networking and VPC Task 28",
    "category": "Networking and VPC",
    "level": "Beginner",
    "shortDescription": "A practical prompt for Networking and VPC at the Beginner level.",
    "problemDescription": "Developers often need help with Networking and VPC tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Networking and VPC domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Networking and VPC.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Networking"
    ]
  },
  {
    "id": "generated-prompt-29",
    "title": "AWS Compute (EC2, Lambda, ECS, EKS) Task 29",
    "category": "Compute (EC2, Lambda, ECS, EKS)",
    "level": "Beginner",
    "shortDescription": "A practical prompt for Compute (EC2, Lambda, ECS, EKS) at the Beginner level.",
    "problemDescription": "Developers often need help with Compute (EC2, Lambda, ECS, EKS) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Compute (EC2, Lambda, ECS, EKS) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Compute (EC2, Lambda, ECS, EKS).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Compute"
    ]
  },
  {
    "id": "generated-prompt-30",
    "title": "AWS Storage (S3, EFS, EBS) Task 30",
    "category": "Storage (S3, EFS, EBS)",
    "level": "Beginner",
    "shortDescription": "A practical prompt for Storage (S3, EFS, EBS) at the Beginner level.",
    "problemDescription": "Developers often need help with Storage (S3, EFS, EBS) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Storage (S3, EFS, EBS) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Storage (S3, EFS, EBS).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Storage"
    ]
  },
  {
    "id": "generated-prompt-31",
    "title": "AWS Databases (RDS, DynamoDB, Aurora) Task 31",
    "category": "Databases (RDS, DynamoDB, Aurora)",
    "level": "Beginner",
    "shortDescription": "A practical prompt for Databases (RDS, DynamoDB, Aurora) at the Beginner level.",
    "problemDescription": "Developers often need help with Databases (RDS, DynamoDB, Aurora) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Databases (RDS, DynamoDB, Aurora) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Databases (RDS, DynamoDB, Aurora).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Databases"
    ]
  },
  {
    "id": "generated-prompt-32",
    "title": "AWS Serverless Architectures Task 32",
    "category": "Serverless Architectures",
    "level": "Beginner",
    "shortDescription": "A practical prompt for Serverless Architectures at the Beginner level.",
    "problemDescription": "Developers often need help with Serverless Architectures tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Serverless Architectures domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Serverless Architectures.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Serverless"
    ]
  },
  {
    "id": "generated-prompt-33",
    "title": "AWS DevOps and CI/CD Task 33",
    "category": "DevOps and CI/CD",
    "level": "Beginner",
    "shortDescription": "A practical prompt for DevOps and CI/CD at the Beginner level.",
    "problemDescription": "Developers often need help with DevOps and CI/CD tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the DevOps and CI/CD domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for DevOps and CI/CD.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "DevOps"
    ]
  },
  {
    "id": "generated-prompt-34",
    "title": "AWS Observability and Monitoring Task 34",
    "category": "Observability and Monitoring",
    "level": "Beginner",
    "shortDescription": "A practical prompt for Observability and Monitoring at the Beginner level.",
    "problemDescription": "Developers often need help with Observability and Monitoring tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Observability and Monitoring domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Observability and Monitoring.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Observability"
    ]
  },
  {
    "id": "generated-prompt-35",
    "title": "AWS Cost Optimization (FinOps) Task 35",
    "category": "Cost Optimization (FinOps)",
    "level": "Beginner",
    "shortDescription": "A practical prompt for Cost Optimization (FinOps) at the Beginner level.",
    "problemDescription": "Developers often need help with Cost Optimization (FinOps) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Cost Optimization (FinOps) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Cost Optimization (FinOps).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Cost"
    ]
  },
  {
    "id": "generated-prompt-36",
    "title": "AWS AI and Machine Learning on AWS Task 36",
    "category": "AI and Machine Learning on AWS",
    "level": "Beginner",
    "shortDescription": "A practical prompt for AI and Machine Learning on AWS at the Beginner level.",
    "problemDescription": "Developers often need help with AI and Machine Learning on AWS tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the AI and Machine Learning on AWS domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for AI and Machine Learning on AWS.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "AI"
    ]
  },
  {
    "id": "generated-prompt-37",
    "title": "AWS Data Engineering and Analytics Task 37",
    "category": "Data Engineering and Analytics",
    "level": "Beginner",
    "shortDescription": "A practical prompt for Data Engineering and Analytics at the Beginner level.",
    "problemDescription": "Developers often need help with Data Engineering and Analytics tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Data Engineering and Analytics domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Data Engineering and Analytics.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Data"
    ]
  },
  {
    "id": "generated-prompt-38",
    "title": "AWS Startup Architecture Task 38",
    "category": "Startup Architecture",
    "level": "Beginner",
    "shortDescription": "A practical prompt for Startup Architecture at the Beginner level.",
    "problemDescription": "Developers often need help with Startup Architecture tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Startup Architecture domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Startup Architecture.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Startup"
    ]
  },
  {
    "id": "generated-prompt-39",
    "title": "AWS Enterprise Architecture Task 39",
    "category": "Enterprise Architecture",
    "level": "Beginner",
    "shortDescription": "A practical prompt for Enterprise Architecture at the Beginner level.",
    "problemDescription": "Developers often need help with Enterprise Architecture tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Enterprise Architecture domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Enterprise Architecture.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Enterprise"
    ]
  },
  {
    "id": "generated-prompt-40",
    "title": "AWS Disaster Recovery and High Availability Task 40",
    "category": "Disaster Recovery and High Availability",
    "level": "Beginner",
    "shortDescription": "A practical prompt for Disaster Recovery and High Availability at the Beginner level.",
    "problemDescription": "Developers often need help with Disaster Recovery and High Availability tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Disaster Recovery and High Availability domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Disaster Recovery and High Availability.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Disaster"
    ]
  },
  {
    "id": "generated-prompt-41",
    "title": "AWS AWS Foundations Task 41",
    "category": "AWS Foundations",
    "level": "Beginner",
    "shortDescription": "A practical prompt for AWS Foundations at the Beginner level.",
    "problemDescription": "Developers often need help with AWS Foundations tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the AWS Foundations domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for AWS Foundations.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "AWS"
    ]
  },
  {
    "id": "generated-prompt-42",
    "title": "AWS IAM and Security Task 42",
    "category": "IAM and Security",
    "level": "Beginner",
    "shortDescription": "A practical prompt for IAM and Security at the Beginner level.",
    "problemDescription": "Developers often need help with IAM and Security tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the IAM and Security domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for IAM and Security.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "IAM"
    ]
  },
  {
    "id": "generated-prompt-43",
    "title": "AWS Networking and VPC Task 43",
    "category": "Networking and VPC",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for Networking and VPC at the Intermediate level.",
    "problemDescription": "Developers often need help with Networking and VPC tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Networking and VPC domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Networking and VPC.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Networking"
    ]
  },
  {
    "id": "generated-prompt-44",
    "title": "AWS Compute (EC2, Lambda, ECS, EKS) Task 44",
    "category": "Compute (EC2, Lambda, ECS, EKS)",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for Compute (EC2, Lambda, ECS, EKS) at the Intermediate level.",
    "problemDescription": "Developers often need help with Compute (EC2, Lambda, ECS, EKS) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Compute (EC2, Lambda, ECS, EKS) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Compute (EC2, Lambda, ECS, EKS).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Compute"
    ]
  },
  {
    "id": "generated-prompt-45",
    "title": "AWS Storage (S3, EFS, EBS) Task 45",
    "category": "Storage (S3, EFS, EBS)",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for Storage (S3, EFS, EBS) at the Intermediate level.",
    "problemDescription": "Developers often need help with Storage (S3, EFS, EBS) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Storage (S3, EFS, EBS) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Storage (S3, EFS, EBS).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Storage"
    ]
  },
  {
    "id": "generated-prompt-46",
    "title": "AWS Databases (RDS, DynamoDB, Aurora) Task 46",
    "category": "Databases (RDS, DynamoDB, Aurora)",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for Databases (RDS, DynamoDB, Aurora) at the Intermediate level.",
    "problemDescription": "Developers often need help with Databases (RDS, DynamoDB, Aurora) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Databases (RDS, DynamoDB, Aurora) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Databases (RDS, DynamoDB, Aurora).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Databases"
    ]
  },
  {
    "id": "generated-prompt-47",
    "title": "AWS Serverless Architectures Task 47",
    "category": "Serverless Architectures",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for Serverless Architectures at the Intermediate level.",
    "problemDescription": "Developers often need help with Serverless Architectures tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Serverless Architectures domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Serverless Architectures.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Serverless"
    ]
  },
  {
    "id": "generated-prompt-48",
    "title": "AWS DevOps and CI/CD Task 48",
    "category": "DevOps and CI/CD",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for DevOps and CI/CD at the Intermediate level.",
    "problemDescription": "Developers often need help with DevOps and CI/CD tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the DevOps and CI/CD domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for DevOps and CI/CD.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "DevOps"
    ]
  },
  {
    "id": "generated-prompt-49",
    "title": "AWS Observability and Monitoring Task 49",
    "category": "Observability and Monitoring",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for Observability and Monitoring at the Intermediate level.",
    "problemDescription": "Developers often need help with Observability and Monitoring tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Observability and Monitoring domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Observability and Monitoring.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Observability"
    ]
  },
  {
    "id": "generated-prompt-50",
    "title": "AWS Cost Optimization (FinOps) Task 50",
    "category": "Cost Optimization (FinOps)",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for Cost Optimization (FinOps) at the Intermediate level.",
    "problemDescription": "Developers often need help with Cost Optimization (FinOps) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Cost Optimization (FinOps) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Cost Optimization (FinOps).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Cost"
    ]
  },
  {
    "id": "generated-prompt-51",
    "title": "AWS AI and Machine Learning on AWS Task 51",
    "category": "AI and Machine Learning on AWS",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for AI and Machine Learning on AWS at the Intermediate level.",
    "problemDescription": "Developers often need help with AI and Machine Learning on AWS tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the AI and Machine Learning on AWS domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for AI and Machine Learning on AWS.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "AI"
    ]
  },
  {
    "id": "generated-prompt-52",
    "title": "AWS Data Engineering and Analytics Task 52",
    "category": "Data Engineering and Analytics",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for Data Engineering and Analytics at the Intermediate level.",
    "problemDescription": "Developers often need help with Data Engineering and Analytics tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Data Engineering and Analytics domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Data Engineering and Analytics.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Data"
    ]
  },
  {
    "id": "generated-prompt-53",
    "title": "AWS Startup Architecture Task 53",
    "category": "Startup Architecture",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for Startup Architecture at the Intermediate level.",
    "problemDescription": "Developers often need help with Startup Architecture tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Startup Architecture domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Startup Architecture.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Startup"
    ]
  },
  {
    "id": "generated-prompt-54",
    "title": "AWS Enterprise Architecture Task 54",
    "category": "Enterprise Architecture",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for Enterprise Architecture at the Intermediate level.",
    "problemDescription": "Developers often need help with Enterprise Architecture tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Enterprise Architecture domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Enterprise Architecture.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Enterprise"
    ]
  },
  {
    "id": "generated-prompt-55",
    "title": "AWS Disaster Recovery and High Availability Task 55",
    "category": "Disaster Recovery and High Availability",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for Disaster Recovery and High Availability at the Intermediate level.",
    "problemDescription": "Developers often need help with Disaster Recovery and High Availability tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Disaster Recovery and High Availability domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Disaster Recovery and High Availability.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Disaster"
    ]
  },
  {
    "id": "generated-prompt-56",
    "title": "AWS AWS Foundations Task 56",
    "category": "AWS Foundations",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for AWS Foundations at the Intermediate level.",
    "problemDescription": "Developers often need help with AWS Foundations tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the AWS Foundations domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for AWS Foundations.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "AWS"
    ]
  },
  {
    "id": "generated-prompt-57",
    "title": "AWS IAM and Security Task 57",
    "category": "IAM and Security",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for IAM and Security at the Intermediate level.",
    "problemDescription": "Developers often need help with IAM and Security tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the IAM and Security domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for IAM and Security.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "IAM"
    ]
  },
  {
    "id": "generated-prompt-58",
    "title": "AWS Networking and VPC Task 58",
    "category": "Networking and VPC",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for Networking and VPC at the Intermediate level.",
    "problemDescription": "Developers often need help with Networking and VPC tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Networking and VPC domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Networking and VPC.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Networking"
    ]
  },
  {
    "id": "generated-prompt-59",
    "title": "AWS Compute (EC2, Lambda, ECS, EKS) Task 59",
    "category": "Compute (EC2, Lambda, ECS, EKS)",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for Compute (EC2, Lambda, ECS, EKS) at the Intermediate level.",
    "problemDescription": "Developers often need help with Compute (EC2, Lambda, ECS, EKS) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Compute (EC2, Lambda, ECS, EKS) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Compute (EC2, Lambda, ECS, EKS).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Compute"
    ]
  },
  {
    "id": "generated-prompt-60",
    "title": "AWS Storage (S3, EFS, EBS) Task 60",
    "category": "Storage (S3, EFS, EBS)",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for Storage (S3, EFS, EBS) at the Intermediate level.",
    "problemDescription": "Developers often need help with Storage (S3, EFS, EBS) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Storage (S3, EFS, EBS) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Storage (S3, EFS, EBS).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Storage"
    ]
  },
  {
    "id": "generated-prompt-61",
    "title": "AWS Databases (RDS, DynamoDB, Aurora) Task 61",
    "category": "Databases (RDS, DynamoDB, Aurora)",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for Databases (RDS, DynamoDB, Aurora) at the Intermediate level.",
    "problemDescription": "Developers often need help with Databases (RDS, DynamoDB, Aurora) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Databases (RDS, DynamoDB, Aurora) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Databases (RDS, DynamoDB, Aurora).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Databases"
    ]
  },
  {
    "id": "generated-prompt-62",
    "title": "AWS Serverless Architectures Task 62",
    "category": "Serverless Architectures",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for Serverless Architectures at the Intermediate level.",
    "problemDescription": "Developers often need help with Serverless Architectures tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Serverless Architectures domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Serverless Architectures.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Serverless"
    ]
  },
  {
    "id": "generated-prompt-63",
    "title": "AWS DevOps and CI/CD Task 63",
    "category": "DevOps and CI/CD",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for DevOps and CI/CD at the Intermediate level.",
    "problemDescription": "Developers often need help with DevOps and CI/CD tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the DevOps and CI/CD domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for DevOps and CI/CD.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "DevOps"
    ]
  },
  {
    "id": "generated-prompt-64",
    "title": "AWS Observability and Monitoring Task 64",
    "category": "Observability and Monitoring",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for Observability and Monitoring at the Intermediate level.",
    "problemDescription": "Developers often need help with Observability and Monitoring tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Observability and Monitoring domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Observability and Monitoring.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Observability"
    ]
  },
  {
    "id": "generated-prompt-65",
    "title": "AWS Cost Optimization (FinOps) Task 65",
    "category": "Cost Optimization (FinOps)",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for Cost Optimization (FinOps) at the Intermediate level.",
    "problemDescription": "Developers often need help with Cost Optimization (FinOps) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Cost Optimization (FinOps) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Cost Optimization (FinOps).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Cost"
    ]
  },
  {
    "id": "generated-prompt-66",
    "title": "AWS AI and Machine Learning on AWS Task 66",
    "category": "AI and Machine Learning on AWS",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for AI and Machine Learning on AWS at the Intermediate level.",
    "problemDescription": "Developers often need help with AI and Machine Learning on AWS tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the AI and Machine Learning on AWS domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for AI and Machine Learning on AWS.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "AI"
    ]
  },
  {
    "id": "generated-prompt-67",
    "title": "AWS Data Engineering and Analytics Task 67",
    "category": "Data Engineering and Analytics",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for Data Engineering and Analytics at the Intermediate level.",
    "problemDescription": "Developers often need help with Data Engineering and Analytics tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Data Engineering and Analytics domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Data Engineering and Analytics.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Data"
    ]
  },
  {
    "id": "generated-prompt-68",
    "title": "AWS Startup Architecture Task 68",
    "category": "Startup Architecture",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for Startup Architecture at the Intermediate level.",
    "problemDescription": "Developers often need help with Startup Architecture tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Startup Architecture domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Startup Architecture.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Startup"
    ]
  },
  {
    "id": "generated-prompt-69",
    "title": "AWS Enterprise Architecture Task 69",
    "category": "Enterprise Architecture",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for Enterprise Architecture at the Intermediate level.",
    "problemDescription": "Developers often need help with Enterprise Architecture tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Enterprise Architecture domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Enterprise Architecture.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Enterprise"
    ]
  },
  {
    "id": "generated-prompt-70",
    "title": "AWS Disaster Recovery and High Availability Task 70",
    "category": "Disaster Recovery and High Availability",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for Disaster Recovery and High Availability at the Intermediate level.",
    "problemDescription": "Developers often need help with Disaster Recovery and High Availability tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Disaster Recovery and High Availability domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Disaster Recovery and High Availability.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Disaster"
    ]
  },
  {
    "id": "generated-prompt-71",
    "title": "AWS AWS Foundations Task 71",
    "category": "AWS Foundations",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for AWS Foundations at the Intermediate level.",
    "problemDescription": "Developers often need help with AWS Foundations tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the AWS Foundations domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for AWS Foundations.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "AWS"
    ]
  },
  {
    "id": "generated-prompt-72",
    "title": "AWS IAM and Security Task 72",
    "category": "IAM and Security",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for IAM and Security at the Intermediate level.",
    "problemDescription": "Developers often need help with IAM and Security tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the IAM and Security domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for IAM and Security.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "IAM"
    ]
  },
  {
    "id": "generated-prompt-73",
    "title": "AWS Networking and VPC Task 73",
    "category": "Networking and VPC",
    "level": "Intermediate",
    "shortDescription": "A practical prompt for Networking and VPC at the Intermediate level.",
    "problemDescription": "Developers often need help with Networking and VPC tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Networking and VPC domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Networking and VPC.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Networking"
    ]
  },
  {
    "id": "generated-prompt-74",
    "title": "AWS Compute (EC2, Lambda, ECS, EKS) Task 74",
    "category": "Compute (EC2, Lambda, ECS, EKS)",
    "level": "Advanced",
    "shortDescription": "A practical prompt for Compute (EC2, Lambda, ECS, EKS) at the Advanced level.",
    "problemDescription": "Developers often need help with Compute (EC2, Lambda, ECS, EKS) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Compute (EC2, Lambda, ECS, EKS) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Compute (EC2, Lambda, ECS, EKS).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Compute"
    ]
  },
  {
    "id": "generated-prompt-75",
    "title": "AWS Storage (S3, EFS, EBS) Task 75",
    "category": "Storage (S3, EFS, EBS)",
    "level": "Advanced",
    "shortDescription": "A practical prompt for Storage (S3, EFS, EBS) at the Advanced level.",
    "problemDescription": "Developers often need help with Storage (S3, EFS, EBS) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Storage (S3, EFS, EBS) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Storage (S3, EFS, EBS).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Storage"
    ]
  },
  {
    "id": "generated-prompt-76",
    "title": "AWS Databases (RDS, DynamoDB, Aurora) Task 76",
    "category": "Databases (RDS, DynamoDB, Aurora)",
    "level": "Advanced",
    "shortDescription": "A practical prompt for Databases (RDS, DynamoDB, Aurora) at the Advanced level.",
    "problemDescription": "Developers often need help with Databases (RDS, DynamoDB, Aurora) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Databases (RDS, DynamoDB, Aurora) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Databases (RDS, DynamoDB, Aurora).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Databases"
    ]
  },
  {
    "id": "generated-prompt-77",
    "title": "AWS Serverless Architectures Task 77",
    "category": "Serverless Architectures",
    "level": "Advanced",
    "shortDescription": "A practical prompt for Serverless Architectures at the Advanced level.",
    "problemDescription": "Developers often need help with Serverless Architectures tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Serverless Architectures domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Serverless Architectures.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Serverless"
    ]
  },
  {
    "id": "generated-prompt-78",
    "title": "AWS DevOps and CI/CD Task 78",
    "category": "DevOps and CI/CD",
    "level": "Advanced",
    "shortDescription": "A practical prompt for DevOps and CI/CD at the Advanced level.",
    "problemDescription": "Developers often need help with DevOps and CI/CD tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the DevOps and CI/CD domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for DevOps and CI/CD.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "DevOps"
    ]
  },
  {
    "id": "generated-prompt-79",
    "title": "AWS Observability and Monitoring Task 79",
    "category": "Observability and Monitoring",
    "level": "Advanced",
    "shortDescription": "A practical prompt for Observability and Monitoring at the Advanced level.",
    "problemDescription": "Developers often need help with Observability and Monitoring tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Observability and Monitoring domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Observability and Monitoring.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Observability"
    ]
  },
  {
    "id": "generated-prompt-80",
    "title": "AWS Cost Optimization (FinOps) Task 80",
    "category": "Cost Optimization (FinOps)",
    "level": "Advanced",
    "shortDescription": "A practical prompt for Cost Optimization (FinOps) at the Advanced level.",
    "problemDescription": "Developers often need help with Cost Optimization (FinOps) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Cost Optimization (FinOps) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Cost Optimization (FinOps).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Cost"
    ]
  },
  {
    "id": "generated-prompt-81",
    "title": "AWS AI and Machine Learning on AWS Task 81",
    "category": "AI and Machine Learning on AWS",
    "level": "Advanced",
    "shortDescription": "A practical prompt for AI and Machine Learning on AWS at the Advanced level.",
    "problemDescription": "Developers often need help with AI and Machine Learning on AWS tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the AI and Machine Learning on AWS domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for AI and Machine Learning on AWS.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "AI"
    ]
  },
  {
    "id": "generated-prompt-82",
    "title": "AWS Data Engineering and Analytics Task 82",
    "category": "Data Engineering and Analytics",
    "level": "Advanced",
    "shortDescription": "A practical prompt for Data Engineering and Analytics at the Advanced level.",
    "problemDescription": "Developers often need help with Data Engineering and Analytics tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Data Engineering and Analytics domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Data Engineering and Analytics.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Data"
    ]
  },
  {
    "id": "generated-prompt-83",
    "title": "AWS Startup Architecture Task 83",
    "category": "Startup Architecture",
    "level": "Advanced",
    "shortDescription": "A practical prompt for Startup Architecture at the Advanced level.",
    "problemDescription": "Developers often need help with Startup Architecture tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Startup Architecture domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Startup Architecture.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Startup"
    ]
  },
  {
    "id": "generated-prompt-84",
    "title": "AWS Enterprise Architecture Task 84",
    "category": "Enterprise Architecture",
    "level": "Advanced",
    "shortDescription": "A practical prompt for Enterprise Architecture at the Advanced level.",
    "problemDescription": "Developers often need help with Enterprise Architecture tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Enterprise Architecture domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Enterprise Architecture.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Enterprise"
    ]
  },
  {
    "id": "generated-prompt-85",
    "title": "AWS Disaster Recovery and High Availability Task 85",
    "category": "Disaster Recovery and High Availability",
    "level": "Advanced",
    "shortDescription": "A practical prompt for Disaster Recovery and High Availability at the Advanced level.",
    "problemDescription": "Developers often need help with Disaster Recovery and High Availability tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Disaster Recovery and High Availability domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Disaster Recovery and High Availability.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Disaster"
    ]
  },
  {
    "id": "generated-prompt-86",
    "title": "AWS AWS Foundations Task 86",
    "category": "AWS Foundations",
    "level": "Advanced",
    "shortDescription": "A practical prompt for AWS Foundations at the Advanced level.",
    "problemDescription": "Developers often need help with AWS Foundations tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the AWS Foundations domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for AWS Foundations.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "AWS"
    ]
  },
  {
    "id": "generated-prompt-87",
    "title": "AWS IAM and Security Task 87",
    "category": "IAM and Security",
    "level": "Advanced",
    "shortDescription": "A practical prompt for IAM and Security at the Advanced level.",
    "problemDescription": "Developers often need help with IAM and Security tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the IAM and Security domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for IAM and Security.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "IAM"
    ]
  },
  {
    "id": "generated-prompt-88",
    "title": "AWS Networking and VPC Task 88",
    "category": "Networking and VPC",
    "level": "Advanced",
    "shortDescription": "A practical prompt for Networking and VPC at the Advanced level.",
    "problemDescription": "Developers often need help with Networking and VPC tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Networking and VPC domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Networking and VPC.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Networking"
    ]
  },
  {
    "id": "generated-prompt-89",
    "title": "AWS Compute (EC2, Lambda, ECS, EKS) Task 89",
    "category": "Compute (EC2, Lambda, ECS, EKS)",
    "level": "Advanced",
    "shortDescription": "A practical prompt for Compute (EC2, Lambda, ECS, EKS) at the Advanced level.",
    "problemDescription": "Developers often need help with Compute (EC2, Lambda, ECS, EKS) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Compute (EC2, Lambda, ECS, EKS) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Compute (EC2, Lambda, ECS, EKS).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Compute"
    ]
  },
  {
    "id": "generated-prompt-90",
    "title": "AWS Storage (S3, EFS, EBS) Task 90",
    "category": "Storage (S3, EFS, EBS)",
    "level": "Advanced",
    "shortDescription": "A practical prompt for Storage (S3, EFS, EBS) at the Advanced level.",
    "problemDescription": "Developers often need help with Storage (S3, EFS, EBS) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Storage (S3, EFS, EBS) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Storage (S3, EFS, EBS).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Storage"
    ]
  },
  {
    "id": "generated-prompt-91",
    "title": "AWS Databases (RDS, DynamoDB, Aurora) Task 91",
    "category": "Databases (RDS, DynamoDB, Aurora)",
    "level": "Advanced",
    "shortDescription": "A practical prompt for Databases (RDS, DynamoDB, Aurora) at the Advanced level.",
    "problemDescription": "Developers often need help with Databases (RDS, DynamoDB, Aurora) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Databases (RDS, DynamoDB, Aurora) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Databases (RDS, DynamoDB, Aurora).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Databases"
    ]
  },
  {
    "id": "generated-prompt-92",
    "title": "AWS Serverless Architectures Task 92",
    "category": "Serverless Architectures",
    "level": "Advanced",
    "shortDescription": "A practical prompt for Serverless Architectures at the Advanced level.",
    "problemDescription": "Developers often need help with Serverless Architectures tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Serverless Architectures domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Serverless Architectures.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Serverless"
    ]
  },
  {
    "id": "generated-prompt-93",
    "title": "AWS DevOps and CI/CD Task 93",
    "category": "DevOps and CI/CD",
    "level": "Advanced",
    "shortDescription": "A practical prompt for DevOps and CI/CD at the Advanced level.",
    "problemDescription": "Developers often need help with DevOps and CI/CD tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the DevOps and CI/CD domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for DevOps and CI/CD.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "DevOps"
    ]
  },
  {
    "id": "generated-prompt-94",
    "title": "AWS Observability and Monitoring Task 94",
    "category": "Observability and Monitoring",
    "level": "Advanced",
    "shortDescription": "A practical prompt for Observability and Monitoring at the Advanced level.",
    "problemDescription": "Developers often need help with Observability and Monitoring tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Observability and Monitoring domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Observability and Monitoring.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Observability"
    ]
  },
  {
    "id": "generated-prompt-95",
    "title": "AWS Cost Optimization (FinOps) Task 95",
    "category": "Cost Optimization (FinOps)",
    "level": "Advanced",
    "shortDescription": "A practical prompt for Cost Optimization (FinOps) at the Advanced level.",
    "problemDescription": "Developers often need help with Cost Optimization (FinOps) tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Cost Optimization (FinOps) domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Cost Optimization (FinOps).",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Cost"
    ]
  },
  {
    "id": "generated-prompt-96",
    "title": "AWS AI and Machine Learning on AWS Task 96",
    "category": "AI and Machine Learning on AWS",
    "level": "Advanced",
    "shortDescription": "A practical prompt for AI and Machine Learning on AWS at the Advanced level.",
    "problemDescription": "Developers often need help with AI and Machine Learning on AWS tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the AI and Machine Learning on AWS domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for AI and Machine Learning on AWS.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "AI"
    ]
  },
  {
    "id": "generated-prompt-97",
    "title": "AWS Data Engineering and Analytics Task 97",
    "category": "Data Engineering and Analytics",
    "level": "Advanced",
    "shortDescription": "A practical prompt for Data Engineering and Analytics at the Advanced level.",
    "problemDescription": "Developers often need help with Data Engineering and Analytics tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Data Engineering and Analytics domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Data Engineering and Analytics.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Data"
    ]
  },
  {
    "id": "generated-prompt-98",
    "title": "AWS Startup Architecture Task 98",
    "category": "Startup Architecture",
    "level": "Advanced",
    "shortDescription": "A practical prompt for Startup Architecture at the Advanced level.",
    "problemDescription": "Developers often need help with Startup Architecture tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Startup Architecture domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Startup Architecture.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Startup"
    ]
  },
  {
    "id": "generated-prompt-99",
    "title": "AWS Enterprise Architecture Task 99",
    "category": "Enterprise Architecture",
    "level": "Advanced",
    "shortDescription": "A practical prompt for Enterprise Architecture at the Advanced level.",
    "problemDescription": "Developers often need help with Enterprise Architecture tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Enterprise Architecture domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Enterprise Architecture.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Enterprise"
    ]
  },
  {
    "id": "generated-prompt-100",
    "title": "AWS Disaster Recovery and High Availability Task 100",
    "category": "Disaster Recovery and High Availability",
    "level": "Advanced",
    "shortDescription": "A practical prompt for Disaster Recovery and High Availability at the Advanced level.",
    "problemDescription": "Developers often need help with Disaster Recovery and High Availability tasks. This prompt provides structured guidance.",
    "promptTemplate": "Act as a senior AWS cloud architect. Provide a detailed solution for [SPECIFIC TASK] in the Disaster Recovery and High Availability domain. Include best practices, security considerations, and infrastructure as code if applicable.",
    "exampleUseCase": "Implementing a standard pattern for Disaster Recovery and High Availability.",
    "expectedOutput": "A comprehensive guide, architecture explanation, and code snippets.",
    "keyServices": [
      "Disaster"
    ]
  }
];
