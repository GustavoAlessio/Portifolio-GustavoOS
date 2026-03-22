"use client";

import { useEffect, useRef, useState, KeyboardEvent } from "react";
import { motion } from "framer-motion";

interface TerminalLine {
  type: "input" | "output" | "error" | "success" | "info";
  text: string;
}

const COMMANDS: Record<string, () => string[]> = {
  help: () => [
    "╔════════════════════════════════════════╗",
    "║        GustavoOS Terminal v1.0         ║",
    "╚════════════════════════════════════════╝",
    "",
    "  Comandos disponíveis:",
    "  ──────────────────────────────────────",
    "  about       → Informações pessoais",
    "  skills      → Habilidades técnicas",
    "  projects    → Projetos desenvolvidos",
    "  experience  → Experiência profissional",
    "  contact     → Dados de contato",
    "  github      → Perfil no GitHub",
    "  whoami      → Quem sou eu?",
    "  ls          → Listar aplicativos",
    "  clear       → Limpar terminal",
    "  ai          → Abrir AI Assistant",
    "  easter      → 🥚 Encontre o easter egg",
    "  date        → Data e hora atual",
    "  neofetch    → Info do sistema",
    "",
  ],
  about: () => [
    "┌─────────────────────────────────────┐",
    "│  ABOUT — Gustavo Aléssio Gabriel    │",
    "└─────────────────────────────────────┘",
    "",
    "  Nome:      Gustavo Aléssio Gabriel",
    "  Título:    Assistente de TI | Dev | Cyber",
    "  Local:     Sorocaba — SP, Brasil",
    "  Formação:  ADS — Análise e Dev. de Sistemas",
    "  Status:    🟢 Disponível para oportunidades",
    "",
    "  Profissional apaixonado por tecnologia,",
    "  desenvolvimento web e cibersegurança.",
    "",
  ],
  skills: () => [
    "┌─────────────────────────────────────┐",
    "│  SKILLS — Habilidades Técnicas      │",
    "└─────────────────────────────────────┘",
    "",
    "  Linguagens:",
    "  ▓▓▓▓▓▓▓▓▒░  Python       88%",
    "  ▓▓▓▓▓▓▓▒░░  JavaScript   82%",
    "  ▓▓▓▓▓▓▒░░░  C#           75%",
    "  ▓▓▓▓▓▓▓░░░  TypeScript   72%",
    "  ▓▓▓▓▓▒░░░░  Java         65%",
    "",
    "  Ferramentas:",
    "  Git / GitHub  |  Power BI  |  Docker",
    "  REST APIs     |  SQL       |  Linux",
    "",
    "  Áreas:",
    "  🔐 Cybersecurity  🌐 Web Dev  🤖 AI",
    "",
  ],
  projects: () => [
    "┌─────────────────────────────────────┐",
    "│  PROJECTS — Portfólio               │",
    "└─────────────────────────────────────┘",
    "",
    "  [PROD] 🤖 AI Automation Bot",
    "         Python + OpenAI + FastAPI",
    "",
    "  [LIVE] 🔌 API Integration Hub",
    "         Node.js + TypeScript + Redis",
    "",
    "  [LIVE] 💬 Intelligent Chatbot",
    "         Python + NLP + WebSocket",
    "",
    "  [LIVE] 📊 Analytics Dashboard",
    "         Power BI + Python + SQL",
    "",
    "  [LAB]  🔍 CyberSec Scanner",
    "         Python + OWASP",
    "",
    '  Dica: abra "Projects.app" para detalhes',
    "",
  ],
  experience: () => [
    "┌─────────────────────────────────────┐",
    "│  EXPERIENCE — Histórico             │",
    "└─────────────────────────────────────┘",
    "",
    "  Empresa:   Watts Control System",
    "  Cargo:     Assistente de TI",
    "  Período:   2023 — Presente",
    "  Local:     Sorocaba, SP",
    "",
    "  Atividades:",
    "  → Suporte técnico a usuários",
    "  → Desenvolvimento web (HTML/CSS/JS)",
    "  → Automação com IA e Python",
    "  → Integração de APIs REST",
    "  → Versionamento com Git/GitHub",
    "  → Dashboards com Power BI",
    "",
  ],
  contact: () => [
    "┌─────────────────────────────────────┐",
    "│  CONTACT — Informações              │",
    "└─────────────────────────────────────┘",
    "",
    "  📱 WhatsApp: (15) 9 8156-2279",
    "  📧 Email:    gustavo.alessio.g@gmail.com",
    "  🐙 GitHub:   github.com/gustavoalessio",
    "  💼 LinkedIn: linkedin.com/in/gustavo-gabriel-2750a7185",
    "  📍 Local:    Sorocaba — SP, Brasil",
    "",
    "  Aberto a oportunidades remotas e híbridas.",
    "",
  ],
  github: () => [
    "┌─────────────────────────────────────┐",
    "│  GITHUB — Perfil                    │",
    "└─────────────────────────────────────┘",
    "",
    "  Usuário:   gustavoalessio",
    "  URL:       github.com/gustavoalessio",
    "",
    "  Linguagens mais usadas:",
    "  1. Python      ████████░░  45%",
    "  2. JavaScript  █████░░░░░  28%",
    "  3. C#          ███░░░░░░░  16%",
    "  4. HTML/CSS    ██░░░░░░░░  11%",
    "",
    "  Repositórios públicos: 12+",
    "  Stars recebidas:       24",
    "  Contributions:         200+",
    "",
  ],
  whoami: () => [
    "  recruiter@gustavoOS",
    "",
    "  Você está acessando o portfólio interativo",
    "  de Gustavo Aléssio Gabriel.",
    "",
    "  uid=1000(recruiter) gid=1000(talent)",
    "  groups: developers,cybersec,ai-enthusiasts",
    "",
  ],
  ls: () => [
    "  About.exe       Projects.app    Skills.sys",
    "  Experience.log  CyberLab.sec    Terminal",
    "  AI-Assistant    GitHub          Contact",
    "",
  ],
  date: () => [new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }), ""],
  neofetch: () => [
    "  ██████╗ ██╗   ██╗███████╗",
    "  ██╔═══╝ ██║   ██║╚════██║",
    "  ██║  ██╗██║   ██║    ██╔╝",
    "  ██║  ██║██║   ██║   ██╔╝ ",
    "  ╚██████║╚██████╔╝  ██║   ",
    "   ╚═════╝ ╚═════╝   ╚═╝   ",
    "",
    "  OS:       GustavoOS v2.4.1",
    "  Host:     Portfolio Machine",
    "  Kernel:   Developer-Core 5.0",
    "  Shell:    cyberbash 3.0",
    "  CPU:      Gustavo@3.5GHz",
    "  Memory:   Unlimited Coffee",
    "  Skills:   Python, JS, C#, .NET",
    "  Status:   Open to work 🟢",
    "",
  ],
  easter: () => [
    "  🥚 Easter Egg encontrado!",
    "",
    "  Parabéns por explorar o terminal!",
    "  Você tem o instinto de um bom dev. 🚀",
    "",
    "  Código secreto: HIRE_GUSTAVO_2024",
    "",
    "  Fun fact: este portfólio foi construído",
    "  do zero com Next.js, React e muito café. ☕",
    "",
  ],
  ai: () => [
    "  Abrindo AI Assistant...",
    '  Dica: use o ícone "AI Assistant" no desktop.',
    "",
  ],
};

const BANNER = [
  " ██████╗ ██╗   ██╗███████╗",
  " ██╔════╝ ██║   ██║██╔════╝",
  " ██║  ███╗██║   ██║███████╗",
  " ██║   ██║██║   ██║╚════██║",
  " ╚██████╔╝╚██████╔╝███████║",
  "  ╚═════╝  ╚═════╝ ╚══════╝",
  "",
  " GustavoOS Terminal v1.0 — Type 'help' for commands",
  "",
];

export default function TerminalApp() {
  const [lines, setLines] = useState<TerminalLine[]>(() =>
    BANNER.map((t) => ({ type: "info" as const, text: t }))
  );
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const addLines = (newLines: TerminalLine[]) => {
    setLines((prev) => [...prev, ...newLines]);
  };

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();

    addLines([{ type: "input", text: `recruiter@gustavoOS:~$ ${cmd}` }]);

    if (!trimmed) {
      addLines([{ type: "output", text: "" }]);
      return;
    }

    if (trimmed === "clear") {
      setLines(BANNER.map((t) => ({ type: "info", text: t })));
      return;
    }

    const handler = COMMANDS[trimmed];
    if (handler) {
      addLines(handler().map((t) => ({ type: "output" as const, text: t })));
    } else {
      addLines([
        {
          type: "error",
          text: `  bash: ${trimmed}: command not found. Type 'help' for available commands.`,
        },
        { type: "output", text: "" },
      ]);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const cmd = input;
      setHistory((prev) => [cmd, ...prev].slice(0, 50));
      setHistoryIndex(-1);
      setInput("");
      handleCommand(cmd);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const newIndex = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(newIndex);
      setInput(history[newIndex] || "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const newIndex = Math.max(historyIndex - 1, -1);
      setHistoryIndex(newIndex);
      setInput(newIndex === -1 ? "" : history[newIndex]);
    } else if (e.key === "Tab") {
      e.preventDefault();
      const cmds = Object.keys(COMMANDS);
      const match = cmds.find((c) => c.startsWith(input));
      if (match) setInput(match);
    }
  };

  const getLineColor = (type: TerminalLine["type"]) => {
    switch (type) {
      case "input": return "#00F5FF";
      case "error": return "#EF4444";
      case "success": return "#22C55E";
      case "info": return "#7B61FF";
      default: return "#94A3B8";
    }
  };

  return (
    <div
      className="h-full flex flex-col bg-[#0A0F1A] p-3 cursor-text"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Output */}
      <div className="flex-1 overflow-y-auto mb-2 font-mono text-xs">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={line.type === "input" ? { opacity: 0, x: -5 } : {}}
            animate={{ opacity: 1, x: 0 }}
            className="leading-5 whitespace-pre-wrap break-all"
            style={{ color: getLineColor(line.type) }}
          >
            {line.text}
          </motion.div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input line */}
      <div className="flex items-center gap-2 border-t border-[#1E293B] pt-2">
        <span className="text-[#00F5FF] text-xs font-mono whitespace-nowrap flex-shrink-0">
          recruiter@gustavoOS:~$
        </span>
        <input
          ref={inputRef}
          autoFocus
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent text-[#00F5FF] text-xs font-mono outline-none caret-[#00F5FF]"
          spellCheck={false}
          autoComplete="off"
        />
        <span className="text-[#00F5FF] animate-blink text-xs">█</span>
      </div>
    </div>
  );
}
