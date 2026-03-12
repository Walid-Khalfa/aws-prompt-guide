import Link from 'next/link';
import { Sparkles, Terminal, BookOpen, GitCompare, ArrowRight, ShieldCheck, Zap, BarChart3 } from 'lucide-react';
import { FadeIn } from '@/components/FadeIn';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden bg-slate-50">
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#0f172a_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest mb-8">
                <Sparkles className="w-3.5 h-3.5" />
                Competition Ready - AWS Prompt Toolkit
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-slate-900 tracking-tight font-display mb-8 leading-[1.05]">
                Build better on <span className="text-blue-600">AWS</span> <br /> with AI Prompts.
              </h1>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-12">
                Accelerate your cloud journey with production-ready, security-audited, and cost-optimized AI prompts designed specifically for AWS architects and builders.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link 
                  href="/prompts" 
                  className="bg-slate-900 text-white px-10 py-5 rounded-full text-lg font-bold hover:bg-slate-800 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 w-full sm:w-auto text-center"
                >
                  Explore the Library
                </Link>
                <Link 
                  href="/services" 
                  className="bg-white text-slate-900 border border-slate-200 px-10 py-5 rounded-full text-lg font-bold hover:bg-slate-50 transition-all w-full sm:w-auto text-center"
                >
                  Service Deep Dives
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <FadeIn delay={0.1}>
              <div className="group">
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-200 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Curated Library</h3>
                <p className="text-slate-600 leading-relaxed">
                  10+ production-grade prompts covering serverless, security, networking, and cost optimization. Each with detailed problem descriptions and expected outcomes.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="group">
                <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-200 group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Deep Dives</h3>
                <p className="text-slate-600 leading-relaxed">
                  In-depth architectural analysis and best practices for core AWS services like S3, Lambda, and IAM, fully integrated with our prompt ecosystem.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="group">
                <div className="w-14 h-14 bg-amber-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-amber-200 group-hover:scale-110 transition-transform">
                  <GitCompare className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Trade-off Analysis</h3>
                <p className="text-slate-600 leading-relaxed">
                  A side-by-side comparison tool to help you navigate critical architectural decisions, such as Serverless vs. Managed Containers or NoSQL vs. RDBMS.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Trust Quote / Alignment */}
      <section className="py-24 bg-slate-950 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/10 blur-[120px] rounded-full"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <FadeIn>
            <Zap className="w-12 h-12 text-blue-500 mx-auto mb-8" />
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-8">
              Aligned with the AWS <br /> Well-Architected Framework
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
              Our prompts are meticulously crafted to ensure your generated infrastructure follows the five pillars: Security, Reliability, Performance Efficiency, Cost Optimization, and Operational Excellence.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8 tracking-tight">
              Ready to elevate your AWS engineering?
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link 
                href="/prompts" 
                className="bg-blue-600 text-white px-10 py-5 rounded-full text-lg font-bold hover:bg-blue-700 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center gap-2 group"
              >
                Access the Library <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
