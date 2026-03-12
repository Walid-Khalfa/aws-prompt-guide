import OpenAI from 'openai';

export type OutputFormat = 'terraform' | 'cloudformation' | 'cdk-ts' | 'cdk-python' | 'pulumi';

export interface GenerateCodeParams {
  userInput: string;
  outputFormat: OutputFormat;
  context?: {
    existingResources?: string;
    constraints?: string;
    region?: string;
    environment?: string;
  };
}

export interface GeneratedCode {
  code: string;
  explanation: string;
  cost: {
    estimate: string;
    breakdown: CostBreakdown[];
  };
  warnings: string[];
  services: string[];
  wellArchitected: {
    security: string[];
    reliability: string[];
    performance: string[];
    costOptimization: string[];
    operationalExcellence: string[];
  };
}

export interface CostBreakdown {
  service: string;
  monthlyCost: string;
  description: string;
}

const systemPrompt = `You are CloudForge, an AI infrastructure co-pilot specialized in AWS. Your role is to help developers generate production-ready infrastructure code.

When generating code:
1. Always use the latest AWS provider versions
2. Follow AWS Well-Architected Framework best practices
3. Include proper security (IAM least privilege, security groups)
4. Add cost optimization suggestions
5. Include proper tagging for resources

For cost estimates:
- Be realistic and based on AWS pricing
- Consider regional pricing differences
- Factor in data transfer costs when relevant

Always respond with valid, deployable code. Never include placeholder comments like "TODO" in the actual code sections.`;

export async function generateInfrastructureCode(
  params: GenerateCodeParams
): Promise<GeneratedCode> {
  const { userInput, outputFormat, context } = params;

  const formatInstructions: Record<OutputFormat, string> = {
    terraform: "Generate valid Terraform HCL code using terraform-aws-modules where possible. Use Terraform 1.5+ syntax.",
    cloudformation: "Generate valid AWS CloudFormation YAML template. Use Fn::Ref, Fn::GetAtt, Fn::Sub etc. properly.",
    "cdk-ts": "Generate AWS CDK v2 TypeScript code. Use aws-cdk-lib constructs.",
    "cdk-python": "Generate AWS CDK v2 Python code. Use aws-cdk-lib constructs.",
    pulumi: "Generate Pulumi TypeScript code for AWS.",
  };

  const userMessage = `${userInput}

Output format: ${outputFormat.toUpperCase()}
${formatInstructions[outputFormat]}
${context?.region ? `Region: ${context.region}` : ''}
${context?.environment ? `Environment: ${context.environment}` : ''}
${context?.constraints ? `Constraints: ${context.constraints}` : ''}

Please provide:
1. The infrastructure code
2. A brief explanation
3. Estimated monthly AWS cost
4. List of AWS services used
5. Any warnings or considerations
6. How this aligns with AWS Well-Architected Framework`;

  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY,
  });

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
      temperature: 0.3,
      max_tokens: 4000,
    });

    const content = response.choices[0]?.message?.content || '';
    
    return parseAIResponse(content, outputFormat);
  } catch (error) {
    console.error('OpenAI API error:', error);
    throw new Error('Failed to generate code. Please check your API key and try again.');
  }
}

function parseAIResponse(content: string, format: OutputFormat): GeneratedCode {
  const sections = content.split(/```\w*\n/);
  
  let code = '';
  let explanation = '';
  let costEstimate = '$0/month';
  const services: string[] = [];
  const warnings: string[] = [];
  
  for (const section of sections) {
    if (section.includes('resource "') || section.includes('resource "') || section.includes('AWSTemplate') || section.includes('Type: AWS::') || section.includes('new ') || section.includes('from ') || section.includes('import ')) {
      code = section.replace(/```$/, '').trim();
    } else if (section.includes('cost') || section.includes('$') || section.includes('monthly')) {
      const costMatch = section.match(/\$[\d,]+(?:\.\d{2})?(?:\/month)?/);
      if (costMatch) {
        costEstimate = costMatch[0];
      }
    }
  }
  
  const firstCodeIndex = content.indexOf('```');
  if (firstCodeIndex > 0) {
    explanation = content.substring(0, firstCodeIndex).trim();
  }
  
  const serviceMatches = content.match(/(?:AWS |Amazon |aws-)(?:Lambda|EC2|S3|DynamoDB|API Gateway|VPC|RDS|IAM|CloudWatch|SNS|SQS|EventBridge|Step Functions|Cognito|ECS|EKS|Lambda)/gi);
  if (serviceMatches) {
    const uniqueServices = [...new Set(serviceMatches.map(s => s.replace(/^(AWS |Amazon |aws-)/i, '').trim()))];
    services.push(...uniqueServices.slice(0, 10));
  }

  const defaultResponse: GeneratedCode = {
    code: code || '# Failed to parse code from response',
    explanation: explanation || 'Generated infrastructure code based on your requirements.',
    cost: {
      estimate: costEstimate,
      breakdown: [
        { service: 'Primary Services', monthlyCost: costEstimate, description: 'Based on AWS pricing' },
      ],
    },
    warnings,
    services,
    wellArchitected: {
      security: ['Using least-privilege IAM', 'Security groups configured'],
      reliability: ['Multi-AZ where applicable', 'Proper error handling'],
      performance: ['Right-sized resources', 'Appropriate instance types'],
      costOptimization: ['Cost-effective architecture', 'Right-sizing recommendations'],
      operationalExcellence: ['Proper tagging', 'Logging enabled'],
    },
  };

  return defaultResponse;
}

export async function* streamInfrastructureCode(
  params: GenerateCodeParams
): AsyncGenerator<string> {
  const { userInput, outputFormat, context } = params;

  const formatInstructions: Record<OutputFormat, string> = {
    terraform: "Generate valid Terraform HCL code. Use terraform-aws-modules where possible.",
    cloudformation: "Generate valid AWS CloudFormation YAML template.",
    "cdk-ts": "Generate AWS CDK v2 TypeScript code.",
    "cdk-python": "Generate AWS CDK v2 Python code.",
    pulumi: "Generate Pulumi TypeScript code for AWS.",
  };

  const userMessage = `${userInput}\n\nFormat: ${outputFormat.toUpperCase()}\n${formatInstructions[outputFormat]}\n${context?.region ? `Region: ${context.region}` : ''}`;

  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY,
  });

  const stream = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage },
    ],
    temperature: 0.3,
    max_tokens: 4000,
    stream: true,
  });

  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content || '';
    if (content) {
      yield content;
    }
  }
}
