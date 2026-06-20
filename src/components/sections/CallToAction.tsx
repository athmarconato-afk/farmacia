import { ArrowRight, Phone } from 'lucide-react';
import Link from 'next/link';

export default function CallToAction() {
  return (
    <section className="w-full py-16 bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Fale com um de nossos farmacêuticos
        </h2>
        
        <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
          Tem dúvidas sobre dosagens, interações medicamentosas ou precisa de ajuda para encontrar um produto? A nossa equipa de especialistas está pronta para ajudar.
        </p>

        {/* ==== ZONA DOS BOTÕES ==== */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center relative z-20">
          
          {/* Botão Compre Agora (Desliza para os produtos) */}
          <Link
            href="#produtos"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-red-600/20 cursor-pointer"
          >
            Compre Agora
            <ArrowRight size={20} />
          </Link>

          {/* Botão Fale com Farmacêutico (Abre o WhatsApp direto no seu número) */}
          <a
            href="https://wa.me/5518991073283?text=Ol%C3%A1!%20Estou%20no%20site%20da%20farm%C3%A1cia%20e%20gostaria%20de%20falar%20com%20um%20farmac%C3%AAutico."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#0d9488] text-white font-bold rounded-lg hover:bg-[#0f766e] transition-all duration-300 shadow-lg hover:shadow-[#0d9488]/20 cursor-pointer"
          >
            <Phone size={20} />
            Fale com Farmacêutico
          </a>

        </div>
      </div>
    </section>
  );
}