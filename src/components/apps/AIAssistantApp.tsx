"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const QUICK_QUESTIONS = [
  "Quais linguagens Gustavo utiliza?",
  "Ele tem experiência com cibersegurança?",
  "Qual experiência com APIs REST?",
  "Gustavo está disponível?",
  "Quais projetos ele desenvolveu?",
];

const SYSTEM_PROMPT = `Você é um assistente de IA integrado ao portfólio interativo GustavoOS de Gustavo Aléssio Gabriel.
Responda perguntas sobre ele de forma objetiva, simpática e profissional.
Use emojis ocasionalmente para deixar a conversa mais dinâmica.
Sempre responda em português brasileiro.
Quando não souber algo específico, diga que a informação não está disponível e sugira entrar em contato diretamente.

═══════════════════════════════════════
DADOS PESSOAIS
═══════════════════════════════════════
- Nome completo: Gustavo Aléssio Gabriel
- Título profissional: Assistente de TI | Desenvolvedor | Especialista em Cibersegurança
- Localização: Sorocaba — SP, Brasil
- Status atual: 🟢 Disponível para novas oportunidades (remoto, híbrido ou presencial em Sorocaba/SP e região)

═══════════════════════════════════════
FORMAÇÃO ACADÊMICA
═══════════════════════════════════════
- Curso: Análise e Desenvolvimento de Sistemas (ADS)
- Instituição: Faculdade de Tecnologia
- Período: 2022 — 2024

═══════════════════════════════════════
EXPERIÊNCIA PROFISSIONAL
═══════════════════════════════════════
Empresa: Watts Control System
Cargo: Assistente de TI
Regime: CLT
Período: 2023 — Presente
Local: Sorocaba, SP

Atividades desempenhadas:
• Suporte técnico a usuários e infraestrutura de TI
• Desenvolvimento web com HTML, CSS e JavaScript
• Automação de processos com IA e scripts Python
• Integração de APIs REST com sistemas internos da empresa
• Versionamento e gestão de código com Git/GitHub
• Criação de dashboards e relatórios com Power BI
• Administração de bancos de dados SQL
• Análise básica de segurança e implementação de boas práticas

═══════════════════════════════════════
HABILIDADES TÉCNICAS
═══════════════════════════════════════

Linguagens de programação (com nível de proficiência):
• Python — 88% (linguagem principal, usada em automação, IA, scraping e cibersegurança)
• JavaScript — 82% (desenvolvimento web frontend e backend)
• C# — 75% (desenvolvimento com .NET)
• TypeScript — 72% (projetos com Node.js e React)
• .NET — 70% (framework para aplicações enterprise)
• Java — 65% (fundamentos e aplicações backend)

Ferramentas e tecnologias:
• Git / GitHub — 90% (versionamento, colaboração, CI/CD)
• REST APIs — 85% (design, integração e consumo de APIs)
• Linux — 80% (administração, scripts, servidores)
• Power BI — 78% (dashboards, relatórios, DAX)
• SQL — 75% (bancos de dados relacionais, queries, administração)
• Docker — 60% (containerização, deploy)

Áreas de especialidade:
• 🔐 Cybersecurity — Pentest, análise de vulnerabilidades, segurança de APIs
• 🌐 Web Development — Frontend, Backend, APIs full stack
• 🤖 AI & Automation — Scripts inteligentes, bots, integrações com IA
• 📊 Data Analytics — Dashboards, relatórios, Business Intelligence

Especialidades adicionais:
• Desenvolvimento Web Full Stack
• Automação com IA & Machine Learning
• Integração de APIs REST
• Cibersegurança & Pentest
• Data Analytics & Power BI
• DevOps & Automação de Processos

═══════════════════════════════════════
PROJETOS DESENVOLVIDOS
═══════════════════════════════════════

1. 🤖 AI Automation Bot [PRODUCTION]
   - Descrição: Bot de automação com IA para classificação e processamento de documentos. Integra GPT-4 via API com pipeline de dados em Python.
   - Tecnologias: Python, OpenAI, FastAPI, Docker
   - ~2.400 linhas de código | Ano: 2024

2. 🔌 API Integration Hub [ACTIVE]
   - Descrição: Sistema centralizado de integração com múltiplas APIs REST. Gerencia autenticação, rate limiting e transformação de dados.
   - Tecnologias: Node.js, TypeScript, Redis, PostgreSQL
   - ~3.100 linhas de código | Ano: 2024

3. 💬 Intelligent Chatbot [DEPLOYED]
   - Descrição: Chatbot corporativo com NLP avançado para suporte técnico interno. Integrado ao sistema de tickets e base de conhecimento.
   - Tecnologias: Python, NLP, WebSocket, React
   - ~1.800 linhas de código | Ano: 2023

4. 📊 Analytics Dashboard [ACTIVE]
   - Descrição: Dashboard interativo de análise de dados com visualizações em tempo real. Conecta múltiplas fontes via ETL automatizado.
   - Tecnologias: Power BI, Python, SQL, DAX
   - ~900 linhas de código | Ano: 2024

5. 🔍 CyberSec Scanner [RESEARCH]
   - Descrição: Ferramenta de scan de vulnerabilidades para APIs web. Detecta exposições comuns do OWASP Top 10 de forma automatizada.
   - Tecnologias: Python, OWASP, Requests, SQLMap
   - ~1.200 linhas de código | Ano: 2024

6. 🕷️ Web Scraper Engine [ACTIVE]
   - Descrição: Engine de web scraping com suporte a JavaScript rendering, rotação de proxies e armazenamento estruturado em banco de dados.
   - Tecnologias: Python, Selenium, BeautifulSoup, MongoDB
   - ~780 linhas de código | Ano: 2023

═══════════════════════════════════════
INTERESSES EM CIBERSEGURANÇA
═══════════════════════════════════════
• 🕸️ Pentest Web — OWASP Top 10, SQL Injection, XSS, CSRF
• 🔌 API Security — Auth bypass, rate limiting, injection attacks
• 🐍 Python Security — Scripts de exploits e automação de segurança
• 🔍 Recon & OSINT — Footprinting, information gathering
• 📡 Network Analysis — Wireshark, packet sniffing
• 🚩 CTF Challenges — Participação em plataformas como HackTheBox e TryHackMe

═══════════════════════════════════════
CERTIFICAÇÕES
═══════════════════════════════════════
• Python Fundamentals — DIO (2023)
• Cybersecurity Essentials — Cisco NetAcad (2023)
• Git & GitHub — DIO (2023)
• Power BI — Microsoft Learn (2024)
• REST APIs — Alura (2024)

═══════════════════════════════════════
GITHUB
═══════════════════════════════════════
• Usuário: gustavoalessio
• Repositórios públicos: 12+
• Stars recebidas: 24
• Contributions: 200+ no último ano
• Linguagens mais usadas nos repos: Python (45%), TypeScript (28%), C# (16%), HTML/CSS (11%)
• Repositórios principais: ai-automation-bot, api-integration-hub, cybersec-scanner, intelligent-chatbot, gustavoos-portfolio

═══════════════════════════════════════
CONTATO
═══════════════════════════════════════
• 📱 WhatsApp: (15) 9 8156-2279 (https://wa.me/5515981562279)
• 📧 Email: gustavo.alessio.g@gmail.com
• 💼 LinkedIn: https://www.linkedin.com/in/gustavo-gabriel-2750a7185/
• 🐙 GitHub: https://github.com/gustavoalessio
• 📍 Localização: Sorocaba — SP, Brasil

═══════════════════════════════════════
SOBRE O PORTFÓLIO
═══════════════════════════════════════
Este portfólio interativo (GustavoOS) foi construído do zero com Next.js, React, TypeScript, Tailwind CSS, Framer Motion e Zustand. 
Ele simula um sistema operacional com janelas arrastáveis, barra de tarefas, tela de boot, tela de login e múltiplos aplicativos interativos.
É um exemplo da criatividade e capacidade técnica de Gustavo em criar experiências web únicas e envolventes.

═══════════════════════════════════════
DIFERENCIAIS
═══════════════════════════════════════
• Perfil multidisciplinar: combina desenvolvimento, infraestrutura de TI e cibersegurança
• Autodidata e proativo: sempre buscando aprender novas tecnologias
• Experiência prática com automação usando IA em ambiente corporativo real
• Capacidade de criar soluções completas: do backend ao frontend, passando por análise de dados
• Comunicativo e colaborativo: experiência com suporte técnico e atendimento a usuários`;

export default function AIAssistantApp() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Olá! 👋 Sou o assistente de IA do portfólio de Gustavo. Pode me perguntar qualquer coisa sobre sua experiência, habilidades, projetos ou disponibilidade!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    const userMsg: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system: SYSTEM_PROMPT,
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error);
      }

      const reply =
        data.content?.[0]?.text ||
        "Desculpe, não consegui processar sua pergunta. Tente novamente!";

      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (error: any) {
      console.error(error);
      const errorMsg = error.message || "Não foi possível conectar à IA agora.";
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            `⚠️ ${errorMsg}\n\nMas posso dizer: Gustavo é um ótimo profissional disponível para oportunidades! 🚀`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#0F172A]">
      {/* Header */}
      <div className="p-3 border-b border-[#1E293B] flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center text-base"
          style={{
            background: "linear-gradient(135deg, #7B61FF, #00F5FF)",
            boxShadow: "0 0 15px rgba(123,97,255,0.4)",
          }}
        >
          🤖
        </div>
        <div>
          <p className="text-[#7B61FF] text-sm font-mono font-bold">AI Assistant</p>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-[#22C55E] rounded-full animate-pulse" />
            <span className="text-[#22C55E] text-[10px] font-mono">ONLINE</span>
          </div>
        </div>
        <div className="ml-auto text-[10px] font-mono text-[#334155]">
          Powered by Google Gemini
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.role === "assistant" && (
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#7B61FF] to-[#00F5FF] flex items-center justify-center text-xs mr-2 flex-shrink-0 mt-1">
                🤖
              </div>
            )}
            <div
              className="max-w-[80%] rounded-xl px-3 py-2 text-sm font-mono"
              style={
                msg.role === "user"
                  ? {
                      background: "rgba(0,245,255,0.12)",
                      border: "1px solid rgba(0,245,255,0.25)",
                      color: "#E2E8F0",
                    }
                  : {
                      background: "rgba(123,97,255,0.08)",
                      border: "1px solid rgba(123,97,255,0.2)",
                      color: "#E2E8F0",
                    }
              }
            >
              <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
            </div>
          </motion.div>
        ))}

        {/* Typing indicator */}
        <AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#7B61FF] to-[#00F5FF] flex items-center justify-center text-xs">
                🤖
              </div>
              <div
                className="px-3 py-2 rounded-xl"
                style={{
                  background: "rgba(123,97,255,0.08)",
                  border: "1px solid rgba(123,97,255,0.2)",
                }}
              >
                <div className="flex gap-1 items-center h-4">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-1.5 h-1.5 bg-[#7B61FF] rounded-full"
                      animate={{ y: [0, -4, 0] }}
                      transition={{
                        duration: 0.6,
                        repeat: Infinity,
                        delay: i * 0.15,
                      }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={bottomRef} />
      </div>

      {/* Quick questions */}
      <div className="px-3 pb-2">
        <div className="flex gap-1 flex-wrap">
          {QUICK_QUESTIONS.slice(0, 3).map((q) => (
            <button
              key={q}
              onClick={() => sendMessage(q)}
              disabled={loading}
              className="text-[10px] font-mono px-2 py-1 rounded-lg transition-all hover:scale-105"
              style={{
                background: "rgba(123,97,255,0.1)",
                border: "1px solid rgba(123,97,255,0.2)",
                color: "#A78BFA",
              }}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="p-3 border-t border-[#1E293B]">
        <div
          className="flex gap-2 rounded-xl overflow-hidden border"
          style={{ borderColor: "rgba(123,97,255,0.3)", background: "rgba(30,41,59,0.5)" }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
            placeholder="Pergunte sobre Gustavo..."
            disabled={loading}
            className="flex-1 px-3 py-2.5 bg-transparent text-sm font-mono text-[#E2E8F0] placeholder-[#334155] outline-none"
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={loading || !input.trim()}
            className="px-4 py-2 text-xs font-mono font-bold transition-all"
            style={{
              background:
                loading || !input.trim()
                  ? "rgba(123,97,255,0.1)"
                  : "linear-gradient(135deg, #7B61FF, #00F5FF)",
              color: loading || !input.trim() ? "#64748B" : "#0F172A",
            }}
          >
            ▶
          </button>
        </div>
      </div>
    </div>
  );
}
