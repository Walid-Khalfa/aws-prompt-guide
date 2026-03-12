import { services } from "@/data/services";
import { prompts } from "@/data/prompts";
import { ServiceIcon } from "@/components/ServiceIcon";
import { PromptCard } from "@/components/PromptCard";
import { FadeIn } from "@/components/FadeIn";
import { ArrowLeft, BookOpen, CheckCircle2, Lightbulb, Rocket } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return services.map((service) => ({
    id: service.id,
  }));
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const service = services.find((s) => s.id === id);

  if (!service) {
    notFound();
  }

  const relatedPrompts = prompts.filter((p) => service.relatedPrompts.includes(p.id));

  return (
    <main className="min-h-screen bg-slate-50/50 pt-24 pb-32">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <Link 
            href="/services" 
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Services
          </Link>

          <div className="bg-white rounded-3xl border border-slate-200/60 p-8 md:p-12 shadow-xl mb-12">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="p-5 rounded-2xl bg-slate-900 shadow-2xl shrink-0">
                <ServiceIcon name={service.icon} className="w-10 h-10 text-white" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[10px] font-bold uppercase tracking-widest mb-4">
                  {service.category}
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
                  {service.name}
                </h1>
                <p className="text-xl text-slate-600 leading-relaxed max-w-3xl">
                  {service.longDescription}
                </p>
                
                <div className="mt-8 flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-widest">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Primary Pillar: <span className="text-slate-900">{service.wellArchitectedPillar}</span>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <FadeIn delay={0.1}>
            <div className="bg-white rounded-2xl border border-slate-200/60 p-8 shadow-sm h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">Best Practices</h2>
              </div>
              <ul className="space-y-4">
                {service.bestPractices.map((practice, i) => (
                  <li key={i} className="flex gap-3 text-slate-600 leading-relaxed text-sm">
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                    {practice}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="bg-white rounded-2xl border border-slate-200/60 p-8 shadow-sm h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">Common Use Cases</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.commonUseCases.map((useCase, i) => (
                  <div key={i} className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-sm font-medium text-slate-700">
                    <Rocket className="w-4 h-4 text-slate-400" />
                    {useCase}
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>

        {relatedPrompts.length > 0 && (
          <FadeIn delay={0.3}>
            <div className="mb-8 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
                <BookOpen className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Related Prompts</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedPrompts.map((prompt) => (
                <PromptCard key={prompt.id} prompt={prompt} detailed={false} />
              ))}
            </div>
          </FadeIn>
        )}
      </div>
    </main>
  );
}
