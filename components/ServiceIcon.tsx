"use client";

import { 
  Database, 
  Zap, 
  Server, 
  Shield, 
  Network, 
  Globe, 
  Cloud,
  Layers,
  BarChart3,
  HardDrive
} from "lucide-react";

interface ServiceIconProps {
  name: string;
  className?: string;
}

export function ServiceIcon({ name, className = "w-6 h-6" }: ServiceIconProps) {
  const iconMap: Record<string, any> = {
    database: Database,
    zap: Zap,
    server: Server,
    shield: Shield,
    network: Network,
    globe: Globe,
    cloud: Cloud,
    layers: Layers,
    "bar-chart": BarChart3,
    "hard-drive": HardDrive,
  };

  const IconComponent = iconMap[name.toLowerCase()] || Cloud;

  return <IconComponent className={className} />;
}
