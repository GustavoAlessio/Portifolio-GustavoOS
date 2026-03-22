"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useOSStore } from "@/store/osStore";
import { AppWindow } from "@/types";
import AboutApp from "./apps/AboutApp";
import SkillsApp from "./apps/SkillsApp";
import ProjectsApp from "./apps/ProjectsApp";
import ExperienceApp from "./apps/ExperienceApp";
import CyberLabApp from "./apps/CyberLabApp";
import TerminalApp from "./apps/TerminalApp";
import AIAssistantApp from "./apps/AIAssistantApp";
import GitHubApp from "./apps/GitHubApp";
import ContactApp from "./apps/ContactApp";
import { APP_DEFINITIONS } from "@/types";
import AppIcon from "./AppIcon";

const APP_COMPONENTS: Record<string, React.ComponentType> = {
  about: AboutApp,
  skills: SkillsApp,
  projects: ProjectsApp,
  experience: ExperienceApp,
  cyberlab: CyberLabApp,
  terminal: TerminalApp,
  "ai-assistant": AIAssistantApp,
  github: GitHubApp,
  contact: ContactApp,
};

interface WindowProps {
  window: AppWindow;
}

export default function Window({ window: win }: WindowProps) {
  const { closeWindow, minimizeWindow, maximizeWindow, focusWindow, updateWindowPosition } = useOSStore();
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; startWinX: number; startWinY: number } | null>(null);
  const appDef = APP_DEFINITIONS.find((d) => d.id === win.app);
  const AppComponent = APP_COMPONENTS[win.app];

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if ((e.target as HTMLElement).closest(".no-drag")) return;
      focusWindow(win.id);
      setIsDragging(true);
      dragRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        startWinX: win.position.x,
        startWinY: win.position.y,
      };
    },
    [focusWindow, win.id, win.position]
  );

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!dragRef.current) return;
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      updateWindowPosition(win.id, {
        x: Math.max(0, dragRef.current.startWinX + dx),
        y: Math.max(0, dragRef.current.startWinY + dy),
      });
    };

    const handleMouseUp = () => setIsDragging(false);

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, updateWindowPosition, win.id]);

  const isMaximized = win.isMaximized;
  const style = isMaximized
    ? { top: 0, left: 0, width: "100vw", height: "calc(100vh - 48px)" }
    : {
        top: win.position.y,
        left: win.position.x,
        width: win.size.width,
        height: win.size.height,
      };

  const accentColor = appDef?.color || "#00F5FF";

  return (
    <AnimatePresence>
      {!win.isMinimized && (
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed window-glass rounded-xl overflow-hidden flex flex-col select-none"
          style={{
            ...style,
            zIndex: win.zIndex,
            boxShadow: `0 0 0 1px ${accentColor}22, 0 0 30px ${accentColor}11, 0 20px 60px rgba(0,0,0,0.5)`,
          }}
          onClick={() => focusWindow(win.id)}
        >
          {/* Title bar */}
          <div
            className="window-titlebar flex items-center gap-3 px-4 py-2.5 border-b shrink-0"
            style={{
              borderColor: `${accentColor}22`,
              background: `linear-gradient(to right, rgba(15,23,42,0.95), rgba(30,41,59,0.95))`,
              cursor: isMaximized ? "default" : "move",
            }}
            onMouseDown={handleMouseDown}
          >
            {/* Traffic lights */}
            <div className="flex gap-1.5 no-drag">
              <button
                onClick={(e) => { e.stopPropagation(); closeWindow(win.id); }}
                className="w-3 h-3 rounded-full bg-[#EF4444] hover:bg-red-400 transition-colors flex items-center justify-center group"
                title="Close"
              >
                <span className="opacity-0 group-hover:opacity-100 text-[8px] text-red-900">✕</span>
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); minimizeWindow(win.id); }}
                className="w-3 h-3 rounded-full bg-[#F59E0B] hover:bg-yellow-400 transition-colors flex items-center justify-center group"
                title="Minimize"
              >
                <span className="opacity-0 group-hover:opacity-100 text-[8px] text-yellow-900">−</span>
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); maximizeWindow(win.id); }}
                className="w-3 h-3 rounded-full bg-[#22C55E] hover:bg-green-400 transition-colors flex items-center justify-center group"
                title="Maximize"
              >
                <span className="opacity-0 group-hover:opacity-100 text-[8px] text-green-900">+</span>
              </button>
            </div>

            {/* Title */}
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <AppIcon appId={win.app} size={16} />
              <span
                className="text-xs font-mono truncate"
                style={{ color: accentColor }}
              >
                {win.title}
              </span>
            </div>

            {/* Window controls */}
            <div className="flex items-center gap-2 no-drag">
              <div
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: accentColor }}
              />
              <span className="text-[10px] font-mono text-[#64748B]">ACTIVE</span>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-auto no-drag">
            {AppComponent && <AppComponent />}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
