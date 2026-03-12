"use client";

import { Comparison } from "@/data/comparisons";
import { GitCompare, ArrowRight } from "lucide-react";
import Link from "next/link";

interface ComparisonCardProps {
  comparison: Comparison;
}

export function ComparisonCard({ comparison }: ComparisonCardProps) {
  return (
    <Link 
      href={`/compare/${comparison.id}`}
      className="group bg-white rounded-2xl border border-slate-200/60 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
    >
      <div className="mb-6 flex items-center justify-between">
        <div className="p-3 rounded-xl bg-blue-600 shadow-lg group-hover:bg-blue-700 transition-colors duration-300">
          <GitCompare className="w-6 h-6 text-white" />
        </div>
      </div>
      
      <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
        {comparison.title}
      </h3>
      
      <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
        {comparison.description}
      </p>
      
      <div className="flex items-center gap-2 text-sm font-bold text-slate-900 group-hover:gap-3 transition-all">
        View Comparison <ArrowRight className="w-4 h-4" />
      </div>
    </Link>
  );
}
