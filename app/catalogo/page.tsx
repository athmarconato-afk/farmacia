import { PrismaClient } from '@prisma/client';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import ProductCard from '@/src/components/ProductCard';

export const dynamic = 'force-dynamic';

const prisma = new PrismaClient();

export default async function CatalogoPage() {
  // 1. Busca TODOS os produtos do banco de dados
  const produtosDb = await prisma.product.findMany();

  // 2. "Traduzimos" os dados com super-compatibilidade (Inglês e Português)
  const produtosFormatados = produtosDb.map((p: any) => {
    
    // Tenta encontrar o preço original (seja em inglês ou português)
    const precoOriginalCru = p.originalPrice || p.precoOriginal || null;
    
    // Pega o caminho correto da imagem vindo do banco de dados
    const caminhoDaImagem = p.imageUrl || p.imagemUrl || null;
    
    return {
      id: p.id,
      nome: p.name || p.nome || 'Produto sem nome',
      preco: Number(p.price || p.preco || 0),
      description: p.description || p.descricao || null,
      
      // 👇 TRUQUE MÁGICO: Enviamos com todos os nomes possíveis para o Carrinho achar! 👇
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
    <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 animate-fade-in">
      <div className="max-w-7xl mx-auto">
        
        {/* Cabeçalho da página de Catálogo */}
        <div className="flex items-center gap-4 mb-8 border-b border-slate-200 pb-6">
          <Link 
            href="/" 
            className="p-3 bg-white hover:bg-slate-100 rounded-full transition-colors shadow-sm border border-slate-200 text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft size={24} />
          </Link>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Catálogo Completo</h1>
            <p className="text-slate-500 mt-1">Explore todos os nossos medicamentos e produtos.</p>
          </div>
        </div>

        {/* Grid de Produtos */}
        {produtosFormatados.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200">
            <p className="text-lg text-slate-500 font-medium">Nenhum produto encontrado no banco de dados.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {produtosFormatados.map((produto) => (
              <ProductCard key={produto.id} produto={produto} />
            ))}
          </div>
        )}

      </div>
    </main>
  );
}