import { promptSummaries } from "@/data/prompts";
import { SectionHeader } from "@/components/SectionHeader";
import { Terminal } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { PromptList } from "@/components/PromptList";

export const metadata = {
  title: "Prompts",
  description: "Browse the collection of high-impact AWS prompts.",
};

export default function PromptsPage() {
  return (
    <div className="py-16 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <FadeIn>
        <SectionHeader 
          title="The Prompt Toolkit" 
          subtitle="A comprehensive collection of AI prompts designed to solve real-world AWS engineering challenges. Copy these prompts into your favorite AI assistant to generate architectures, security policies, and cost optimizations."
        />
      </FadeIn>

      <PromptList prompts={promptSummaries} />

      {/* Playground Placeholder */}
      <FadeIn delay={0.2}>
        <div className="bg-slate-950 rounded-[2rem] md:rounded-[2.5rem] border border-slate-800 p-8 md:p-16 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-blue-500 opacity-20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-32 h-32 bg-indigo-500 opacity-20 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-slate-900 rounded-2xl shadow-inner flex items-center justify-center mb-8 border border-slate-800 text-slate-300">
              <Terminal className="w-8 h-8 md:w-10 md:h-10" aria-hidden="true" />
            </div>
            <h2 className="text-2xl md:text-4xl font-bold font-display text-white mb-6 tracking-tight">
              Interactive Prompt Playground
            </h2>
            <p className="text-base md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              We are building an interactive playground where you can test these prompts directly against AWS documentation and best practices.
            </p>
            <span className="inline-flex items-center px-5 py-2.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-sm font-semibold tracking-wide shadow-sm">
              Coming Soon
            </span>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
