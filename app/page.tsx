import { Metadata } from 'next';
import Header from '@/src/components/layout/Header';
import Footer from '@/src/components/layout/Footer';
import Hero from '@/src/components/sections/Hero';
import Categories from '@/src/components/sections/Categories';
import Products from '@/src/components/sections/Products';
import Features from '@/src/components/sections/Features';
import CallToAction from '@/src/components/sections/CallToAction';

export const metadata: Metadata = {
  title: 'Farmácia Digital - Medicamentos Express | Entrega Rápida e Segura',
  description:
    'Farmácia digital moderna com entrega expressa, componentes científicos certificados e atendimento especializado. Compre medicamentos e produtos farmacêuticos online com segurança.',
  keywords: [
    'farmácia online',
    'medicamentos',
    'entrega express',
    'farmácia digital',
    'saúde',
  ],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://farmacia-digital.com',
    siteName: 'Farmácia Digital',
    title: 'Farmácia Digital - Medicamentos Express',
    description:
      'Compre medicamentos online com entrega rápida e segura. Produtos certificados com componentes científicos comprovados.',
  },
};

/**
 * Página principal (Home) - Orquestrador de seções
 *
 * Esta página atua como um container limpo que:
 * 1. Define metadados SEO nativos do Next.js
 * 2. Renderiza seções independentes em ordem lógica
 * 3. Mantém a estrutura HTML5 semântica com <main>
 *
 * Cada seção é um componente puro importado de src/components/sections/
 * Componentes de layout (Header, Footer) são globais
 */
export default function Home() {
  return (
    <>
      <Header />
      <main className="flex flex-col">
        <Hero />
        <Categories />
        <Products />
        <Features />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
