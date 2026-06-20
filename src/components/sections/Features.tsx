'use client';

import { useState } from 'react';
import {
  Zap,
  CheckCircle,
  Users,
  Rocket,
  Lock,
  Award,
  ChevronDown
} from 'lucide-react';

/**
 * Componente Features - Diferenciais da farmácia
 *
 * Características:
 * - 6 cards de diferenciais com ícones
 * - Estrutura vertical em formato Accordion Múltiplo (permite abrir vários juntos)
 * - Paleta mista (vermelho + teal + slate)
 * - Transições suaves e hover effects
 * - Background estendido até as bordas (backgroundSize: 'cover')
 */
export default function Features() {
  // Alterado para Array para permitir múltiplos itens abertos simultaneamente
  const [openIds, setOpenIds] = useState<number[]>([]);

  const toggleFeature = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((openId) => openId !== id) : [...prev, id]
    );
  };

  const features = [
    {
      id: 1,
      title: 'Entrega Express',
      content: 'Receba seus medicamentos em até 2 horas em São Paulo. Contamos com uma frota dedicada e parceiros logísticos otimizados, além de rastreamento em tempo real direto pelo aplicativo para garantir que sua saúde não espere.',
      icon: Rocket,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      highlight: true,
    },
    {
      id: 2,
      title: '100% Seguro',
      content: 'Todos os produtos são certificados e verificados pela ANVISA. Mantemos um sistema rigoroso e automatizado de controle de lote e validade, assegurando a procedência, qualidade e a máxima eficácia de cada item que chega à sua casa.',
      icon: Lock,
      color: 'text-teal-600',
      bgColor: 'bg-teal-50',
      highlight: true,
    },
    {
      id: 3,
      title: 'Atendimento 24/7',
      content: 'Nossa equipe de farmacêuticos clínicos e especialistas em saúde está disponível 24 horas por dia para orientação em tempo real. Tire dúvidas sobre posologia e interações medicamentosas rapidamente pelo nosso chat ao vivo.',
      icon: Users,
      color: 'text-slate-600',
      bgColor: 'bg-slate-50',
      highlight: false,
    },
    {
      id: 4,
      title: 'Melhor Preço',
      content: 'Garantia de melhor preço ou devolvemos a diferença em créditos. Monitoramos diariamente os valores da concorrência para oferecer ofertas imbatíveis, além de um programa de fidelidade com descontos progressivos.',
      icon: Award,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      highlight: false,
    },
    {
      id: 5,
      title: 'Análise Científica',
      content: 'Cada medicamento e suplemento vem com informações técnicas detalhadas. Oferecemos bulas simplificadas para fácil entendimento e uma curadoria de artigos científicos, porque a informação é a chave para o seu tratamento.',
      icon: CheckCircle,
      color: 'text-teal-600',
      bgColor: 'bg-teal-50',
      highlight: false,
    },
    {
      id: 6,
      title: 'Tecnologia Avançada',
      content: 'Plataforma de Inteligência Artificial para gerar recomendações personalizadas. O sistema envia lembretes automáticos para recompra de uso contínuo e emite alertas de segurança sobre possíveis interações do seu carrinho.',
      icon: Zap,
      color: 'text-slate-600',
      bgColor: 'bg-slate-50',
      highlight: false,
    },
  ];

  return (
    <section
      id="diferenciais"
      className="w-full py-20 bg-gradient-to-b from-white to-slate-50 border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Por Que Escolher <span className="text-red-600">Nossa Farmácia?</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Somos a solução completa para sua saúde digital: segurança, rapidez,
            qualidade e confiança.
          </p>
        </div>

        {/* Lista Vertical de Diferenciais */}
        <div className="flex flex-col gap-4 max-w-3xl mx-auto mb-12">
          {features.map((feature) => {
            const IconComponent = feature.icon;
            const isOpen = openIds.includes(feature.id); // Verifica se o ID está no array de abertos
            const hasPattern = feature.bgColor === 'bg-red-50' || feature.bgColor === 'bg-teal-50';
            
            return (
              <div
                key={feature.id}
                className={`group relative ${feature.bgColor} rounded-2xl transition-all duration-300 ease-in-out border-2 ${
                  feature.highlight && isOpen
                    ? 'border-red-200 lg:scale-[1.01] shadow-xl'
                    : 'border-slate-200 hover:border-red-300 hover:shadow-md'
                } overflow-hidden`}
                style={hasPattern ? {
                  backgroundImage: `url(/images/features-pattern.svg)`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                  backgroundBlendMode: 'multiply'
                } : {}}
              >
                {/* Badge "Destaque" */}
                {feature.highlight && (
                  <div className="absolute top-0 right-0 z-20">
                    <span className="inline-block px-3 py-1 bg-red-600 text-white text-[10px] uppercase font-bold rounded-bl-lg">
                      Destaque
                    </span>
                  </div>
                )}

                {/* Botão de Controle do Accordion */}
                <button 
                  onClick={() => toggleFeature(feature.id)}
                  className="w-full text-left p-6 relative z-10 flex items-center justify-between focus:outline-none"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`inline-flex items-center justify-center w-12 h-12 ${feature.bgColor} rounded-xl border border-current border-opacity-20 group-hover:scale-110 transition-transform duration-300 flex-shrink-0 bg-white/50`}
                    >
                      <IconComponent size={24} className={feature.color} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 pr-2">
                      {feature.title}
                    </h3>
                  </div>

                  <div className={`flex items-center justify-center w-8 h-8 rounded-full bg-white/60 text-slate-500 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-red-100 text-red-600' : ''}`}>
                    <ChevronDown size={20} />
                  </div>
                </button>

                {/* Conteúdo Expandido */}
                <div 
                  className={`relative z-10 transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  {/* Ajustado padding para o texto fluir livremente sem o botão original */}
                  <div className="px-6 pb-6 pt-2 pl-22 md:pl-22">
                    <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                      {feature.content}
                    </p>
                  </div>
                </div>

                {/* Overlay hover subtil original */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-red-600/0 to-red-600/0 group-hover:from-red-600/5 group-hover:to-red-600/10 transition-all duration-300 pointer-events-none z-0"></div>
              </div>
            );
          })}
        </div>

        {/* Seção de Garantias */}
        <div className="bg-gradient-to-r from-red-50 to-teal-50 rounded-2xl p-12 border-2 border-red-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h4 className="text-3xl font-bold text-red-600 mb-2">50K+</h4>
              <p className="text-slate-600">
                Clientes satisfeitos em 2024
              </p>
            </div>
            <div>
              <h4 className="text-3xl font-bold text-teal-600 mb-2">99.8%</h4>
              <p className="text-slate-600">
                Taxa de satisfação e pontualidade
              </p>
            </div>
            <div>
              <h4 className="text-3xl font-bold text-red-600 mb-2">1.5K+</h4>
              <p className="text-slate-600">
                Produtos diferentes disponíveis
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}