"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState({ x: 0, y: 0 });
  const [clicking, setClicking] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    const down = () => setClicking(true);
    const up = () => setClicking(false);

    const checkHover = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      setHovering(
        !!(el.closest("button") || el.closest("a") || el.closest("[role=button]"))
      );
    };

    document.addEventListener("mousemove", move);
    document.addEventListener("mousemove", checkHover);
    document.addEventListener("mousedown", down);
    document.addEventListener("mouseup", up);

    return () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mousemove", checkHover);
      document.removeEventListener("mousedown", down);
      document.removeEventListener("mouseup", up);
    };
  }, []);

  // Smooth trailing effect
  useEffect(() => {
    const interval = setInterval(() => {
      setTrail((prev) => ({
        x: prev.x + (pos.x - prev.x) * 0.2,
        y: prev.y + (pos.y - prev.y) * 0.2,
      }));
    }, 16);
    return () => clearInterval(interval);
  }, [pos]);

  return (
    <>
      {/* Main cursor */}
      <motion.div
        className="custom-cursor pointer-events-none fixed"
        animate={{ x: pos.x - 6, y: pos.y - 6 }}
        transition={{ type: "spring", stiffness: 1000, damping: 50 }}
        style={{ zIndex: 99999 }}
      >
        <div
          className="w-3 h-3 rounded-full transition-all duration-100"
          style={{
            background: hovering ? "#7B61FF" : "#00F5FF",
            boxShadow: hovering
              ? "0 0 10px #7B61FF, 0 0 20px #7B61FF"
              : "0 0 10px #00F5FF, 0 0 20px #00F5FF",
            transform: clicking ? "scale(0.7)" : hovering ? "scale(1.5)" : "scale(1)",
          }}
        />
      </motion.div>

      {/* Trail */}
      <div
        className="custom-cursor pointer-events-none fixed"
        style={{
          left: trail.x - 16,
          top: trail.y - 16,
          zIndex: 99998,
        }}
      >
        <div
          className="w-8 h-8 rounded-full border transition-all duration-100"
          style={{
            borderColor: hovering ? "rgba(123,97,255,0.5)" : "rgba(0,245,255,0.3)",
            transform: clicking ? "scale(0.8)" : hovering ? "scale(1.3)" : "scale(1)",
          }}
        />
      </div>
    </>
  );
}
