"use client";

import { Heart, ShoppingCart, Star } from 'lucide-react';
import Image from 'next/image';
import { useCart } from '@/src/contexts/CartContext';
import { useFavorites } from '@/src/contexts/FavoritesContext';

interface ProdutoProps {
  produto: {
    id: string | number;
    nome: string;
    preco: number;
    imagemUrl?: string;
    imageUrl?: string; // Adicionado suporte para o nome em inglês vindo do banco
    image?: string;    // Adicionado por garantia
    description?: string;
    originalPrice?: number | null;
    rating?: number;
    reviews?: number;
    badge?: string;
    badgeColor?: string;
  };
}

export default function ProductCard({ produto }: ProdutoProps) {
  const { cartItems, addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();

  const produtoId = produto.id;
  const favorito = isFavorite(produtoId);
  const noCarrinho = cartItems.some(item => String(item.id) === String(produtoId));

  // 👇 FUNÇÃO AUXILIAR: Garante que a imagem tenha um caminho válido para o Next.js não quebrar
  const obterCaminhoImagem = () => {
    const img = produto.imagemUrl || produto.imageUrl || produto.image;
    if (!img) return "/images/products-showcase.svg";
    
    // Se já tiver o caminho completo com '/' ou 'http', retorna ele
    if (img.startsWith('/') || img.startsWith('http://') || img.startsWith('https://')) {
      return img;
    }
    // Se no banco estiver apenas "paracetamol.png", adiciona a pasta correta automaticamente
    return `/images2/${img}`;
  };

  const srcImagemFinal = obterCaminhoImagem();

  const handleAdicionarCarrinho = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!noCarrinho) {
      // 👇 AGORA SIM: Enviando a imagem tratada para dentro do carrinho!
      addToCart({
        id: produtoId,
        name: produto.nome,
        price: produto.preco,
        quantity: 1,
        imagemUrl: srcImagemFinal,
        imageUrl: srcImagemFinal,
        image: srcImagemFinal
      });
    }
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite({
      id: produtoId,
      nome: produto.nome,
      preco: produto.preco,
      imagemUrl: srcImagemFinal
    });
  };

  return (
    <div className="group bg-white rounded-xl border border-slate-200 overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 focus-within:ring-2 focus-within:ring-red-500 flex flex-col h-full w-full">
      
      {/* Área da Imagem */}
      <div className="relative w-full h-56 bg-slate-50 flex items-center justify-center p-6 border-b border-slate-100">
        <Image 
          src={srcImagemFinal} 
          alt={produto.nome} 
          fill 
          className="object-contain p-4 transition-transform duration-500 group-hover:scale-105" 
          sizes="(max-width: 768px) 100vw, 300px"
          priority={false}
        />

        {produto.badge && (
          <div className={`absolute top-4 left-4 ${produto.badgeColor || 'bg-red-600'} text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm z-10`}>
            {produto.badge}
          </div>
        )}
        
        <button 
          onClick={handleToggleFavorite}
          className="absolute top-4 right-4 p-2.5 bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 focus:ring-2 focus:ring-red-500 z-10 group/btn"
          title="Favoritar"
        >
          <Heart 
            size={20} 
            className={`transition-colors duration-200 ${
              favorito ? 'fill-red-600 text-red-600' : 'text-slate-400 group-hover/btn:text-red-600'
            }`}
          />
        </button>
      </div>

      {/* Conteúdo do Produto */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="font-bold text-lg text-slate-900 mb-1 group-hover:text-red-600 transition-colors duration-200 line-clamp-1">
          {produto.nome}
        </h3>
        
        <p className="text-sm text-slate-500 mb-4 flex-grow line-clamp-2">
          {produto.description || "Detalhes indisponíveis no momento."}
        </p>

        {(produto.rating || produto.reviews) ? (
          <div className="flex items-center gap-2 mb-4">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={i < Math.floor(produto.rating || 5) ? 'fill-teal-500 text-teal-500' : 'text-slate-200'}
                />
              ))}
            </div>
            <span className="text-sm font-medium text-slate-700">{produto.rating || 5.0}</span>
            <span className="text-xs text-slate-400">({produto.reviews || 0})</span>
          </div>
        ) : (
          <div className="h-6 mb-4"></div>
        )}

        {/* Área do Preço */}
        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between mb-4">
          <div className="flex flex-col">
            {produto.originalPrice && (
              <span className="text-xs text-slate-400 line-through mb-0.5">
                R$ {produto.originalPrice.toFixed(2).replace('.', ',')}
              </span>
            )}
            <span className="text-2xl font-extrabold text-red-600 leading-none">
              R$ {Number(produto.preco).toFixed(2).replace('.', ',')}
            </span>
          </div>
          
          {produto.originalPrice && (
            <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2 py-1 rounded-md">
              -{Math.round(((produto.originalPrice - produto.preco) / produto.originalPrice) * 100)}%
            </span>
          )}
        </div>

        {/* Botão Adicionar */}
        <button
          onClick={handleAdicionarCarrinho}
          disabled={noCarrinho}
          className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm transition-colors duration-200 ${
            noCarrinho 
              ? 'bg-slate-100 text-slate-400 cursor-default' 
              : 'bg-[#0B1528] text-white hover:bg-[#16294d]'
          }`}
        >
          <ShoppingCart size={18} />
          {noCarrinho ? "Já no Carrinho" : "Adicionar ao Carrinho"}
        </button>
      </div>
      
    </div>
  );
}