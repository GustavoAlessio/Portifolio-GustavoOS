"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useOSStore } from "@/store/osStore";
import BootScreen from "@/components/BootScreen";
import LoginScreen from "@/components/LoginScreen";
import Desktop from "@/components/Desktop";
import Taskbar from "@/components/Taskbar";
import CustomCursor from "@/components/effects/CustomCursor";

export default function GustavoOS() {
  const { phase } = useOSStore();

  // Keyboard shortcut: press 'T' to open terminal
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (phase !== "desktop") return;
      // Could add keyboard shortcuts here
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [phase]);

  return (
    <>
      {/* CRT effects */}
      <div className="crt-overlay" />
      <div className="scan-line" />
      <div className="noise-overlay" />

      {/* Custom cursor */}
      <CustomCursor />

      {/* OS phases */}
      <AnimatePresence mode="wait">
        {phase === "boot" && <BootScreen key="boot" />}
        {phase === "login" && (
          <motion.div key="login" className="fixed inset-0 z-40">
            <LoginScreen />
          </motion.div>
        )}
        {phase === "desktop" && (
          <motion.div
            key="desktop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0"
          >
            <Desktop />
            <Taskbar />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
