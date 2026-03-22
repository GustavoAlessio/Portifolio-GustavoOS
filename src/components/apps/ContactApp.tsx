"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CONTACTS = [
  {
    label: "WhatsApp",
    value: "(15) 9 8156-2279",
    icon: "📱",
    color: "#25D366",
    action: "open",
    href: "https://wa.me/5515981562279",
  },
  {
    label: "Email",
    value: "gustavo.alessio.g@gmail.com",
    icon: "📧",
    color: "#00F5FF",
    action: "copy",
    href: "mailto:gustavo.alessio.g@gmail.com",
  },
  {
    label: "GitHub",
    value: "github.com/gustavoalessio",
    icon: "🐙",
    color: "#94A3B8",
    action: "open",
    href: "https://github.com/gustavoalessio",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/gustavo-gabriel-2750a7185",
    icon: "💼",
    color: "#60A5FA",
    action: "open",
    href: "https://www.linkedin.com/in/gustavo-gabriel-2750a7185/",
  },
  {
    label: "Localização",
    value: "Sorocaba — SP, Brasil",
    icon: "📍",
    color: "#22C55E",
    action: "none",
    href: null,
  },
];

export default function ContactApp() {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      setCopied(label);
      setTimeout(() => setCopied(null), 2000);
    }
  };

  return (
    <div className="h-full bg-[#0F172A] flex flex-col items-center justify-center p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div
          className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00F5FF] to-[#7B61FF] flex items-center justify-center text-2xl mx-auto mb-3 border-2 border-[#00F5FF]/30"
          style={{ boxShadow: "0 0 30px rgba(0,245,255,0.3)" }}
        >
          📡
        </div>
        <h2 className="text-[#00F5FF] font-display font-bold text-lg text-glow-cyan">
          CONTACT TERMINAL
        </h2>
        <p className="text-[#64748B] text-xs font-mono mt-1">
          Estabeleça conexão com Gustavo
        </p>
      </motion.div>

      {/* Status */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-3 mb-6 px-4 py-2 rounded-full"
        style={{
          background: "rgba(34,197,94,0.08)",
          border: "1px solid rgba(34,197,94,0.2)",
        }}
      >
        <span className="w-2 h-2 bg-[#22C55E] rounded-full animate-pulse" />
        <span className="text-[#22C55E] text-xs font-mono">DISPONÍVEL PARA OPORTUNIDADES</span>
      </motion.div>

      {/* Contact items */}
      <div className="w-full space-y-3 max-w-sm">
        {CONTACTS.map((contact, i) => (
          <motion.div
            key={contact.label}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.07 + 0.2 }}
            className="flex items-center gap-3 p-3 rounded-xl border group cursor-pointer transition-all hover:scale-[1.02]"
            style={{
              background: `${contact.color}06`,
              borderColor: `${contact.color}20`,
            }}
            onClick={() => {
              if (contact.action === "copy") {
                handleCopy(contact.value, contact.label);
              } else if (contact.action === "open" && contact.href) {
                window.open(contact.href, "_blank");
              }
            }}
          >
            <span className="text-xl w-8 flex-shrink-0 text-center">{contact.icon}</span>
            <div className="flex-1 min-w-0">
              <p className="text-[#64748B] text-[10px] font-mono tracking-widest">{contact.label}</p>
              <p className="font-mono text-sm truncate" style={{ color: contact.color }}>
                {contact.value}
              </p>
            </div>
            <div className="flex-shrink-0">
              <AnimatePresence mode="wait">
                {contact.action === "copy" && (
                  <motion.span
                    key={copied === contact.label ? "copied" : "copy"}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="text-[10px] font-mono px-2 py-1 rounded"
                    style={{
                      background: copied === contact.label
                        ? "rgba(34,197,94,0.2)"
                        : "rgba(0,245,255,0.1)",
                      border: `1px solid ${copied === contact.label ? "rgba(34,197,94,0.3)" : "rgba(0,245,255,0.2)"}`,
                      color: copied === contact.label ? "#22C55E" : "#00F5FF",
                    }}
                  >
                    {copied === contact.label ? "✓ COPIADO" : "COPIAR"}
                  </motion.span>
                )}
                {contact.action === "open" && (
                  <span className="text-[10px] font-mono text-[#64748B] opacity-0 group-hover:opacity-100 transition-opacity">
                    ABRIR →
                  </span>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer message */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-8 text-center text-[#334155] text-xs font-mono max-w-xs"
      >
        Aberto a oportunidades de trabalho remoto, híbrido e presencial em Sorocaba/SP e região.
      </motion.p>
    </div>
  );
}
