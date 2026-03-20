"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PROJECTS = [
  {
    id: 1,
    title: "AI Automation Bot",
    description: "Bot de automação com IA para classificação e processamento de documentos. Integra GPT-4 via API com pipeline de dados em Python.",
    tags: ["Python", "OpenAI", "FastAPI", "Docker"],
    icon: "🤖",
    color: "#7B61FF",
    status: "PRODUCTION",
    lines: "~2.4k",
    year: "2024",
  },
  {
    id: 2,
    title: "API Integration Hub",
    description: "Sistema centralizado de integração com múltiplas APIs REST. Gerencia autenticação, rate limiting e transformação de dados.",
    tags: ["Node.js", "TypeScript", "Redis", "PostgreSQL"],
    icon: "🔌",
    color: "#00F5FF",
    status: "ACTIVE",
    lines: "~3.1k",
    year: "2024",
  },
  {
    id: 3,
    title: "Intelligent Chatbot",
    description: "Chatbot corporativo com NLP avançado para suporte técnico interno. Integrado ao sistema de tickets e base de conhecimento.",
    tags: ["Python", "NLP", "WebSocket", "React"],
    icon: "💬",
    color: "#22C55E",
    status: "DEPLOYED",
    lines: "~1.8k",
    year: "2023",
  },
  {
    id: 4,
    title: "Analytics Dashboard",
    description: "Dashboard interativo de análise de dados com visualizações em tempo real. Conecta múltiplas fontes via ETL automatizado.",
    tags: ["Power BI", "Python", "SQL", "DAX"],
    icon: "📊",
    color: "#F59E0B",
    status: "ACTIVE",
    lines: "~900",
    year: "2024",
  },
  {
    id: 5,
    title: "CyberSec Scanner",
    description: "Ferramenta de scan de vulnerabilidades para APIs web. Detecta exposições comuns do OWASP Top 10 de forma automatizada.",
    tags: ["Python", "OWASP", "Requests", "SQLMap"],
    icon: "🔍",
    color: "#EF4444",
    status: "RESEARCH",
    lines: "~1.2k",
    year: "2024",
  },
  {
    id: 6,
    title: "Web Scraper Engine",
    description: "Engine de web scraping com suporte a JavaScript rendering, rotação de proxies e armazenamento estruturado em banco de dados.",
    tags: ["Python", "Selenium", "BeautifulSoup", "MongoDB"],
    icon: "🕷️",
    color: "#60A5FA",
    status: "ACTIVE",
    lines: "~780",
    year: "2023",
  },
];

const STATUS_COLORS: Record<string, string> = {
  PRODUCTION: "#22C55E",
  ACTIVE: "#00F5FF",
  DEPLOYED: "#7B61FF",
  RESEARCH: "#F59E0B",
};

export default function ProjectsApp() {
  const [selected, setSelected] = useState<typeof PROJECTS[0] | null>(null);
  const [filter, setFilter] = useState("ALL");

  const tags = ["ALL", "Python", "TypeScript", "React", "Security"];
  const filtered = filter === "ALL" ? PROJECTS : PROJECTS.filter((p) => p.tags.some((t) => t.includes(filter)));

  return (
    <div className="h-full bg-[#0F172A] flex flex-col">
      {/* Filter */}
      <div className="flex gap-2 p-3 border-b border-[#1E293B] flex-wrap">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setFilter(tag)}
            className="px-2.5 py-1 rounded text-xs font-mono transition-all"
            style={{
              background: filter === tag ? "rgba(0,245,255,0.15)" : "transparent",
              color: filter === tag ? "#00F5FF" : "#64748B",
              border: filter === tag ? "1px solid rgba(0,245,255,0.3)" : "1px solid #334155",
            }}
          >
            {tag}
          </button>
        ))}
        <span className="ml-auto text-xs font-mono text-[#334155] self-center">
          {filtered.length} projects
        </span>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Projects grid */}
        <div className="flex-1 overflow-y-auto p-3">
          <div className="grid grid-cols-2 gap-3">
            {filtered.map((project, i) => (
              <motion.button
                key={project.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setSelected(selected?.id === project.id ? null : project)}
                className="text-left p-3 rounded-xl border transition-all hover:scale-[1.02]"
                style={{
                  background: selected?.id === project.id ? `${project.color}10` : "rgba(30,41,59,0.5)",
                  borderColor: selected?.id === project.id ? `${project.color}44` : "#334155",
                  boxShadow: selected?.id === project.id ? `0 0 15px ${project.color}20` : "none",
                }}
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="text-xl">{project.icon}</span>
                  <span
                    className="text-[10px] font-mono px-1.5 py-0.5 rounded"
                    style={{
                      background: `${STATUS_COLORS[project.status]}15`,
                      color: STATUS_COLORS[project.status],
                      border: `1px solid ${STATUS_COLORS[project.status]}30`,
                    }}
                  >
                    {project.status}
                  </span>
                </div>
                <h3 className="font-mono font-bold text-sm mb-1" style={{ color: project.color }}>
                  {project.title}
                </h3>
                <p className="text-[#64748B] text-xs font-mono line-clamp-2 mb-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-1.5 py-0.5 rounded"
                      style={{ background: "#1E293B", color: "#64748B", border: "1px solid #334155" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Detail panel */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 220, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="border-l border-[#1E293B] overflow-hidden flex-shrink-0"
            >
              <div className="p-4 w-[220px]">
                <div className="text-3xl mb-3">{selected.icon}</div>
                <h3 className="font-display font-bold text-sm mb-1" style={{ color: selected.color }}>
                  {selected.title}
                </h3>
                <p className="text-[#94A3B8] text-xs font-mono mb-4 leading-relaxed">
                  {selected.description}
                </p>
                <div className="space-y-2 mb-4">
                  {[
                    { label: "YEAR", value: selected.year },
                    { label: "LINES", value: selected.lines },
                    { label: "STATUS", value: selected.status },
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between items-center">
                      <span className="text-[#64748B] text-[10px] font-mono">{item.label}</span>
                      <span className="text-[#E2E8F0] text-[10px] font-mono">{item.value}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1">
                  {selected.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-1.5 py-0.5 rounded"
                      style={{ background: `${selected.color}15`, color: selected.color, border: `1px solid ${selected.color}30` }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
