"use client";

import type { LucideIcon } from "lucide-react";
import {
  User,
  Rocket,
  Zap,
  FileText,
  ShieldAlert,
  TerminalSquare,
  Bot,
  Github,
  Radio,
} from "lucide-react";
import { AppName } from "@/types";

const ICON_MAP: Record<AppName, LucideIcon> = {
  about: User,
  projects: Rocket,
  skills: Zap,
  experience: FileText,
  cyberlab: ShieldAlert,
  terminal: TerminalSquare,
  "ai-assistant": Bot,
  github: Github,
  contact: Radio,
};

interface AppIconProps {
  appId: AppName;
  size?: number;
  className?: string;
}

export default function AppIcon({ appId, size = 18, className = "" }: AppIconProps) {
  const IconComponent = ICON_MAP[appId];

  if (!IconComponent) return null;

  return <IconComponent size={size} strokeWidth={1.8} className={className} />;
}
