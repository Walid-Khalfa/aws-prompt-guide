"use client";

import Link from "next/link";
import { Github, Terminal, Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/60 bg-white/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="bg-slate-900 p-1.5 rounded-lg shadow-sm">
            <Terminal className="w-5 h-5 text-white" aria-hidden="true" />
          </div>
          <Link href="/" className="font-display font-bold text-lg text-slate-900 tracking-tight" onClick={() => setIsMenuOpen(false)}>
            AWS Prompt Toolkit
          </Link>
        </div>
        
        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
            Home
          </Link>
          <Link href="/prompts" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
            Prompts
          </Link>
          <Link href="/services" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
            Services
          </Link>
          <Link href="/compare" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
            Compare
          </Link>
          <Link href="/roadmap" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
            Roadmap
          </Link>
          <Link href="/examples" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
            Examples
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a 
            href="https://github.com/Walid-Khalfa/aws-prompt-guide" 
            target="_blank" 
            rel="noopener noreferrer"
            aria-label="View source on GitHub"
            className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <Link 
            href="/prompts" 
            className="bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-slate-800 transition-all shadow-sm"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 -mr-2 text-slate-600 hover:text-slate-900 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close mobile menu" : "Open mobile menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full border-b border-slate-200/60 bg-white px-4 py-6 shadow-xl">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
            <Link href="/" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-slate-700 hover:text-blue-600 transition-colors">
              Home
            </Link>
            <Link href="/prompts" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-slate-700 hover:text-blue-600 transition-colors">
              Prompts
            </Link>
            <Link href="/services" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-slate-700 hover:text-blue-600 transition-colors">
              Services
            </Link>
            <Link href="/compare" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-slate-700 hover:text-blue-600 transition-colors">
              Compare
            </Link>
            <Link href="/roadmap" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-slate-700 hover:text-blue-600 transition-colors">
              Roadmap
            </Link>
            <Link href="/examples" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-slate-700 hover:text-blue-600 transition-colors">
              Examples
            </Link>
            <div className="h-px bg-slate-100 my-1" />
            <a 
              href="https://github.com/Walid-Khalfa/aws-prompt-guide" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-base font-medium text-slate-700 hover:text-blue-600 transition-colors"
            >
              <Github className="w-5 h-5" aria-hidden="true" />
              View on GitHub
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
