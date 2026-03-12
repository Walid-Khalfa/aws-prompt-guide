import { services } from "@/data/services";
import { ServiceCard } from "@/components/ServiceCard";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeader } from "@/components/SectionHeader";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-slate-50/50 pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
              AWS Service <span className="text-blue-600">Deep Dives</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              In-depth guides, best practices, and architectural patterns for the core AWS services that power the modern cloud.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <FadeIn key={service.id} delay={index * 0.1}>
              <ServiceCard service={service} />
            </FadeIn>
          ))}
        </div>
      </div>
    </main>
  );
}
