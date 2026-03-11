import { Example } from "@/data/examples";
import { CheckCircle2, TerminalSquare } from "lucide-react";

interface ExampleCardProps {
  example: Example;
}

export function ExampleCard({ example }: ExampleCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/60 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="p-6 md:p-8 border-b border-slate-100 bg-slate-50/50">
        <div className="flex flex-wrap gap-2 mb-5">
          {example.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 rounded-full bg-white border border-slate-200/60 text-slate-700 text-xs font-bold tracking-widest uppercase">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 font-display mb-3 tracking-tight">
          {example.title}
        </h3>
        <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-100">
          <TerminalSquare className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
          <p className="text-slate-700 leading-relaxed text-base">
            <strong className="text-slate-900 font-semibold">Scenario:</strong> {example.scenario}
          </p>
        </div>
      </div>
      <div className="p-6 md:p-8 bg-white">
        <div className="flex items-start gap-4">
          <div className="bg-emerald-50 p-2 rounded-full shrink-0">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-2">Output Summary</h4>
            <p className="text-slate-600 leading-relaxed text-base">
              {example.outputSummary}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
