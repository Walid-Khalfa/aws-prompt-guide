"use client";

import { useState, useMemo } from "react";
import { PromptSummary, SkillLevel } from "@/data/prompts";
import { PromptCard } from "@/components/PromptCard";
import { FadeIn } from "@/components/FadeIn";
import { Search, Filter } from "lucide-react";

interface PromptListProps {
  prompts: PromptSummary[];
}

export function PromptList({ prompts }: PromptListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedLevel, setSelectedLevel] = useState<SkillLevel | "All">("All");

  const categories = useMemo(() => {
    const cats = new Set(prompts.map(p => p.category));
    return ["All", ...Array.from(cats)].sort();
  }, [prompts]);

  const levels: (SkillLevel | "All")[] = ["All", "Beginner", "Intermediate", "Advanced"];

  const filteredPrompts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return prompts.filter(prompt => {
      const matchesSearch =
        query.length === 0 ||
        prompt.title.toLowerCase().includes(query) ||
        prompt.shortDescription.toLowerCase().includes(query) ||
        prompt.category.toLowerCase().includes(query) ||
        prompt.keyServices.some((service) => service.toLowerCase().includes(query));
      const matchesCategory = selectedCategory === "All" || prompt.category === selectedCategory;
      const matchesLevel = selectedLevel === "All" || prompt.level === selectedLevel;
      
      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [prompts, searchQuery, selectedCategory, selectedLevel]);

  return (
    <div className="w-full">
      <div className="mb-12 space-y-6 bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors"
            placeholder="Search prompts by keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-widest text-xs flex items-center gap-2">
              <Filter className="w-3.5 h-3.5" /> Category
            </label>
            <select
              className="block w-full pl-3 pr-10 py-2.5 text-base border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-xl bg-slate-50 border"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="flex-1">
            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-widest text-xs flex items-center gap-2">
              <Filter className="w-3.5 h-3.5" /> Skill Level
            </label>
            <select
              className="block w-full pl-3 pr-10 py-2.5 text-base border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-xl bg-slate-50 border"
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value as SkillLevel | "All")}
            >
              {levels.map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mb-6 text-sm font-medium text-slate-500">
        Showing {filteredPrompts.length} prompt{filteredPrompts.length !== 1 ? 's' : ''}
      </div>

      {filteredPrompts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24 md:mb-32">
          {filteredPrompts.map((prompt, index) => (
            <FadeIn key={prompt.id} delay={Math.min(index * 0.05, 0.5)}>
              <PromptCard prompt={prompt} detailed={false} />
            </FadeIn>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-white rounded-2xl border border-slate-200/60 mb-24 md:mb-32">
          <p className="text-xl text-slate-500 font-medium">No prompts found matching your criteria.</p>
          <button 
            onClick={() => { setSearchQuery(""); setSelectedCategory("All"); setSelectedLevel("All"); }}
            className="mt-4 text-blue-600 hover:text-blue-800 font-semibold"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
