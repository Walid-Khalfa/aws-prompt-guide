"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { ArrowRight, Github } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { useRef } from "react";

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax effects for the background blobs
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative pt-24 pb-24 md:pt-32 md:pb-40 overflow-hidden">
      {/* Dynamic Background */}
      <motion.div 
        style={{ opacity }} 
        className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"
      >
        <motion.div 
          style={{ y: y1 }}
          className="absolute left-[10%] top-0 -z-10 h-[400px] w-[400px] rounded-full bg-blue-500/20 blur-[120px] mix-blend-multiply"
        />
        <motion.div 
          style={{ y: y2 }}
          className="absolute right-[10%] top-[20%] -z-10 h-[300px] w-[300px] rounded-full bg-indigo-500/20 blur-[100px] mix-blend-multiply"
        />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <FadeIn delay={0.1}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200/60 text-slate-700 text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
            <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse" aria-hidden="true"></span>
            Built for the AWS Prompt the Planet Challenge
          </div>
        </FadeIn>
        
        <FadeIn delay={0.2}>
          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-slate-900 via-slate-800 to-slate-600 mb-6 font-display max-w-4xl mx-auto leading-[1.1] pb-2">
            AWS Prompt Toolkit
          </h1>
        </FadeIn>
        
        <FadeIn delay={0.3}>
          <p className="text-lg sm:text-xl md:text-2xl font-medium text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            High-impact prompts to help developers design, secure, optimize, and deploy AWS infrastructure with AI.
          </p>
        </FadeIn>
        
        <FadeIn delay={0.4}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/prompts" 
              className="bg-slate-900 text-white px-8 py-4 rounded-full font-semibold hover:bg-slate-800 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 w-full sm:w-auto flex items-center justify-center gap-2"
            >
              Explore Prompts <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
            <Link 
              href="/roadmap" 
              className="bg-white text-slate-900 ring-1 ring-inset ring-slate-200 px-8 py-4 rounded-full font-semibold hover:bg-slate-50 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 w-full sm:w-auto flex items-center justify-center gap-2"
            >
              View Roadmap
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
