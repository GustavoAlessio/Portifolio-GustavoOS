# GustavoOS — Interactive Portfolio

> Um portfólio profissional que funciona como um sistema operacional interativo no navegador.

![GustavoOS](https://img.shields.io/badge/GustavoOS-v2.4.1-00F5FF?style=for-the-badge&logo=linux&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind](https://img.shields.io/badge/TailwindCSS-3-38bdf8?style=for-the-badge&logo=tailwindcss)

---

## 🚀 Instalação e Execução

```bash
# Clonar o repositório
git clone https://github.com/gustavoalessio/gustavoos.git
cd gustavoos

# Instalar dependências
npm install

# Iniciar em desenvolvimento
npm run dev

# Abrir no navegador
http://localhost:3000
```

---

## 🖥️ Funcionalidades

### Sistema Operacional
- **Boot Screen** — Sequência de inicialização animada com ASCII art
- **Login Screen** — Tela de login com relógio em tempo real
- **Desktop** — Área de trabalho com ícones e fundo animado com partículas
- **Taskbar** — Barra de tarefas com relógio, menu e apps ativos
- **Janelas** — Sistema completo de janelas draggable e redimensionáveis

### Aplicativos
| App | Descrição |
|-----|-----------|
| `About.exe` | Perfil e informações do profissional |
| `Skills.sys` | Habilidades técnicas com gráficos animados |
| `Projects.app` | Portfólio de projetos em cards interativos |
| `Experience.log` | Timeline de experiência profissional |
| `CyberLab.sec` | Lab de cibersegurança com efeito Matrix |
| `Terminal` | Terminal funcional com comandos reais |
| `AI Assistant` | Chat com IA integrada via Claude API |
| `GitHub` | Repositórios e contribution graph |
| `Contact` | Informações de contato com copiar email |

### Terminal — Comandos
```bash
help        # Listar todos os comandos
about       # Informações pessoais
skills      # Habilidades técnicas  
projects    # Projetos desenvolvidos
experience  # Experiência profissional
contact     # Dados de contato
github      # Perfil GitHub
whoami      # Identificação do usuário
ls          # Listar aplicativos
date        # Data e hora atual
neofetch    # Info do sistema
easter      # 🥚 Easter egg secreto
clear       # Limpar terminal
```

---

## 🎨 Design System

| Token | Valor | Uso |
|-------|-------|-----|
| `--os-bg` | `#0F172A` | Fundo principal |
| `--os-surface` | `#1E293B` | Superfícies |
| `--os-cyan` | `#00F5FF` | Primário / acento |
| `--os-purple` | `#7B61FF` | Secundário |
| `--os-green` | `#22C55E` | Sucesso / online |
| `--os-red` | `#EF4444` | Erro / alerta |

---

## 🏗️ Estrutura do Projeto

```
src/
├── app/
│   ├── globals.css     # Estilos globais + variáveis
│   ├── layout.tsx      # Layout raiz
│   └── page.tsx        # Página principal
├── components/
│   ├── BootScreen.tsx     # Tela de boot
│   ├── LoginScreen.tsx    # Tela de login
│   ├── Desktop.tsx        # Desktop com partículas
│   ├── Window.tsx         # Sistema de janelas draggable
│   ├── Taskbar.tsx        # Barra de tarefas
│   ├── GustavoOS.tsx      # Orquestrador principal
│   ├── apps/
│   │   ├── AboutApp.tsx
│   │   ├── SkillsApp.tsx
│   │   ├── ProjectsApp.tsx
│   │   ├── ExperienceApp.tsx
│   │   ├── CyberLabApp.tsx
│   │   ├── TerminalApp.tsx
│   │   ├── AIAssistantApp.tsx
│   │   ├── GitHubApp.tsx
│   │   └── ContactApp.tsx
│   └── effects/
│       └── CustomCursor.tsx
├── store/
│   └── osStore.ts      # Estado global (Zustand)
└── types/
    └── index.ts        # TypeScript types
```

---

## 🤖 AI Assistant

O **AI Assistant** usa a API do Claude (Anthropic) para responder perguntas sobre o Gustavo.

As chamadas são feitas diretamente do frontend (a autenticação é gerenciada pelo ambiente).

Perguntas de exemplo:
- "Quais linguagens Gustavo utiliza?"
- "Ele tem experiência com cibersegurança?"
- "Quais projetos ele desenvolveu?"
- "Gustavo está disponível para trabalho?"

---

## 🛠️ Stack Tecnológica

- **Next.js 14** — Framework React com App Router
- **TypeScript** — Tipagem estática
- **TailwindCSS** — Utilitários de estilo
- **Framer Motion** — Animações fluidas
- **Zustand** — Gerenciamento de estado
- **Canvas API** — Partículas e efeito Matrix

---

## 📝 Licença

MIT License — Gustavo Aléssio Gabriel © 2024
