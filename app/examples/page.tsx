import { examples } from "@/data/examples";
import { ExampleCard } from "@/components/ExampleCard";
import { SectionHeader } from "@/components/SectionHeader";
import { CTASection } from "@/components/CTASection";
import { FadeIn } from "@/components/FadeIn";

export const metadata = {
  title: "Examples",
  description: "See realistic examples of how the AWS Prompt Toolkit solves engineering challenges.",
};

export default function ExamplesPage() {
  return (
    <div className="py-16 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeader 
            title="Real-World Examples" 
            subtitle="See how builders are using these prompts to accelerate their AWS workflows, from initial startup infrastructure to enterprise security compliance."
          />
        </FadeIn>

        <div className="space-y-8 md:space-y-12 mb-24 md:mb-32">
          {examples.map((example, index) => (
            <FadeIn key={example.id} delay={index * 0.1}>
              <ExampleCard example={example} />
            </FadeIn>
          ))}
        </div>
      </div>

      <FadeIn>
        <CTASection />
      </FadeIn>
    </div>
  );
}
