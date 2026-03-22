"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useOSStore } from "@/store/osStore";
import { AppName, APP_DEFINITIONS } from "@/types";
import Window from "./Window";
import AppIcon from "./AppIcon";

const DESKTOP_ICONS = [
  { app: "about" as AppName, col: 0, row: 0 },
  { app: "projects" as AppName, col: 0, row: 1 },
  { app: "skills" as AppName, col: 0, row: 2 },
  { app: "experience" as AppName, col: 0, row: 3 },
  { app: "cyberlab" as AppName, col: 0, row: 4 },
  { app: "terminal" as AppName, col: 0, row: 5 },
  { app: "ai-assistant" as AppName, col: 0, row: 6 },
  { app: "github" as AppName, col: 0, row: 7 },
  { app: "contact" as AppName, col: 0, row: 8 },
];

export default function Desktop() {
  const { openApp, windows } = useOSStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Particle background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: {
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; color: string;
    }[] = [];

    const colors = ["#00F5FF", "#7B61FF", "#22C55E"];
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.floor(p.opacity * 255).toString(16).padStart(2, "0");
        ctx.fill();

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const other = particles[j];
          const dist = Math.hypot(p.x - other.x, p.y - other.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(0,245,255,${0.05 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-[#0F172A] overflow-hidden" style={{ paddingBottom: "48px" }}>
      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }} />

      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,245,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,245,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
          zIndex: 1,
        }}
      />

      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 50%, rgba(123,97,255,0.05) 0%, transparent 70%)",
          zIndex: 1,
        }}
      />

      {/* Desktop icons */}
      <div className="absolute left-3 top-3 z-10 flex flex-col gap-1">
        {DESKTOP_ICONS.map((item, i) => {
          const def = APP_DEFINITIONS.find((d) => d.id === item.app)!;
          const isOpen = windows.some((w) => w.app === item.app);
          return (
            <motion.button
              key={item.app}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 + 0.2 }}
              onDoubleClick={() => openApp(item.app)}
              onClick={() => {}} // single click just selects
              className="desktop-icon flex items-center gap-2 p-2 rounded-lg transition-all group w-[160px]"
              style={{
                background: isOpen ? `${def.color}15` : "transparent",
              }}
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-110"
                style={{
                  background: `linear-gradient(135deg, ${def.color}15, ${def.color}30)`,
                  border: `1px solid ${def.color}50`,
                  boxShadow: isOpen
                    ? `0 0 12px ${def.color}44, inset 0 0 8px ${def.color}15`
                    : `inset 0 0 8px ${def.color}10`,
                }}
              >
                <AppIcon appId={item.app} size={18} className="drop-shadow-sm" />
              </div>
              <span
                className="icon-label text-xs font-mono truncate px-1.5 py-0.5 rounded transition-all border border-transparent"
                style={{ color: isOpen ? def.color : "#E2E8F0" }}
              >
                {def.title}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* ASCII Logo Watermark */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1.5 }}
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none"
        style={{ zIndex: 2 }}
      >
        <pre
          className="font-mono leading-tight text-center hidden lg:block"
          style={{
            fontSize: "clamp(6px, 1.1vw, 14px)",
            color: "rgba(0, 245, 255, 0.04)",
            textShadow: "0 0 40px rgba(0, 245, 255, 0.02)",
            filter: "blur(0.3px)",
          }}
        >
{`  ██████╗ ██╗   ██╗███████╗████████╗ █████╗ ██╗   ██╗ ██████╗  ██████╗ ███████╗
 ██╔════╝ ██║   ██║██╔════╝╚══██╔══╝██╔══██╗██║   ██║██╔═══██╗██╔═══██╗██╔════╝
 ██║  ███╗██║   ██║███████╗   ██║   ███████║██║   ██║██║   ██║██║   ██║███████╗
 ██║   ██║██║   ██║╚════██║   ██║   ██╔══██║╚██╗ ██╔╝██║   ██║██║   ██║╚════██║
 ╚██████╔╝╚██████╔╝███████║   ██║   ██║  ██║ ╚████╔╝ ╚██████╔╝╚██████╔╝███████║
  ╚═════╝  ╚═════╝ ╚══════╝   ╚═╝   ╚═╝  ╚═╝  ╚═══╝   ╚═════╝  ╚═════╝ ╚══════╝`}
        </pre>
        <p
          className="font-mono tracking-[0.5em] mt-3 hidden lg:block"
          style={{
            fontSize: "clamp(8px, 0.8vw, 12px)",
            color: "rgba(123, 97, 255, 0.06)",
          }}
        >
          PORTFOLIO OPERATING SYSTEM v2.4.1
        </p>
      </motion.div>

      {/* Welcome message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="absolute bottom-16 right-6 text-right pointer-events-none"
        style={{ zIndex: 2 }}
      >
        <p className="text-[#334155] text-xs font-mono">DOUBLE-CLICK TO OPEN APPS</p>
        <p className="text-[#7B61FF] text-sm font-display font-bold mt-1">GustavoOS</p>
      </motion.div>

      {/* Windows */}
      <div style={{ zIndex: 10 }}>
        {windows.map((win) => (
          <Window key={win.id} window={win} />
        ))}
      </div>
    </div>
  );
}
