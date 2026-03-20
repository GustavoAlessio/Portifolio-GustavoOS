"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SCAN_RESULTS = [
  { target: "api.target.local", port: 443, status: "SECURE", risk: "LOW", color: "#22C55E" },
  { target: "admin.target.local", port: 8080, status: "WARNING", risk: "MED", color: "#F59E0B" },
  { target: "db.target.local", port: 3306, status: "EXPOSED", risk: "HIGH", color: "#EF4444" },
  { target: "auth.target.local", port: 22, status: "SECURE", risk: "LOW", color: "#22C55E" },
  { target: "cdn.target.local", port: 80, status: "REDIRECT", risk: "LOW", color: "#00F5FF" },
];

const INTERESTS = [
  { name: "Pentest Web", icon: "🕸️", desc: "OWASP Top 10, SQLi, XSS, CSRF", color: "#EF4444" },
  { name: "API Security", icon: "🔌", desc: "Auth bypass, rate limiting, injection", color: "#F59E0B" },
  { name: "Python Security", icon: "🐍", desc: "Scripts, exploits, automação", color: "#3B82F6" },
  { name: "Recon & OSINT", icon: "🔍", desc: "Footprinting, info gathering", color: "#7B61FF" },
  { name: "Network Analysis", icon: "📡", desc: "Wireshark, packet sniffing", color: "#22C55E" },
  { name: "CTF Challenges", icon: "🚩", desc: "HackTheBox, TryHackMe", color: "#00F5FF" },
];

function MatrixCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const cols = Math.floor(canvas.width / 14);
    const drops: number[] = Array(cols).fill(0).map(() => Math.random() * -50);
    const chars = "01アイウエオカキクケコGUSTAVO#$%@CYBER";

    let animId: number;
    const draw = () => {
      ctx.fillStyle = "rgba(15,23,42,0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = "12px JetBrains Mono, monospace";

      drops.forEach((y, i) => {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const x = i * 14;

        // Head character brighter
        ctx.fillStyle = "#00F5FF";
        ctx.fillText(char, x, y * 14);

        // Trail
        const trailColor = i % 3 === 0 ? "#22C55E" : "#00F5FF";
        ctx.fillStyle = trailColor.replace(")", ",0.3)").replace("rgb", "rgba");
        ctx.fillStyle = "rgba(0,245,255,0.2)";
        ctx.fillText(chars[Math.floor(Math.random() * chars.length)], x, (y - 1) * 14);

        if (y * 14 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 0.5;
      });

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full rounded-lg" />;
}

function ScanSimulator() {
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState<typeof SCAN_RESULTS>([]);
  const [log, setLog] = useState<string[]>([]);

  const startScan = () => {
    if (scanning) return;
    setScanning(true);
    setProgress(0);
    setResults([]);
    setLog(["[*] Iniciando scan de vulnerabilidades...", "[*] Detectando hosts ativos..."]);

    const logs = [
      "[*] Mapeando portas abertas...",
      "[+] Host: api.target.local — porta 443 ativa",
      "[+] Host: admin.target.local — porta 8080 ativa",
      "[!] Host: db.target.local — porta 3306 EXPOSTA",
      "[+] Host: auth.target.local — porta 22 ativa",
      "[*] Analisando headers de segurança...",
      "[*] Verificando autenticação...",
      "[+] Scan concluído — 1 vulnerabilidade crítica",
    ];

    logs.forEach((l, i) => {
      setTimeout(() => {
        setLog((prev) => [...prev, l]);
        setProgress(Math.round(((i + 1) / logs.length) * 100));
        if (i === logs.length - 1) {
          setResults(SCAN_RESULTS);
          setScanning(false);
        }
      }, i * 600 + 300);
    });
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Control */}
      <div className="flex items-center gap-3">
        <div className="flex-1 bg-[#0F172A] border border-[#334155] rounded-lg px-3 py-2 font-mono text-xs text-[#64748B]">
          target: 192.168.1.0/24
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={startScan}
          disabled={scanning}
          className="px-4 py-2 rounded-lg font-mono text-xs font-bold"
          style={{
            background: scanning ? "rgba(239,68,68,0.2)" : "rgba(239,68,68,0.15)",
            border: "1px solid rgba(239,68,68,0.4)",
            color: scanning ? "#F87171" : "#EF4444",
          }}
        >
          {scanning ? "SCANNING..." : "▶ RUN SCAN"}
        </motion.button>
      </div>

      {/* Progress */}
      {(scanning || progress > 0) && (
        <div>
          <div className="flex justify-between text-[10px] font-mono text-[#64748B] mb-1">
            <span>SCAN PROGRESS</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full h-1 bg-[#1E293B] rounded overflow-hidden">
            <motion.div
              className="h-full"
              style={{
                background: "linear-gradient(to right, #EF4444, #F59E0B)",
                width: `${progress}%`,
                boxShadow: "0 0 8px #EF4444",
              }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      )}

      {/* Log */}
      {log.length > 0 && (
        <div className="bg-[#0F172A] border border-[#1E293B] rounded-lg p-3 max-h-28 overflow-y-auto">
          {log.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[11px] font-mono"
              style={{
                color: line.startsWith("[!]") ? "#EF4444" : line.startsWith("[+]") ? "#22C55E" : "#64748B",
              }}
            >
              {line}
            </motion.p>
          ))}
        </div>
      )}

      {/* Results */}
      {results.length > 0 && (
        <div className="space-y-1">
          {results.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-between p-2 rounded-lg border"
              style={{ borderColor: `${r.color}22`, background: `${r.color}06` }}
            >
              <span className="text-xs font-mono text-[#94A3B8]">{r.target}</span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-[#64748B]">:{r.port}</span>
                <span
                  className="text-[10px] font-mono px-1.5 py-0.5 rounded"
                  style={{ background: `${r.color}20`, color: r.color }}
                >
                  {r.risk}
                </span>
                <span className="text-[10px] font-mono" style={{ color: r.color }}>{r.status}</span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function CyberLabApp() {
  const [tab, setTab] = useState<"matrix" | "scanner" | "interests">("matrix");

  return (
    <div className="h-full bg-[#0F172A] flex flex-col">
      {/* Header */}
      <div className="p-3 border-b border-[#1E293B] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-[#EF4444] rounded-full animate-pulse" />
          <span className="text-[#EF4444] text-xs font-mono font-bold">CYBERLAB.sec</span>
          <span className="text-[#334155] text-xs font-mono">— RESTRICTED ACCESS</span>
        </div>
        <div className="flex gap-1">
          {(["matrix", "scanner", "interests"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="px-2.5 py-1 rounded text-[10px] font-mono transition-all uppercase"
              style={{
                background: tab === t ? "rgba(239,68,68,0.15)" : "transparent",
                color: tab === t ? "#EF4444" : "#64748B",
                border: tab === t ? "1px solid rgba(239,68,68,0.3)" : "1px solid transparent",
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        {tab === "matrix" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full min-h-[300px]">
            <MatrixCanvas />
          </motion.div>
        )}

        {tab === "scanner" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p className="text-[#64748B] text-xs font-mono tracking-widest mb-3">
              ⚠️ SIMULAÇÃO FICTÍCIA — APENAS PARA FINS EDUCACIONAIS
            </p>
            <ScanSimulator />
          </motion.div>
        )}

        {tab === "interests" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p className="text-[#64748B] text-xs font-mono tracking-widest mb-3">ÁREAS DE INTERESSE EM SEGURANÇA</p>
            <div className="grid grid-cols-2 gap-3">
              {INTERESTS.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.07 }}
                  className="p-3 rounded-xl border transition-all hover:scale-105"
                  style={{
                    background: `${item.color}08`,
                    borderColor: `${item.color}25`,
                  }}
                >
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <p className="font-mono font-bold text-sm mb-1" style={{ color: item.color }}>
                    {item.name}
                  </p>
                  <p className="text-[#64748B] text-[11px] font-mono">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
