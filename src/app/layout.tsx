import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif, Outfit } from "next/font/google";
import "./globals.css";

// Outfit: títulos e textos. Instrument Serif (itálico): destaques editoriais.
// Instrument Sans: botões, tags e rótulos.
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});
const instrumentSans = Instrument_Sans({ variable: "--font-instrument-sans", subsets: ["latin"] });

const descricao =
  "Sites, sistemas e apps com interfaces bonitas, rápidas e fáceis de usar, do Figma ao deploy.";

export const metadata: Metadata = {
  title: "Edson Dantas | Desenvolvedor Front-End & Full Stack",
  description: descricao,
  openGraph: {
    title: "Edson Dantas | Desenvolvedor Front-End & Full Stack",
    description: descricao,
    type: "website",
    locale: "pt_BR",
  },
};

// Aplica o tema salvo antes da página aparecer (evita piscar no modo escuro).
const temaScript = `try{if(localStorage.getItem('tema')==='escuro')document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${outfit.variable} ${instrumentSerif.variable} ${instrumentSans.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: temaScript }} />
      </head>
      <body className="min-h-screen bg-[#f7f8fc] text-[#16181d] transition-colors dark:bg-[#0b1220] dark:text-neutral-100">
        {children}
      </body>
    </html>
  );
}
