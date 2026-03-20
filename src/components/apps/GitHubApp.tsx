"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const REPOS = [
  {
    name: "ai-automation-bot",
    desc: "Bot de automação com IA para processamento de documentos",
    lang: "Python",
    stars: 8,
    forks: 2,
    color: "#3B82F6",
    updated: "2 dias atrás",
  },
  {
    name: "api-integration-hub",
    desc: "Sistema centralizado de integração com múltiplas APIs REST",
    lang: "TypeScript",
    stars: 5,
    forks: 1,
    color: "#60A5FA",
    updated: "1 semana atrás",
  },
  {
    name: "cybersec-scanner",
    desc: "Ferramenta de scan de vulnerabilidades para APIs web",
    lang: "Python",
    stars: 6,
    forks: 3,
    color: "#3B82F6",
    updated: "3 dias atrás",
  },
  {
    name: "intelligent-chatbot",
    desc: "Chatbot corporativo com NLP para suporte técnico",
    lang: "Python",
    stars: 4,
    forks: 1,
    color: "#3B82F6",
    updated: "2 semanas atrás",
  },
  {
    name: "gustavoos-portfolio",
    desc: "Portfólio interativo estilo sistema operacional",
    lang: "TypeScript",
    stars: 12,
    forks: 2,
    color: "#60A5FA",
    updated: "hoje",
  },
];

const LANG_STATS = [
  { name: "Python", pct: 45, color: "#3B82F6" },
  { name: "TypeScript", pct: 28, color: "#60A5FA" },
  { name: "C#", pct: 16, color: "#7B61FF" },
  { name: "HTML/CSS", pct: 11, color: "#F59E0B" },
];

function ContributionGraph() {
  const weeks = 16;
  const days = 7;

  const [cells] = useState(() =>
    Array.from({ length: weeks * days }, () => Math.random())
  );

  const getColor = (val: number) => {
    if (val < 0.3) return "rgba(51,65,85,0.5)";
    if (val < 0.5) return "rgba(34,197,94,0.2)";
    if (val < 0.7) return "rgba(34,197,94,0.5)";
    if (val < 0.9) return "rgba(34,197,94,0.8)";
    return "#22C55E";
  };

  return (
    <div className="overflow-x-auto">
      <div
        className="grid gap-0.5"
        style={{
          gridTemplateColumns: `repeat(${weeks}, 1fr)`,
          gridTemplateRows: `repeat(${days}, 1fr)`,
          width: "fit-content",
        }}
      >
        {Array.from({ length: weeks }, (_, w) =>
          Array.from({ length: days }, (_, d) => {
            const idx = w * days + d;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.001 }}
                className="w-3 h-3 rounded-sm"
                style={{ background: getColor(cells[idx]) }}
                title={`${Math.floor(cells[idx] * 5)} contributions`}
              />
            );
          })
        )}
      </div>
    </div>
  );
}

export default function GitHubApp() {
  return (
    <div className="h-full bg-[#0F172A] overflow-y-auto p-4 space-y-4">
      {/* Profile */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4 p-4 rounded-xl border"
        style={{ background: "rgba(30,41,59,0.4)", borderColor: "#334155" }}
      >
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center text-2xl border-2"
          style={{
            background: "linear-gradient(135deg, #1E293B, #334155)",
            borderColor: "#64748B",
            boxShadow: "0 0 15px rgba(100,116,139,0.3)",
          }}
        >
          🐙
        </div>
        <div>
          <p className="text-white font-display font-bold">gustavoalessio</p>
          <p className="text-[#64748B] text-sm font-mono">Gustavo Aléssio Gabriel</p>
          <div className="flex gap-4 mt-1">
            <span className="text-xs font-mono text-[#94A3B8]">
              <span className="text-white font-bold">12</span> repos
            </span>
            <span className="text-xs font-mono text-[#94A3B8]">
              <span className="text-white font-bold">200+</span> commits
            </span>
            <span className="text-xs font-mono text-[#94A3B8]">
              <span className="text-white font-bold">24</span> stars
            </span>
          </div>
        </div>
        <a
          href="https://github.com/gustavoalessio"
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto px-3 py-1.5 rounded-lg text-xs font-mono transition-all hover:scale-105"
          style={{
            background: "rgba(100,116,139,0.2)",
            border: "1px solid rgba(100,116,139,0.4)",
            color: "#94A3B8",
          }}
        >
          Ver perfil →
        </a>
      </motion.div>

      {/* Contribution graph */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="p-4 rounded-xl border"
        style={{ background: "rgba(30,41,59,0.3)", borderColor: "#1E293B" }}
      >
        <p className="text-[#64748B] text-xs font-mono tracking-widest mb-3">CONTRIBUTION GRAPH — 2024</p>
        <ContributionGraph />
        <p className="text-[#64748B] text-xs font-mono mt-2">200+ contributions no último ano</p>
      </motion.div>

      {/* Languages */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="p-4 rounded-xl border"
        style={{ background: "rgba(30,41,59,0.3)", borderColor: "#1E293B" }}
      >
        <p className="text-[#64748B] text-xs font-mono tracking-widest mb-3">LINGUAGENS MAIS USADAS</p>
        <div className="flex gap-0 rounded-full overflow-hidden mb-3 h-2">
          {LANG_STATS.map((l) => (
            <motion.div
              key={l.name}
              initial={{ width: 0 }}
              animate={{ width: `${l.pct}%` }}
              transition={{ duration: 0.8, delay: 0.3 }}
              style={{ background: l.color }}
            />
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          {LANG_STATS.map((l) => (
            <div key={l.name} className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: l.color }} />
              <span className="text-[#94A3B8] text-xs font-mono">
                {l.name} <span className="text-[#64748B]">{l.pct}%</span>
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Repos */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <p className="text-[#64748B] text-xs font-mono tracking-widest mb-3">REPOSITÓRIOS RECENTES</p>
        <div className="space-y-2">
          {REPOS.map((repo, i) => (
            <motion.div
              key={repo.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 + 0.4 }}
              className="flex items-start justify-between p-3 rounded-xl border hover:border-[#334155] transition-all hover:scale-[1.01]"
              style={{ background: "rgba(30,41,59,0.3)", borderColor: "#1E293B" }}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[#00F5FF] text-sm font-mono font-bold truncate">{repo.name}</span>
                </div>
                <p className="text-[#64748B] text-xs font-mono mb-2 truncate">{repo.desc}</p>
                <div className="flex items-center gap-3 text-[10px] font-mono text-[#64748B]">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full" style={{ background: repo.color }} />
                    {repo.lang}
                  </span>
                  <span>⭐ {repo.stars}</span>
                  <span>🍴 {repo.forks}</span>
                </div>
              </div>
              <span className="text-[10px] font-mono text-[#334155] ml-3 flex-shrink-0">{repo.updated}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
