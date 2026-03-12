'use client';

import { useState, useCallback } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Copy, Check, Download, CheckCircle, AlertTriangle, Info } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language: string;
  filename?: string;
  showLineNumbers?: boolean;
}

export function CodeBlock({ code, language, filename, showLineNumbers = true }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [code]);

  const handleDownload = useCallback(() => {
    const extensions: Record<string, string> = {
      terraform: 'tf',
      cloudformation: 'yaml',
      cdk_ts: 'ts',
      cdk_python: 'py',
      pulumi: 'ts',
      hcl: 'hcl',
      yaml: 'yaml',
      json: 'json',
      typescript: 'ts',
      javascript: 'js',
      python: 'py',
    };
    
    const ext = extensions[language.toLowerCase()] || 'txt';
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename || 'generated'}.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [code, language, filename]);

  return (
    <div className="relative group rounded-xl overflow-hidden border border-slate-700">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-800/80 border-b border-slate-700">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate-400 uppercase">{language}</span>
          {filename && (
            <>
              <span className="text-slate-600">•</span>
              <span className="text-xs text-slate-300">{filename}</span>
            </>
          )}
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={handleCopy}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
            title="Copy code"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          </button>
          <button
            onClick={handleDownload}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
            title="Download file"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      {/* Code */}
      <SyntaxHighlighter
        language={language}
        style={vscDarkPlus}
        showLineNumbers={showLineNumbers}
        customStyle={{
          margin: 0,
          padding: '1rem',
          fontSize: '0.875rem',
          lineHeight: '1.5',
          background: 'transparent',
        }}
        lineNumberStyle={{
          minWidth: '2.5em',
          paddingRight: '1em',
          color: '#6b7280',
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}

interface CostBadgeProps {
  cost: string;
  breakdown?: Array<{ service: string; monthlyCost: string }>;
}

export function CostBadge({ cost, breakdown }: CostBadgeProps) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-lg">
      <CheckCircle className="w-4 h-4 text-green-500" />
      <span className="text-sm text-green-400 font-medium">Est. {cost}/month</span>
    </div>
  );
}

interface WarningBadgeProps {
  warnings: string[];
}

export function WarningBadge({ warnings }: WarningBadgeProps) {
  if (!warnings || warnings.length === 0) return null;
  
  return (
    <div className="flex flex-wrap gap-2">
      {warnings.map((warning, i) => (
        <div
          key={i}
          className="inline-flex items-center gap-1.5 px-2 py-1 bg-amber-500/10 border border-amber-500/20 rounded-md"
        >
          <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
          <span className="text-xs text-amber-400">{warning}</span>
        </div>
      ))}
    </div>
  );
}

interface InfoBadgeProps {
  services: string[];
}

export function InfoBadge({ services }: InfoBadgeProps) {
  if (!services || services.length === 0) return null;
  
  return (
    <div className="flex flex-wrap gap-2">
      {services.slice(0, 5).map((service, i) => (
        <span
          key={i}
          className="inline-flex items-center gap-1 px-2 py-1 bg-blue-500/10 border border-blue-500/20 rounded-md"
        >
          <Info className="w-3.5 h-3.5 text-blue-400" />
          <span className="text-xs text-blue-300">{service}</span>
        </span>
      ))}
      {services.length > 5 && (
        <span className="text-xs text-slate-500">+{services.length - 5} more</span>
      )}
    </div>
  );
}
