export interface ResourceCost {
  resource: string;
  service: string;
  monthlyCost: number;
  configuration: Record<string, string | number>;
}

export interface CostEstimate {
  totalMonthly: number;
  totalAnnual: number;
  currency: string;
  breakdown: ResourceCost[];
  assumptions: string[];
  optimizationTips: string[];
}

const AWS_PRICING: Record<string, { base: number; unit: string; per: string }> = {
  'lambda': { base: 0.20, unit: 'requests', per: '1M requests' },
  'api-gateway': { base: 3.50, unit: 'requests', per: '1M requests' },
  'dynamodb': { base: 1.25, unit: 'write', per: '1M writes' },
  's3': { base: 0.023, unit: 'GB', per: 'GB/month' },
  'ec2': { base: 0.023, unit: 'instance', per: 'instance-hour' },
  'rds': { base: 0.017, unit: 'instance', per: 'instance-hour' },
  'vpc': { base: 0, unit: '', per: '' },
  'nat-gateway': { base: 32.40, unit: 'gateway', per: 'gateway-month' },
  'cloudwatch': { base: 0.50, unit: 'metrics', per: 'metric-month' },
  'efs': { base: 0.30, unit: 'GB', per: 'GB-month' },
  'efs-storage': { base: 0.08, unit: 'GB', per: 'GB-month' },
  'efs-throughput': { base: 0.06, unit: 'GB', per: 'GB-month' },
  'cognito': { base: 0.0055, unit: 'MAU', per: 'MAU' },
  'eventbridge': { base: 1.00, unit: 'events', per: '1M events' },
  'sqs': { base: 0.40, unit: 'requests', per: '1M requests' },
  'sns': { base: 0.50, unit: 'notifications', per: '100K notifications' },
  'cloudfront': { base: 0.085, unit: 'GB', per: 'GB-month' },
  'route53': { base: 0.50, unit: 'hostedzone', per: 'hosted zone' },
  'acm': { base: 0, unit: '', per: 'free' },
  'iam': { base: 0, unit: '', per: 'free' },
  'cloudformation': { base: 0, unit: '', per: 'free' },
  'xray': { base: 0.50, unit: 'traces', per: '1M traces' },
  'kinesis': { base: 0.015, unit: 'shard', per: 'shard-hour' },
  'secrets-manager': { base: 0.40, unit: 'secret', per: 'secret-month' },
  'kms': { base: 3.00, unit: 'key', per: 'key-month' },
};

export function estimateInfrastructureCost(
  resources: string[],
  options?: {
    region?: string;
    monthlyRequests?: number;
    storageGB?: number;
    instanceHours?: number;
  }
): CostEstimate {
  const breakdown: ResourceCost[] = [];
  const assumptions: string[] = [];
  const optimizationTips: string[] = [];
  
  const region = options?.region || 'us-east-1';
  const requests = options?.monthlyRequests || 1000000;
  const storage = options?.storageGB || 10;
  const hours = options?.instanceHours || 730;
  
  const regionalDiscounts: Record<string, number> = {
    'us-east-1': 1.0,
    'us-west-2': 1.0,
    'eu-west-1': 1.15,
    'ap-southeast-1': 1.1,
  };
  
  const regionMultiplier = regionalDiscounts[region] || 1.0;
  assumptions.push(`Using ${region} pricing (${regionMultiplier === 1 ? 'standard' : `${regionMultiplier * 100}%`} of us-east-1)`);
  
  let totalMonthly = 0;
  
  for (const resource of resources) {
    const resourceLower = resource.toLowerCase();
    
    if (resourceLower.includes('lambda')) {
      const cost = (AWS_PRICING['lambda'].base * requests / 1000000) + (0.0000166667 * 0.125 * requests * 0.05);
      breakdown.push({
        resource: 'AWS Lambda',
        service: 'Lambda',
        monthlyCost: cost,
        configuration: { requests, runtime: 'nodejs20.x' },
      });
      totalMonthly += cost;
      assumptions.push(`Lambda: ${(requests / 1000000).toFixed(2)}M requests/month`);
    }
    
    if (resourceLower.includes('api gateway')) {
      const cost = AWS_PRICING['api-gateway'].base * requests / 1000000;
      breakdown.push({
        resource: 'Amazon API Gateway',
        service: 'API Gateway',
        monthlyCost: cost,
        configuration: { requests, type: 'REST' },
      });
      totalMonthly += cost;
    }
    
    if (resourceLower.includes('dynamodb') || resourceLower.includes('dynamo')) {
      const cost = AWS_PRICING['dynamodb'].base * requests * 0.5 / 1000000 + storage * AWS_PRICING['dynamodb'].base;
      breakdown.push({
        resource: 'Amazon DynamoDB',
        service: 'DynamoDB',
        monthlyCost: cost,
        configuration: { storage: `${storage} GB`, billingMode: 'PAY_PER_REQUEST' },
      });
      totalMonthly += cost;
      optimizationTips.push('Use DynamoDB on-demand for variable workloads to save up to 60%');
    }
    
    if (resourceLower.includes('s3')) {
      const cost = storage * AWS_PRICING['s3'].base;
      breakdown.push({
        resource: 'Amazon S3',
        service: 'S3',
        monthlyCost: cost,
        configuration: { storage: `${storage} GB`, tier: 'STANDARD' },
      });
      totalMonthly += cost;
      optimizationTips.push('Enable S3 Intelligent-Tiering for automatic cost savings');
    }
    
    if (resourceLower.includes('vpc') && resourceLower.includes('nat')) {
      const natCost = AWS_PRICING['nat-gateway'].base * 1;
      breakdown.push({
        resource: 'NAT Gateway',
        service: 'VPC',
        monthlyCost: natCost,
        configuration: { natGateways: 1 },
      });
      totalMonthly += natCost;
      optimizationTips.push('Use NAT Gateway in one AZ for cost savings, multiple for HA');
    }
    
    if (resourceLower.includes('cloudwatch') || resourceLower.includes('monitoring')) {
      const cost = AWS_PRICING['cloudwatch'].base * 10;
      breakdown.push({
        resource: 'Amazon CloudWatch',
        service: 'CloudWatch',
        monthlyCost: cost,
        configuration: { metrics: 10, logs: '1GB' },
      });
      totalMonthly += cost;
    }
    
    if (resourceLower.includes('cognito')) {
      const mau = 100;
      const cost = AWS_PRICING['cognito'].base * mau;
      breakdown.push({
        resource: 'Amazon Cognito',
        service: 'Cognito',
        monthlyCost: cost,
        configuration: { mau },
      });
      totalMonthly += cost;
    }
  }
  
  if (totalMonthly === 0) {
    breakdown.push({
      resource: 'Base infrastructure',
      service: 'Various',
      monthlyCost: 0,
      configuration: {},
    });
    assumptions.push('No billable resources detected - using AWS free tier services');
  }
  
  const adjustedTotal = totalMonthly * regionMultiplier;
  
  return {
    totalMonthly: Math.round(adjustedTotal * 100) / 100,
    totalAnnual: Math.round(adjustedTotal * 12 * 100) / 100,
    currency: 'USD',
    breakdown,
    assumptions,
    optimizationTips: [...new Set(optimizationTips)],
  };
}

export function formatCost(cost: number): string {
  if (cost < 1) {
    return `$${(cost * 100).toFixed(2)}/month`;
  }
  if (cost < 100) {
    return `$${cost.toFixed(2)}/month`;
  }
  if (cost < 1000) {
    return `$${Math.round(cost)}/month`;
  }
  return `$${(cost / 1000).toFixed(1)}K/month`;
}

export function getCostColor(cost: number): string {
  if (cost < 10) return 'text-green-400';
  if (cost < 50) return 'text-yellow-400';
  if (cost < 100) return 'text-orange-400';
  return 'text-red-400';
}
