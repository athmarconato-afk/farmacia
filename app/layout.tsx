import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/app/providers";
import AuthModal from "@/src/components/ui/AuthModal"; // <-- IMPORT DO MODAL AQUI

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Farmácia Digital - Medicamentos Express | Entrega Rápida e Segura",
  description: "Farmácia digital moderna com entrega expressa e atendimento especializado.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>
          {children}
          {/* O Modal fica aqui no layout principal para flutuar sobre tudo! */}
          <AuthModal />
        </Providers>
      </body>
    </html>
  );
}