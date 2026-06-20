'use client';

import Image from 'next/image';
// IMPORTANTE: Adicionámos o Link do Next.js para garantir o funcionamento do "Compre Agora"
import Link from 'next/link'; 
import { ArrowRight, ShieldCheck, Clock, Truck, Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section id="inicio" className="relative w-full bg-slate-50 overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Coluna de Texto */}
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-100 text-red-700 font-semibold text-sm mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-600"></span>
              </span>
              Entrega Rápida 24h
            </div>
            
            <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
              A sua saúde merece a <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400">melhor farmácia.</span>
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
              Compre medicamentos, cosméticos e produtos de higiene com segurança, preço justo e entrega expressa diretamente na sua casa.
            </p>

            {/* ==== BOTÕES (CORRIGIDOS COM Z-INDEX 20 PARA FORÇAR O CLIQUE) ==== */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12 relative z-20">
              
              {/* Botão Compre Agora (Usando Next/Link) */}
              <Link 
                href="#produtos" 
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer"
              >
                Compre Agora 
                <ArrowRight size={20} />
              </Link>

              {/* Botão Fale com Farmacêutico (Novo formato wa.me) */}
              <a 
                href="https://wa.me/5518991073283?text=Ol%C3%A1!%20Estou%20no%20site%20da%20farm%C3%A1cia%20e%20gostaria%20de%20falar%20com%20um%20farmac%C3%AAutico." 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#0d9488] text-white font-bold rounded-lg hover:bg-[#0f766e] transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer"
              >
                <Phone size={20} /> 
                Fale com Farmacêutico
              </a>
              
            </div>
            {/* ================================================================ */}

            {/* Benefícios */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-600">
                  <ShieldCheck size={20} />
                </div>
                <span className="text-sm font-semibold text-slate-700">100% Seguro</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  <Clock size={20} />
                </div>
                <span className="text-sm font-semibold text-slate-700">Aberto 24h</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                  <Truck size={20} />
                </div>
                <span className="text-sm font-semibold text-slate-700">Frete Grátis</span>
              </div>
            </div>
          </div>

          {/* Coluna da Imagem */}
          <div className="relative hidden md:flex items-center justify-center w-full h-[450px]">
            <div className="absolute inset-0 bg-gradient-to-tr from-red-100 to-teal-50 rounded-[3rem] transform rotate-3 scale-100 -z-10"></div>
            <div className="flex items-center justify-center w-full h-full p-2">
              <Image
                src="/images/hero-dashboard2.png" 
                alt="Dashboard da Farmácia"
                width={500} 
                height={400}
                className="object-contain animate-fade-in priority drop-shadow-2xl rounded-2xl rotate-2 scale-105 hover:rotate-0 hover:scale-110 transition-all duration-500 ease-out"
                priority
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}