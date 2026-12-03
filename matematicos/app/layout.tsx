import type { Metadata } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Matemáticos | Matemática e física passo a passo",
    template: "%s | Matemáticos",
  },
  description:
    "Explicações curtas, exemplos resolvidos e exercícios que corrigem na hora: potenciação, limites, cinemática e mais.",
};

// Aplica o tema salvo antes da página aparecer, para não piscar.
const scriptTema = `try{var t=localStorage.getItem('tema');if(t==='escuro'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptTema }} />
      </head>
      <body>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-30 focus:rounded-md focus:bg-folha focus:px-3 focus:py-2"
        >
          Pular para o conteúdo
        </a>
        <Navbar />
        <main id="conteudo">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
