import Link from "next/link";
import { ArrowRight, Code2, ShieldCheck, Zap } from "lucide-react";
import { prompts } from "@/data/prompts";
import { PromptCard } from "@/components/PromptCard";
import { SectionHeader } from "@/components/SectionHeader";
import { CTASection } from "@/components/CTASection";
import { FadeIn } from "@/components/FadeIn";
import { HeroSection } from "@/components/HeroSection";

export default function Home() {
  // Display only top 3 prompts on homepage
  const featuredPrompts = prompts.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Prompts Section */}
      <section className="py-20 md:py-32 bg-slate-50/50 border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
              <SectionHeader 
                title="A curated toolkit of reusable prompts for real AWS workflows." 
                subtitle="Stop wrestling with blank context windows. Start with proven prompts designed to generate production-ready AWS solutions."
              />
              <Link href="/prompts" className="shrink-0 text-slate-900 font-semibold hover:text-blue-600 transition-colors flex items-center gap-2 mb-4 md:mb-16">
                View all prompts <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </FadeIn>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredPrompts.map((prompt, index) => (
              <FadeIn key={prompt.id} delay={index * 0.1}>
                <PromptCard prompt={prompt} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Why This Matters */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeader 
              title="Why this matters" 
              subtitle="AWS is incredibly powerful, but the sheer number of services and configuration options can be overwhelming. These prompts help reduce friction for builders by turning complex architecture, security, and cost questions into actionable guidance."
              centered
            />
          </FadeIn>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16 md:mt-20">
            <FadeIn delay={0.1}>
              <div className="text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-white border border-slate-200/60 shadow-sm rounded-2xl flex items-center justify-center mb-6 text-slate-700">
                  <Code2 className="w-8 h-8" aria-hidden="true" />
                </div>
                <h3 className="text-xl md:text-2xl font-extrabold font-display mb-3 tracking-tight text-slate-900">Accelerate Design</h3>
                <p className="text-slate-600 leading-relaxed text-base md:text-lg">Go from idea to infrastructure diagram and Terraform code in minutes instead of days.</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-white border border-slate-200/60 shadow-sm rounded-2xl flex items-center justify-center mb-6 text-slate-700">
                  <ShieldCheck className="w-8 h-8" aria-hidden="true" />
                </div>
                <h3 className="text-xl md:text-2xl font-extrabold font-display mb-3 tracking-tight text-slate-900">Secure by Default</h3>
                <p className="text-slate-600 leading-relaxed text-base md:text-lg">Generate least-privilege IAM policies and secure network configurations instantly.</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-white border border-slate-200/60 shadow-sm rounded-2xl flex items-center justify-center mb-6 text-slate-700">
                  <Zap className="w-8 h-8" aria-hidden="true" />
                </div>
                <h3 className="text-xl md:text-2xl font-extrabold font-display mb-3 tracking-tight text-slate-900">Optimize Costs</h3>
                <p className="text-slate-600 leading-relaxed text-base md:text-lg">Identify quick wins for cost reduction and right-size your resources effectively.</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Roadmap Teaser Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="bg-slate-50 border border-slate-200/60 rounded-[2rem] p-8 md:p-16 text-center shadow-sm">
              <h2 className="text-3xl md:text-4xl font-extrabold font-display mb-6 tracking-tight text-slate-900">
                Follow the Learning Roadmap
              </h2>
              <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
                Not sure where to start? We&apos;ve organized our prompts into a structured 5-stage learning path, taking you from AWS fundamentals to advanced architecture.
              </p>
              <Link 
                href="/roadmap" 
                className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                View the Roadmap <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Built for Developers */}
      <section className="py-20 md:py-32 bg-slate-950 text-white border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight font-display mb-6">
              Built for developers
            </h2>
            <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-12 md:mb-16">
              Whether you are a startup team moving fast, a solo builder launching your first SaaS, a cloud engineer optimizing infrastructure, or a technical learner exploring AWS, this toolkit is designed to make you more productive.
            </p>
          </FadeIn>
          <ul className="flex flex-wrap justify-center gap-3 md:gap-4">
            {["Developers learning AWS", "Startups launching products", "Teams optimizing costs", "Builders deploying AI", "DevOps engineers"].map((audience, index) => (
              <FadeIn key={audience} delay={index * 0.1}>
                <li className="px-4 py-2 md:px-5 md:py-2.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs md:text-sm font-bold tracking-widest uppercase">
                  {audience}
                </li>
              </FadeIn>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA Section */}
      <FadeIn>
        <CTASection />
      </FadeIn>
    </div>
  );
}
