import Link from 'next/link';
import { PrismaClient } from '@prisma/client';
import ProductCard from '@/src/components/ProductCard';
import { TrendingUp } from 'lucide-react';

const prisma = new PrismaClient();

export default async function Products() {
  // 1. Busca os 8 primeiros produtos do banco de dados para a Home
  const produtosDb = await prisma.product.findMany({
    take: 8, // Limita a 8 produtos para não encher a tela inicial
  });

  // 2. Formata os produtos igual fizemos no catálogo para o ProductCard entender
  const produtosFormatados = produtosDb.map((p: any) => {
    const precoOriginalCru = p.originalPrice || p.precoOriginal || null;
    const caminhoDaImagem = p.imageUrl || p.imagemUrl || null;
    
    return {
      id: p.id,
      nome: p.name || p.nome || 'Produto sem nome',
      preco: Number(p.price || p.preco || 0),
      description: p.description || p.descricao || null,
      
      // Passando as 3 chaves para garantir que a foto funcione no carrinho
      imagemUrl: caminhoDaImagem,
      imageUrl: caminhoDaImagem,
      image: caminhoDaImagem,
      
      originalPrice: precoOriginalCru ? Number(precoOriginalCru) : null,
      rating: p.rating || p.avaliacao ? Number(p.rating || p.avaliacao) : undefined,
      reviews: p.reviews || p.avaliacoes || undefined,
      badge: p.badge || p.etiqueta || undefined,
      badgeColor: p.badgeColor || p.corEtiqueta || undefined,
    };
  });

  return (
    <section id="produtos" className="w-full py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-16">
          <div className="mb-8 md:mb-0 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Produtos em Destaque
            </h2>
            <p className="text-xl text-slate-600">
              Medicamentos e suplementos de qualidade com melhor preço
            </p>
          </div>
          <div className="text-sm text-slate-500 flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-lg border border-slate-200">
            <TrendingUp size={18} className="text-red-600" />
            <span className="font-bold text-slate-900">Ofertas Especiais</span>
          </div>
        </div>

        {/* Grid de Produtos - Agora usando o seu ProductCard oficial! */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
          {produtosFormatados.length === 0 ? (
            <div className="col-span-full text-center py-20 bg-slate-50 rounded-2xl border border-slate-200">
              <p className="text-lg text-slate-500 font-medium">Nenhum produto cadastrado no banco de dados.</p>
            </div>
          ) : (
            produtosFormatados.map((produto) => (
              <ProductCard key={produto.id} produto={produto} />
            ))
          )}
        </div>

        {/* CTA para mais produtos */}
        <div className="text-center mt-8">
          <Link 
            href="/catalogo"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-md ring-2 ring-red-500 ring-offset-2" 
          >
              Ver Catálogo Completo
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
          </Link>
        </div>
        
      </div>
    </section>
  );
}