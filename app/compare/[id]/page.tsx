import { comparisons } from "@/data/comparisons";
import { prompts } from "@/data/prompts";
import { PromptCard } from "@/components/PromptCard";
import { FadeIn } from "@/components/FadeIn";
import { ArrowLeft, CheckCircle2, XCircle, HelpCircle, Trophy, BookOpen } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return comparisons.map((comparison) => ({
    id: comparison.id,
  }));
}

export default async function ComparisonDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const comparison = comparisons.find((c) => c.id === id);

  if (!comparison) {
    notFound();
  }

  const relatedPrompts = prompts.filter((p) => comparison.relatedPrompts.includes(p.id));

  return (
    <main className="min-h-screen bg-slate-50/50 pt-24 pb-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <Link 
            href="/compare" 
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Comparisons
          </Link>

          <header className="mb-12">
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
              {comparison.title}
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-3xl">
              {comparison.description}
            </p>
          </header>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {comparison.sides.map((side, index) => (
            <FadeIn key={side.name} delay={index * 0.1}>
              <article className="bg-white rounded-3xl border border-slate-200/60 shadow-xl overflow-hidden h-full flex flex-col">
                <div className={`p-8 ${index === 0 ? "bg-blue-600" : "bg-indigo-600"} text-white`}>
                  <h2 className="text-2xl font-bold mb-2">{side.name}</h2>
                  <p className="text-white/80 text-sm leading-relaxed">{side.description}</p>
                </div>
                
                <div className="p-8 space-y-8 flex-grow">
                  <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Pros
                    </h3>
                    <ul className="space-y-3">
                      {side.pros.map((pro, i) => (
                        <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                          <span className="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-rose-500" /> Cons
                    </h3>
                    <ul className="space-y-3">
                      {side.cons.map((con, i) => (
                        <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                          <span className="mt-1 w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0" />
                          {con}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-blue-500" /> Ideal For
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {side.idealFor.map((item, i) => (
                        <span key={i} className="px-3 py-1 rounded-lg bg-slate-50 border border-slate-100 text-xs font-medium text-slate-700">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3}>
          <div className="bg-amber-50 rounded-3xl border border-amber-100 p-8 md:p-12 mb-16 shadow-inner">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-xl bg-amber-200 text-amber-800">
                <Trophy className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-extrabold text-amber-900">Expert Verdict</h2>
            </div>
            <p className="text-lg text-amber-900/80 leading-relaxed font-medium italic">
              &quot;{comparison.verdict}&quot;
            </p>
          </div>
        </FadeIn>

        {relatedPrompts.length > 0 && (
          <FadeIn delay={0.4}>
            <div className="mb-8 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-slate-900 text-white">
                <BookOpen className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Explore Patterns</h2>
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
