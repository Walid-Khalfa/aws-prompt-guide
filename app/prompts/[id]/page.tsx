import { prompts } from "@/data/prompts";
import { PromptCard } from "@/components/PromptCard";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return prompts.map((prompt) => ({
    id: prompt.id,
  }));
}

export default async function PromptDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const prompt = prompts.find((p) => p.id === id);

  if (!prompt) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-50/50 pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link 
          href="/prompts" 
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to all prompts
        </Link>
        <PromptCard prompt={prompt} detailed={true} />
      </div>
    </div>
  );
}
