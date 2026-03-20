export type AppName =
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "cyberlab"
  | "terminal"
  | "ai-assistant"
  | "github"
  | "contact";

export type OSPhase = "boot" | "login" | "desktop";

export interface AppWindow {
  id: string;
  app: AppName;
  title: string;
  icon: string;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
}

export interface AppDefinition {
  id: AppName;
  title: string;
  icon: string;
  description: string;
  defaultSize: { width: number; height: number };
  color: string;
}

export const APP_DEFINITIONS: AppDefinition[] = [
  {
    id: "about",
    title: "About.exe",
    icon: "👤",
    description: "Perfil do profissional",
    defaultSize: { width: 680, height: 500 },
    color: "#00F5FF",
  },
  {
    id: "projects",
    title: "Projects.app",
    icon: "🚀",
    description: "Projetos desenvolvidos",
    defaultSize: { width: 780, height: 560 },
    color: "#7B61FF",
  },
  {
    id: "skills",
    title: "Skills.sys",
    icon: "⚡",
    description: "Habilidades técnicas",
    defaultSize: { width: 720, height: 540 },
    color: "#22C55E",
  },
  {
    id: "experience",
    title: "Experience.log",
    icon: "📋",
    description: "Experiência profissional",
    defaultSize: { width: 680, height: 480 },
    color: "#F59E0B",
  },
  {
    id: "cyberlab",
    title: "CyberLab.sec",
    icon: "🔐",
    description: "Laboratório de cibersegurança",
    defaultSize: { width: 760, height: 540 },
    color: "#EF4444",
  },
  {
    id: "terminal",
    title: "Terminal",
    icon: "💻",
    description: "Terminal do sistema",
    defaultSize: { width: 700, height: 480 },
    color: "#22C55E",
  },
  {
    id: "ai-assistant",
    title: "AI Assistant",
    icon: "🤖",
    description: "Assistente de IA",
    defaultSize: { width: 680, height: 540 },
    color: "#7B61FF",
  },
  {
    id: "github",
    title: "GitHub",
    icon: "🐙",
    description: "Repositórios e atividade",
    defaultSize: { width: 720, height: 500 },
    color: "#64748B",
  },
  {
    id: "contact",
    title: "Contact",
    icon: "📡",
    description: "Informações de contato",
    defaultSize: { width: 500, height: 400 },
    color: "#00F5FF",
  },
];
