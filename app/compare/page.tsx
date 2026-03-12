import { comparisons } from "@/data/comparisons";
import { ComparisonCard } from "@/components/ComparisonCard";
import { SectionHeader } from "@/components/SectionHeader";
import { FadeIn } from "@/components/FadeIn";

export const metadata = {
  title: "Compare",
  description: "Compare common AWS architecture options with pros, cons, and expert verdicts.",
};

export default function ComparePage() {
  return (
    <main className="min-h-screen bg-slate-50/50 pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeader
            title="Architecture Trade-offs"
            subtitle="Explore practical, side-by-side comparisons to pick the right AWS approach for your workload."
          />
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {comparisons.map((comparison, index) => (
            <FadeIn key={comparison.id} delay={Math.min(index * 0.08, 0.4)}>
              <ComparisonCard comparison={comparison} />
            </FadeIn>
          ))}
        </div>
      </div>
    </main>
  );
}
