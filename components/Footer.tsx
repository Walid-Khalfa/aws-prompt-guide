import { Terminal } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200/60 bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <div className="bg-slate-100 p-1.5 rounded-lg">
            <Terminal className="w-5 h-5 text-slate-600" aria-hidden="true" />
          </div>
          <span className="font-display font-bold text-slate-900 tracking-tight">AWS Prompt Toolkit</span>
        </div>
        
        <p className="text-sm text-slate-500 text-center md:text-left font-medium">
          Built for the AWS Prompt the Planet Challenge.
        </p>
        
        <div className="flex items-center gap-6">
          <a href="#" aria-label="Follow us on Twitter" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">Twitter</a>
          <a href="https://github.com" aria-label="View project on GitHub" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
