"use client";

import { Service } from "@/data/services";
import { ServiceIcon } from "./ServiceIcon";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link 
      href={`/services/${service.id}`}
      className="group bg-white rounded-2xl border border-slate-200/60 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
    >
      <div className="mb-6 flex items-center justify-between">
        <div className="p-3 rounded-xl bg-slate-900 shadow-lg group-hover:scale-110 transition-transform duration-300">
          <ServiceIcon name={service.icon} className="w-6 h-6 text-white" />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
          {service.category}
        </span>
      </div>
      
      <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
        {service.name}
      </h3>
      
      <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
        {service.description}
      </p>
      
      <div className="flex items-center gap-2 text-sm font-bold text-slate-900 group-hover:gap-3 transition-all">
        Explore Deep Dive <ArrowRight className="w-4 h-4" />
      </div>
    </Link>
  );
}
