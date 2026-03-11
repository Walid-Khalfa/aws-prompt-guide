import { SectionHeader } from "@/components/SectionHeader";
import { FadeIn } from "@/components/FadeIn";
import { CheckCircle2, ArrowDown } from "lucide-react";

export const metadata = {
  title: "Learning Roadmap",
  description: "A structured path to mastering AWS with AI prompts.",
};

const stages = [
  {
    title: "Stage 1: AWS Fundamentals",
    description: "Master the basics of cloud computing, identity, and networking.",
    topics: ["IAM (Identity and Access Management)", "Basic Networking (VPC, Subnets)", "AWS Regions and AZs"],
    color: "bg-emerald-50 border-emerald-200 text-emerald-900",
    iconColor: "text-emerald-600"
  },
  {
    title: "Stage 2: Core Services",
    description: "Learn to deploy and manage foundational compute and storage resources.",
    topics: ["Compute (EC2, Lambda)", "Storage (S3, EBS)", "Databases (RDS, DynamoDB)", "Serverless Basics"],
    color: "bg-blue-50 border-blue-200 text-blue-900",
    iconColor: "text-blue-600"
  },
  {
    title: "Stage 3: Operations & Security",
    description: "Secure your workloads and automate deployments.",
    topics: ["DevOps & CI/CD", "Observability (CloudWatch)", "Security Best Practices", "Infrastructure as Code"],
    color: "bg-indigo-50 border-indigo-200 text-indigo-900",
    iconColor: "text-indigo-600"
  },
  {
    title: "Stage 4: Advanced Architecture",
    description: "Design scalable, cost-effective, and resilient systems.",
    topics: ["Architecture Design Patterns", "Cost Optimization (FinOps)", "Enterprise Patterns", "High Availability"],
    color: "bg-purple-50 border-purple-200 text-purple-900",
    iconColor: "text-purple-600"
  },
  {
    title: "Stage 5: Specialized Workloads",
    description: "Tackle complex data, AI, and global deployments.",
    topics: ["AI & Machine Learning (Bedrock)", "Data Platforms & Analytics", "Multi-Region Systems", "Disaster Recovery"],
    color: "bg-rose-50 border-rose-200 text-rose-900",
    iconColor: "text-rose-600"
  }
];

export default function RoadmapPage() {
  return (
    <div className="py-16 md:py-32 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <FadeIn>
        <SectionHeader 
          title="AWS Learning Roadmap" 
          subtitle="Follow this structured path to progress from beginner to advanced AWS cloud architect. Use the prompts in each category to accelerate your learning and build real-world skills."
          centered
        />
      </FadeIn>

      <div className="mt-16 space-y-8">
        {stages.map((stage, index) => (
          <FadeIn key={stage.title} delay={index * 0.1}>
            <div className={`p-8 rounded-3xl border ${stage.color} shadow-sm relative`}>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex-1">
                  <h3 className="text-2xl font-extrabold font-display mb-2 tracking-tight">{stage.title}</h3>
                  <p className="text-lg opacity-80 mb-6">{stage.description}</p>
                  
                  <ul className="space-y-3">
                    {stage.topics.map(topic => (
                      <li key={topic} className="flex items-center gap-3 font-medium">
                        <CheckCircle2 className={`w-5 h-5 ${stage.iconColor}`} />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            {index < stages.length - 1 && (
              <div className="flex justify-center py-4">
                <ArrowDown className="w-8 h-8 text-slate-300" />
              </div>
            )}
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
