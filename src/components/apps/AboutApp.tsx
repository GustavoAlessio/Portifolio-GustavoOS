"use client";

import { motion } from "framer-motion";

const INFO_ITEMS = [
  { label: "NOME", value: "Gustavo Aléssio Gabriel", icon: "👤" },
  { label: "TÍTULO", value: "Assistente de TI | Desenvolvedor | Cibersegurança", icon: "🏷️" },
  { label: "LOCALIZAÇÃO", value: "Sorocaba — SP, Brasil", icon: "📍" },
  { label: "FORMAÇÃO", value: "Análise e Desenvolvimento de Sistemas", icon: "🎓" },
  { label: "STATUS", value: "Disponível para oportunidades", icon: "✅" },
];

const HIGHLIGHTS = [
  { icon: "🌐", text: "Desenvolvimento Web Full Stack" },
  { icon: "🤖", text: "Automação com IA & Machine Learning" },
  { icon: "🔌", text: "Integração de APIs REST" },
  { icon: "🔐", text: "Cibersegurança & Pentest" },
  { icon: "📊", text: "Data Analytics & Power BI" },
  { icon: "⚙️", text: "DevOps & Automação de Processos" },
];

export default function AboutApp() {
  return (
    <div className="h-full bg-[#0F172A] p-5 overflow-y-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start gap-4 mb-6"
      >
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-[#7B61FF] to-[#00F5FF] flex items-center justify-center text-3xl border border-[#00F5FF]/30"
            style={{ boxShadow: "0 0 20px rgba(0,245,255,0.2)" }}>
            G
          </div>
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#22C55E] rounded-full border-2 border-[#0F172A] flex items-center justify-center">
            <span className="text-[8px]">✓</span>
          </div>
        </div>

        <div>
          <h1 className="text-xl font-display font-bold text-white mb-1">
            Gustavo Aléssio Gabriel
          </h1>
          <p className="text-[#00F5FF] text-sm font-mono text-glow-cyan">
            Assistente de TI • Desenvolvedor • Cibersegurança
          </p>
          <div className="flex items-center gap-2 mt-2">
            <span className="w-2 h-2 bg-[#22C55E] rounded-full animate-pulse" />
            <span className="text-[#22C55E] text-xs font-mono">DISPONÍVEL</span>
            <span className="text-[#334155] text-xs font-mono">• Sorocaba, SP</span>
          </div>
        </div>
      </motion.div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-5 p-4 rounded-xl border"
        style={{
          background: "rgba(0,245,255,0.03)",
          borderColor: "rgba(0,245,255,0.1)",
        }}
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[#00F5FF] text-xs font-mono">▶ RESUMO.txt</span>
        </div>
        <p className="text-[#94A3B8] text-sm font-mono leading-relaxed">
          Profissional de TI formado em{" "}
          <span className="text-[#00F5FF]">Análise e Desenvolvimento de Sistemas</span>{" "}
          com experiência em{" "}
          <span className="text-[#7B61FF]">desenvolvimento web</span>,{" "}
          <span className="text-[#7B61FF]">automação de processos</span> e{" "}
          <span className="text-[#7B61FF]">integração de APIs REST</span>.
          Apaixonado por tecnologia, segurança da informação e soluções inovadoras.
        </p>
      </motion.div>

      {/* Info grid */}
      <div className="space-y-2 mb-5">
        {INFO_ITEMS.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 + 0.2 }}
            className="flex items-start gap-3 p-2.5 rounded-lg border border-[#1E293B] hover:border-[#334155] transition-colors"
          >
            <span className="text-base w-6 flex-shrink-0">{item.icon}</span>
            <div className="min-w-0">
              <p className="text-[#64748B] text-[10px] font-mono tracking-widest mb-0.5">{item.label}</p>
              <p className="text-[#E2E8F0] text-sm font-mono">{item.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Highlights */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <p className="text-[#64748B] text-xs font-mono tracking-widest mb-3">ESPECIALIDADES</p>
        <div className="grid grid-cols-2 gap-2">
          {HIGHLIGHTS.map((h, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 + 0.5 }}
              className="flex items-center gap-2 p-2 rounded-lg"
              style={{ background: "rgba(123,97,255,0.05)", border: "1px solid rgba(123,97,255,0.15)" }}
            >
              <span className="text-sm">{h.icon}</span>
              <span className="text-[#94A3B8] text-xs font-mono">{h.text}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
