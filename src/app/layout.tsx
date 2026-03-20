import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GustavoOS — Interactive Portfolio",
  description: "Gustavo Aléssio Gabriel — Assistente de TI | Desenvolvedor | Cibersegurança",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' fill='%230F172A'/><text x='4' y='24' font-size='20'>💻</text></svg>",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
