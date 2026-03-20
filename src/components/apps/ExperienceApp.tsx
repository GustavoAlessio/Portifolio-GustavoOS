"use client";

import { motion } from "framer-motion";

const EXPERIENCES = [
  {
    company: "Watts Control System",
    role: "Assistente de TI",
    period: "2023 — Presente",
    location: "Sorocaba, SP",
    type: "CLT",
    color: "#00F5FF",
    icon: "🏢",
    activities: [
      { icon: "🛠️", text: "Suporte técnico a usuários e infraestrutura" },
      { icon: "🌐", text: "Desenvolvimento web com HTML, CSS, JavaScript" },
      { icon: "🤖", text: "Automação de processos com IA e scripts Python" },
      { icon: "🔌", text: "Integração de APIs REST com sistemas internos" },
      { icon: "📦", text: "Versionamento e gestão de código com Git/GitHub" },
      { icon: "📊", text: "Dashboards e relatórios com Power BI" },
      { icon: "🗄️", text: "Administração de bancos de dados SQL" },
      { icon: "🔐", text: "Análise básica de segurança e boas práticas" },
    ],
  },
];

const EDUCATION = [
  {
    institution: "Faculdade de Tecnologia",
    course: "Análise e Desenvolvimento de Sistemas",
    period: "2022 — 2024",
    icon: "🎓",
    color: "#7B61FF",
  },
];

const CERTS = [
  { name: "Python Fundamentals", issuer: "DIO", year: "2023", color: "#3B82F6" },
  { name: "Cybersecurity Essentials", issuer: "Cisco NetAcad", year: "2023", color: "#EF4444" },
  { name: "Git & GitHub", issuer: "DIO", year: "2023", color: "#F97316" },
  { name: "Power BI", issuer: "Microsoft Learn", year: "2024", color: "#F59E0B" },
  { name: "REST APIs", issuer: "Alura", year: "2024", color: "#22C55E" },
];

export default function ExperienceApp() {
  return (
    <div className="h-full bg-[#0F172A] overflow-y-auto p-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-5"
      >
        <p className="text-[#64748B] text-xs font-mono tracking-widest mb-1">EXPERIENCE.log</p>
        <h2 className="text-[#00F5FF] font-display font-bold text-lg">Experiência Profissional</h2>
      </motion.div>

      {/* Timeline */}
      <div className="relative mb-6">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-[#00F5FF] via-[#7B61FF] to-transparent" />

        {EXPERIENCES.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="relative pl-10 mb-6"
          >
            {/* Timeline dot */}
            <div
              className="absolute left-2 top-1 w-5 h-5 rounded-full flex items-center justify-center text-xs border-2 border-[#0F172A]"
              style={{ background: exp.color, boxShadow: `0 0 10px ${exp.color}` }}
            >
              {exp.icon}
            </div>

            {/* Card */}
            <div
              className="rounded-xl p-4 border"
              style={{
                background: `${exp.color}06`,
                borderColor: `${exp.color}22`,
              }}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-display font-bold text-base" style={{ color: exp.color }}>
                    {exp.role}
                  </h3>
                  <p className="text-[#E2E8F0] text-sm font-mono">{exp.company}</p>
                </div>
                <div className="text-right">
                  <span
                    className="text-[10px] font-mono px-2 py-0.5 rounded-full"
                    style={{
                      background: `${exp.color}15`,
                      color: exp.color,
                      border: `1px solid ${exp.color}30`,
                    }}
                  >
                    {exp.type}
                  </span>
                  <p className="text-[#64748B] text-xs font-mono mt-1">{exp.period}</p>
                  <p className="text-[#64748B] text-xs font-mono">{exp.location}</p>
                </div>
              </div>

              {/* Activities */}
              <div className="grid grid-cols-1 gap-1.5">
                {exp.activities.map((act, j) => (
                  <motion.div
                    key={j}
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: j * 0.04 + 0.3 }}
                    className="flex items-center gap-2"
                  >
                    <span className="text-sm w-5 flex-shrink-0">{act.icon}</span>
                    <span className="text-[#94A3B8] text-xs font-mono">{act.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Education */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-5"
      >
        <p className="text-[#64748B] text-xs font-mono tracking-widest mb-3">FORMAÇÃO ACADÊMICA</p>
        {EDUCATION.map((edu, i) => (
          <div
            key={i}
            className="flex items-center gap-3 p-3 rounded-xl border"
            style={{ background: `${edu.color}06`, borderColor: `${edu.color}22` }}
          >
            <span className="text-2xl">{edu.icon}</span>
            <div>
              <p className="font-mono font-bold text-sm" style={{ color: edu.color }}>
                {edu.course}
              </p>
              <p className="text-[#94A3B8] text-xs font-mono">{edu.institution}</p>
              <p className="text-[#64748B] text-xs font-mono">{edu.period}</p>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Certifications */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <p className="text-[#64748B] text-xs font-mono tracking-widest mb-3">CERTIFICAÇÕES</p>
        <div className="flex flex-wrap gap-2">
          {CERTS.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 + 0.6 }}
              className="flex items-center gap-2 px-3 py-2 rounded-lg border"
              style={{
                background: `${cert.color}10`,
                borderColor: `${cert.color}30`,
              }}
            >
              <span className="text-[10px] font-mono font-bold" style={{ color: cert.color }}>
                {cert.name}
              </span>
              <span className="text-[#64748B] text-[10px] font-mono">• {cert.issuer} {cert.year}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
