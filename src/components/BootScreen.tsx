"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useOSStore } from "@/store/osStore";

const BOOT_MESSAGES = [
  { text: "GustavoOS v2.4.1 — Initializing kernel...", delay: 200 },
  { text: "Loading core modules...", delay: 600 },
  { text: "Mounting filesystem...", delay: 900 },
  { text: "Initializing developer profile...", delay: 1300 },
  { text: "Loading portfolio kernel [OK]", delay: 1700 },
  { text: "Checking security protocols...", delay: 2000 },
  { text: "Starting cybersecurity subsystem [OK]", delay: 2300 },
  { text: "Connecting to neural network...", delay: 2600 },
  { text: "AI assistant module loaded [OK]", delay: 2900 },
  { text: "Loading project registry...", delay: 3100 },
  { text: "Compiling skill matrix...", delay: 3300 },
  { text: "All systems operational.", delay: 3600 },
  { text: "Welcome, recruiter. Launching desktop environment...", delay: 4000 },
];

export default function BootScreen() {
  const { setPhase } = useOSStore();
  const [visibleMessages, setVisibleMessages] = useState<number[]>([]);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    BOOT_MESSAGES.forEach((msg, i) => {
      setTimeout(() => {
        setVisibleMessages((prev) => [...prev, i]);
        setProgress(Math.round(((i + 1) / BOOT_MESSAGES.length) * 100));
      }, msg.delay);
    });

    setTimeout(() => setDone(true), 4600);
    setTimeout(() => setPhase("login"), 5200);
  }, [setPhase]);

  return (
    <AnimatePresence>
      {!done ? (
        <motion.div
          className="fixed inset-0 flex flex-col items-center justify-center bg-[#0F172A] z-50"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6 }}
        >
          {/* ASCII Logo */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12 text-center"
          >
            <pre className="text-[#00F5FF] text-xs sm:text-sm font-mono leading-tight text-glow-cyan">
{`  ██████╗ ██╗   ██╗███████╗████████╗ █████╗ ██╗   ██╗ ██████╗  ██████╗ ███████╗
 ██╔════╝ ██║   ██║██╔════╝╚══██╔══╝██╔══██╗██║   ██║██╔═══██╗██╔═══██╗██╔════╝
 ██║  ███╗██║   ██║███████╗   ██║   ███████║██║   ██║██║   ██║██║   ██║███████╗
 ██║   ██║██║   ██║╚════██║   ██║   ██╔══██║╚██╗ ██╔╝██║   ██║██║   ██║╚════██║
 ╚██████╔╝╚██████╔╝███████║   ██║   ██║  ██║ ╚████╔╝ ╚██████╔╝╚██████╔╝███████║
  ╚═════╝  ╚═════╝ ╚══════╝   ╚═╝   ╚═╝  ╚═╝  ╚═══╝   ╚═════╝  ╚═════╝ ╚══════╝`}
            </pre>
            <p className="text-[#7B61FF] text-sm mt-2 font-mono tracking-[0.5em]">
              PORTFOLIO OPERATING SYSTEM v2.4.1
            </p>
          </motion.div>

          {/* Boot messages */}
          <div className="w-full max-w-xl px-8">
            <div className="space-y-1 mb-6 h-52 overflow-hidden font-mono text-sm">
              {BOOT_MESSAGES.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={
                    visibleMessages.includes(i)
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0, x: -10 }
                  }
                  transition={{ duration: 0.2 }}
                  className={`flex items-center gap-2 boot-text ${
                    i === BOOT_MESSAGES.length - 1
                      ? "text-[#22C55E]"
                      : i === BOOT_MESSAGES.length - 2
                      ? "text-[#00F5FF]"
                      : "text-[#64748B]"
                  }`}
                >
                  <span className="text-[#334155]">
                    [{String(i + 1).padStart(2, "0")}]
                  </span>
                  <span>{msg.text}</span>
                  {visibleMessages.includes(i) &&
                    msg.text.includes("[OK]") && (
                      <span className="text-[#22C55E]">✓</span>
                    )}
                </motion.div>
              ))}
            </div>

            {/* Progress bar */}
            <div className="mt-4">
              <div className="flex justify-between text-xs text-[#64748B] mb-2 font-mono">
                <span>LOADING SYSTEM</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full h-1 bg-[#1E293B] rounded overflow-hidden border border-[#334155]">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#7B61FF] via-[#00F5FF] to-[#22C55E]"
                  style={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <div
                className="h-1 mt-0.5 opacity-50 blur-sm bg-gradient-to-r from-[#7B61FF] via-[#00F5FF] to-[#22C55E] rounded"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Bottom info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 1 }}
            className="absolute bottom-8 text-center"
          >
            <p className="text-[#334155] text-xs font-mono">
              GUSTAVO OS © 2024 — ALL SYSTEMS NOMINAL
            </p>
            <p className="text-[#334155] text-xs font-mono mt-1">
              BIOS v1.0.0 | CPU: DEVELOPER-CORE™ | RAM: UNLIMITED COFFEE
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
