"use client";

import { Prompt } from "@/data/prompts";
import { ArrowRight, Sparkles, Copy, Check, BarChart2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

interface PromptCardProps {
  prompt: Prompt;
  detailed?: boolean;
}

export function PromptCard({ prompt, detailed = false }: PromptCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt.promptTemplate);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const levelColor = {
    Beginner: "bg-emerald-100 text-emerald-800 border-emerald-200",
    Intermediate: "bg-amber-100 text-amber-800 border-amber-200",
    Advanced: "bg-rose-100 text-rose-800 border-rose-200",
  }[prompt.level];

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/60 p-6 sm:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300 flex flex-col h-full">
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200/60 text-slate-700 text-xs font-bold uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          {prompt.category}
        </div>
        <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-widest ${levelColor}`}>
          <BarChart2 className="w-3.5 h-3.5" aria-hidden="true" />
          {prompt.level}
        </div>
      </div>
      
      <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 mb-3 font-display tracking-tight">
        {prompt.title}
      </h3>
      
      <p className="text-slate-600 mb-8 flex-grow leading-relaxed text-base">
        {prompt.shortDescription}
      </p>

      {detailed && (
        <div className="mt-2 mb-8 space-y-6 flex-grow">
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-100">
            <h4 className="text-xs font-bold text-slate-900 mb-2 uppercase tracking-widest">The Problem</h4>
            <p className="text-sm text-slate-600 leading-relaxed">{prompt.problemDescription}</p>
          </div>
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-100">
            <h4 className="text-xs font-bold text-slate-900 mb-2 uppercase tracking-widest">Example Use Case</h4>
            <p className="text-sm text-slate-600 leading-relaxed">{prompt.exampleUseCase}</p>
          </div>
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-100">
            <h4 className="text-xs font-bold text-slate-900 mb-2 uppercase tracking-widest">Expected Output</h4>
            <p className="text-sm text-slate-600 leading-relaxed">{prompt.expectedOutput}</p>
          </div>
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-100">
            <h4 className="text-xs font-bold text-slate-900 mb-2 uppercase tracking-widest">Key Services</h4>
            <div className="flex flex-wrap gap-2 mt-2">
              {prompt.keyServices.map(service => (
                <span key={service} className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700 text-xs font-semibold">
                  {service}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-8">
            <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 shadow-lg">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-slate-900/50">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-slate-700/50" />
                  <div className="w-3 h-3 rounded-full bg-slate-700/50" />
                  <div className="w-3 h-3 rounded-full bg-slate-700/50" />
                </div>
                <button
                  onClick={handleCopy}
                  aria-label="Copy prompt text"
                  className="text-xs font-medium text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 bg-white/5 hover:bg-white/10 px-2.5 py-1.5 rounded-md"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                  {copied ? "Copied!" : "Copy Prompt"}
                </button>
              </div>
              <div className="p-5 overflow-y-auto max-h-96">
                <pre className="text-[13px] leading-relaxed text-slate-300 font-mono whitespace-pre-wrap break-words">
                  {prompt.promptTemplate}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}

      {!detailed && (
        <Link 
          href={`/prompts/${prompt.id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors mt-auto group-hover:translate-x-1 duration-200"
        >
          View details <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
