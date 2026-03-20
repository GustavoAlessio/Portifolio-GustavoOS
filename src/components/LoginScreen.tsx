"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useOSStore } from "@/store/osStore";

export default function LoginScreen() {
  const { setPhase } = useOSStore();
  const [time, setTime] = useState(new Date());
  const [hovered, setHovered] = useState(false);
  const [entering, setEntering] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleEnter = () => {
    setEntering(true);
    
    // Dispara a notificação assincronamente (fire-and-forget)
    fetch("/api/notify-login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ usuario: "recruiter" }),
    }).catch(console.error);

    setTimeout(() => setPhase("desktop"), 1000);
  };

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center bg-[#0F172A] z-40"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,245,255,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,245,255,0.3) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Animated orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-[#7B61FF] opacity-5 blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#00F5FF] opacity-5 blur-3xl" style={{ animationDelay: '2s' }} />

      {/* Time display */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-12 text-center"
      >
        <div className="text-6xl font-display text-white font-bold tracking-widest">
          {time.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
        </div>
        <div className="text-[#64748B] text-sm font-mono mt-2 tracking-widest">
          {time.toLocaleDateString("pt-BR", {
            weekday: "long",
            day: "2-digit",
            month: "long",
            year: "numeric",
          }).toUpperCase()}
        </div>
      </motion.div>

      {/* User card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
        className="relative"
      >
        {/* Card glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-[#7B61FF] via-[#00F5FF] to-[#22C55E] rounded-2xl opacity-20 blur-sm" />

        <div className="relative bg-[#1E293B]/90 backdrop-blur-xl border border-[#334155] rounded-2xl p-8 w-80 text-center">
          {/* Avatar */}
          <motion.div
            animate={{ boxShadow: hovered ? "0 0 30px rgba(0,245,255,0.5)" : "0 0 15px rgba(0,245,255,0.2)" }}
            className="w-20 h-20 rounded-full bg-gradient-to-br from-[#7B61FF] to-[#00F5FF] mx-auto mb-4 flex items-center justify-center text-3xl border-2 border-[#00F5FF]/30"
          >
            👤
          </motion.div>

          {/* User info */}
          <div className="mb-2">
            <p className="text-[#64748B] text-xs font-mono tracking-widest mb-1">USER</p>
            <p className="text-white text-xl font-display font-bold">recruiter</p>
          </div>
          <div className="mb-6">
            <p className="text-[#64748B] text-xs font-mono tracking-widest mb-1">SYSTEM</p>
            <p className="text-[#00F5FF] text-sm font-mono text-glow-cyan">GustavoOS</p>
          </div>

          {/* Status indicator */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
            <span className="text-[#22C55E] text-xs font-mono">SYSTEM READY</span>
          </div>

          {/* Enter button */}
          <motion.button
            onClick={handleEnter}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={entering}
            className="relative w-full py-3 rounded-lg font-display font-bold text-sm tracking-[0.2em] overflow-hidden transition-all"
            style={{
              background: entering
                ? "linear-gradient(135deg, #22C55E, #00F5FF)"
                : "linear-gradient(135deg, #7B61FF, #00F5FF)",
              boxShadow: hovered ? "0 0 20px rgba(0,245,255,0.4)" : "none",
            }}
          >
            <AnimatePresence mode="wait">
              {entering ? (
                <motion.span
                  key="entering"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center justify-center gap-2"
                >
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  LOADING...
                </motion.span>
              ) : (
                <motion.span
                  key="enter"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  ▶ ENTER SYSTEM
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.div>

      {/* Bottom hint */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1 }}
        className="mt-8 text-[#334155] text-xs font-mono"
      >
        PRESS ENTER OR CLICK TO CONTINUE
      </motion.p>
    </motion.div>
  );
}
