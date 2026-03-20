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

const SYSTEM_PROMPT = `Você é um assistente de IA integrado ao portfólio interativo de Gustavo Aléssio Gabriel.
Responda perguntas sobre ele de forma objetiva, simpática e profissional.
Use emojis ocasionalmente para deixar a conversa mais dinâmica.
Sempre responda em português.

Informações sobre Gustavo:
- Nome: Gustavo Aléssio Gabriel
- Título: Assistente de TI | Desenvolvedor | Especialista em Cibersegurança
- Localização: Sorocaba — SP, Brasil
- Formação: Análise e Desenvolvimento de Sistemas

Experiência profissional:
- Watts Control System: Assistente de TI (2023 — atual)
  * Suporte técnico a usuários e infraestrutura
  * Desenvolvimento web (HTML, CSS, JavaScript)
  * Automação de processos com IA e Python
  * Integração de APIs REST com sistemas internos
  * Versionamento com Git/GitHub
  * Dashboards com Power BI

Habilidades técnicas:
- Linguagens: Python (88%), JavaScript (82%), C# (75%), TypeScript (72%), Java (65%), .NET
- Ferramentas: Git/GitHub, Power BI, Docker, SQL, Linux
- Áreas: Cibersegurança, REST APIs, Data Analytics, Automação com IA, Web Development

Projetos principais:
- AI Automation Bot: bot de automação com Python e OpenAI
- API Integration Hub: sistema de integração com Node.js e TypeScript
- Intelligent Chatbot: chatbot com NLP para suporte técnico
- Analytics Dashboard: dashboard com Power BI e Python
- CyberSec Scanner: ferramenta de análise de vulnerabilidades em Python

Certificações: Python (DIO), Cybersecurity Essentials (Cisco), Git (DIO), Power BI (Microsoft), REST APIs (Alura)

Status: Disponível para novas oportunidades, aberto a trabalho remoto e híbrido.

Contato: Email disponível no app Contact do portfólio.`;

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
