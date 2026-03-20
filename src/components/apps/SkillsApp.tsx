"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const LANGUAGES = [
  { name: "Python", level: 88, color: "#3B82F6", icon: "🐍" },
  { name: "JavaScript", level: 82, color: "#F59E0B", icon: "🌐" },
  { name: "C#", level: 75, color: "#7B61FF", icon: "⚙️" },
  { name: "Java", level: 65, color: "#EF4444", icon: "☕" },
  { name: ".NET", level: 70, color: "#00F5FF", icon: "🔷" },
  { name: "TypeScript", level: 72, color: "#60A5FA", icon: "📘" },
];

const TOOLS = [
  { name: "Git / GitHub", level: 90, color: "#F97316" },
  { name: "Power BI", level: 78, color: "#F59E0B" },
  { name: "REST APIs", level: 85, color: "#22C55E" },
  { name: "Docker", level: 60, color: "#60A5FA" },
  { name: "SQL", level: 75, color: "#A78BFA" },
  { name: "Linux", level: 80, color: "#22C55E" },
];

const AREAS = [
  { name: "Cybersecurity", icon: "🔐", description: "Pentest, análise de vulnerabilidades", color: "#EF4444" },
  { name: "Web Dev", icon: "🌐", description: "Frontend, Backend, APIs", color: "#00F5FF" },
  { name: "AI & Automation", icon: "🤖", description: "Scripts, bots, integrações", color: "#7B61FF" },
  { name: "Data Analytics", icon: "📊", description: "Dashboards, relatórios, BI", color: "#F59E0B" },
];

function SkillBar({ name, level, color, icon, index }: {
  name: string; level: number; color: string; icon?: string; index: number;
}) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), index * 80 + 200);
    return () => clearTimeout(t);
  }, [index]);

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="mb-3"
    >
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          {icon && <span className="text-sm">{icon}</span>}
          <span className="text-sm font-mono text-[#E2E8F0]">{name}</span>
        </div>
        <span className="text-xs font-mono" style={{ color }}>{level}%</span>
      </div>
      <div className="w-full h-1.5 bg-[#1E293B] rounded-full overflow-hidden border border-[#334155]">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color, boxShadow: `0 0 6px ${color}` }}
          initial={{ width: 0 }}
          animate={{ width: animated ? `${level}%` : 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}

function RadarChart({ skills }: { skills: typeof LANGUAGES }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const r = Math.min(cx, cy) - 20;
    const n = skills.length;
    const angles = skills.map((_, i) => (i * 2 * Math.PI) / n - Math.PI / 2);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Grid circles
    for (let ring = 1; ring <= 4; ring++) {
      ctx.beginPath();
      angles.forEach((angle, i) => {
        const x = cx + (r * ring) / 4 * Math.cos(angle);
        const y = cy + (r * ring) / 4 * Math.sin(angle);
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.strokeStyle = "rgba(0,245,255,0.1)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Spokes
    angles.forEach((angle) => {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + r * Math.cos(angle), cy + r * Math.sin(angle));
      ctx.strokeStyle = "rgba(0,245,255,0.08)";
      ctx.stroke();
    });

    // Data polygon
    const points = skills.map((s, i) => ({
      x: cx + (r * s.level) / 100 * Math.cos(angles[i]),
      y: cy + (r * s.level) / 100 * Math.sin(angles[i]),
    }));

    ctx.beginPath();
    points.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
    ctx.closePath();
    ctx.fillStyle = "rgba(0,245,255,0.1)";
    ctx.fill();
    ctx.strokeStyle = "#00F5FF";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Dots + labels
    points.forEach((p, i) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = skills[i].color;
      ctx.fill();

      ctx.fillStyle = "#94A3B8";
      ctx.font = "10px JetBrains Mono, monospace";
      ctx.textAlign = "center";
      const lx = cx + (r + 16) * Math.cos(angles[i]);
      const ly = cy + (r + 16) * Math.sin(angles[i]);
      ctx.fillText(skills[i].name, lx, ly + 4);
    });
  }, [skills]);

  return <canvas ref={canvasRef} width={240} height={200} />;
}

export default function SkillsApp() {
  const [tab, setTab] = useState<"languages" | "tools" | "areas">("languages");

  return (
    <div className="h-full bg-[#0F172A] flex flex-col">
      {/* Tabs */}
      <div className="flex gap-1 p-3 border-b border-[#1E293B]">
        {(["languages", "tools", "areas"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="px-3 py-1.5 rounded-lg text-xs font-mono transition-all"
            style={{
              background: tab === t ? "rgba(0,245,255,0.15)" : "transparent",
              color: tab === t ? "#00F5FF" : "#64748B",
              border: tab === t ? "1px solid rgba(0,245,255,0.3)" : "1px solid transparent",
            }}
          >
            {t.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {tab === "languages" && (
          <div className="flex gap-4">
            <div className="flex-1">
              <p className="text-[#64748B] text-xs font-mono tracking-widest mb-3">LINGUAGENS DE PROGRAMAÇÃO</p>
              {LANGUAGES.map((s, i) => (
                <SkillBar key={s.name} {...s} index={i} />
              ))}
            </div>
            <div className="flex-shrink-0 flex items-center justify-center">
              <RadarChart skills={LANGUAGES} />
            </div>
          </div>
        )}

        {tab === "tools" && (
          <div>
            <p className="text-[#64748B] text-xs font-mono tracking-widest mb-3">FERRAMENTAS & TECNOLOGIAS</p>
            {TOOLS.map((s, i) => (
              <SkillBar key={s.name} {...s} index={i} />
            ))}
          </div>
        )}

        {tab === "areas" && (
          <div>
            <p className="text-[#64748B] text-xs font-mono tracking-widest mb-3">ÁREAS DE EXPERTISE</p>
            <div className="grid grid-cols-2 gap-3">
              {AREAS.map((area, i) => (
                <motion.div
                  key={area.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-4 rounded-xl border transition-all hover:scale-105"
                  style={{
                    background: `${area.color}08`,
                    borderColor: `${area.color}22`,
                    boxShadow: `0 0 15px ${area.color}08`,
                  }}
                >
                  <div className="text-2xl mb-2">{area.icon}</div>
                  <p className="font-mono font-bold text-sm mb-1" style={{ color: area.color }}>{area.name}</p>
                  <p className="text-[#64748B] text-xs font-mono">{area.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
