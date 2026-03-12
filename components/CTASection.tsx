import { Github } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-16 md:py-24 bg-slate-950 text-white rounded-[2rem] md:rounded-[2.5rem] my-12 md:my-16 mx-4 sm:mx-6 lg:mx-8 px-6 text-center relative overflow-hidden shadow-2xl">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-blue-500 opacity-[0.15] blur-[100px]"></div>
      
      <div className="relative z-10 max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold font-display tracking-tight mb-6 text-white">
          Ready to build better on AWS?
        </h2>
        <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Join the community, explore the open project repository, and start using these prompts to accelerate your cloud engineering.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="https://github.com/Walid-Khalfa/aws-prompt-guide" 
            target="_blank" 
            rel="noopener noreferrer"
            aria-label="View project on GitHub"
            className="bg-white text-slate-900 px-8 py-4 rounded-full font-semibold hover:bg-slate-100 transition-all shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_-15px_rgba(255,255,255,0.5)] flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            <Github className="w-5 h-5" aria-hidden="true" />
            View on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
