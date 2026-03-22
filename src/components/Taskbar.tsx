"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useOSStore } from "@/store/osStore";
import { AppName, APP_DEFINITIONS } from "@/types";
import AppIcon from "./AppIcon";

export default function Taskbar() {
  const { windows, openApp, focusWindow, phase } = useOSStore();
  const [time, setTime] = useState(new Date());
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  if (phase !== "desktop") return null;

  const openWindows = windows.filter((w) => !w.isMinimized);

  return (
    <>
      {/* Start menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-14 left-2 z-[9000] window-glass rounded-xl p-4 w-72 border border-[#334155]"
          >
            <div className="mb-3 pb-3 border-b border-[#334155]">
              <p className="text-xs text-[#64748B] font-mono">SYSTEM MENU</p>
              <p className="text-[#00F5FF] font-display font-bold text-sm mt-1">GustavoOS</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {APP_DEFINITIONS.map((app) => (
                <button
                  key={app.id}
                  onClick={() => {
                    openApp(app.id);
                    setMenuOpen(false);
                  }}
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-[#334155]/50 transition-colors text-left"
                >
                  <AppIcon appId={app.id} size={18} />
                  <span className="text-xs font-mono text-[#E2E8F0] truncate">{app.title}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Taskbar */}
      <motion.div
        initial={{ y: 60 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
        className="fixed bottom-0 left-0 right-0 h-12 z-[8000] flex items-center gap-2 px-2"
        style={{
          background: "rgba(15, 23, 42, 0.95)",
          backdropFilter: "blur(20px)",
          borderTop: "1px solid rgba(0, 245, 255, 0.1)",
          boxShadow: "0 -4px 20px rgba(0, 0, 0, 0.3)",
        }}
      >
        {/* Start button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center gap-2 px-3 h-8 rounded-lg font-display text-xs font-bold tracking-wider transition-all"
          style={{
            background: menuOpen
              ? "linear-gradient(135deg, #7B61FF, #00F5FF)"
              : "rgba(123, 97, 255, 0.2)",
            border: "1px solid rgba(123, 97, 255, 0.4)",
            color: "#00F5FF",
          }}
        >
          <span>⊞</span>
          <span className="hidden sm:block">MENU</span>
        </motion.button>

        {/* Separator */}
        <div className="w-px h-6 bg-[#334155]" />

        {/* Open apps */}
        <div className="flex-1 flex items-center gap-1 overflow-x-auto taskbar-apps">
          {windows.map((win) => {
            const def = APP_DEFINITIONS.find((d) => d.id === win.app);
            return (
              <motion.button
                key={win.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => focusWindow(win.id)}
                className="flex items-center gap-1.5 px-2 h-8 rounded-md text-xs font-mono transition-all whitespace-nowrap"
                style={{
                  background: win.isMinimized
                    ? "rgba(51, 65, 85, 0.3)"
                    : `${def?.color || "#00F5FF"}22`,
                  border: `1px solid ${win.isMinimized ? "#334155" : (def?.color || "#00F5FF") + "44"}`,
                  color: def?.color || "#00F5FF",
                  opacity: win.isMinimized ? 0.6 : 1,
                }}
              >
                <AppIcon appId={win.app} size={14} />
                <span className="max-w-[100px] truncate">{win.title}</span>
                {!win.isMinimized && (
                  <span
                    className="w-1.5 h-1.5 rounded-full animate-pulse ml-1"
                    style={{ backgroundColor: def?.color || "#00F5FF" }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* System tray */}
        <div className="flex items-center gap-3 ml-auto">
          {/* System indicators */}
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-[#64748B]">
            <span className="text-[#22C55E]">●</span>
            <span>ONLINE</span>
          </div>

          <div className="w-px h-6 bg-[#334155]" />

          {/* Clock */}
          <div className="text-right">
            <div className="text-xs font-mono text-[#00F5FF] text-glow-cyan">
              {time.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
            </div>
            <div className="text-[10px] font-mono text-[#64748B]">
              {time.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })}
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}
