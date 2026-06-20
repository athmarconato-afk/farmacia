'use client';

import { useFavorites } from '@/src/contexts/FavoritesContext';
import { useCart } from '@/src/contexts/CartContext';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart, Trash2, HeartCrack } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function FavoritosPage() {
  const { favorites, toggleFavorite } = useFavorites();
  const { cartItems, addToCart } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    );
  }

  const handleAddToCart = (product: any) => {
    addToCart({
      id: Number(product.id),
      name: product.nome, // Convertendo de 'nome' do Contexto para 'name' do Carrinho
      price: product.preco,
      quantity: 1,
      imagemUrl: product.imagemUrl
    });
  };

  const isAddedToCart = (id: number | string) => cartItems.some(item => item.id === Number(id));

  return (
    <section className="w-full py-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <Heart className="text-red-600 fill-red-600" size={32} />
          <h1 className="text-4xl font-extrabold text-slate-900">Meus Favoritos</h1>
        </div>

        {favorites.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <HeartCrack className="text-slate-300 w-24 h-24 mb-6" />
            <h2 className="text-2xl font-bold text-slate-700 mb-2">Sua lista está vazia</h2>
            <p className="text-slate-500 mb-8 text-center max-w-md">
              Você ainda não favoritou nenhum medicamento ou produto. Explore nossa vitrine e salve o que precisa!
            </p>
            <Link href="/" className="px-8 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition shadow-lg">
              Explorar Produtos
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* Como o contexto já guarda os objetos completos, podemos mapear direto a lista favorites */}
            {favorites.map((product) => (
              <div key={product.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col">
                <div className="relative h-48 bg-slate-100 flex items-center justify-center overflow-hidden p-4">
                  
                  {/* Se tiver imagem no banco usa ela, senão usa o fallback */}
                  {product.imagemUrl ? (
                    <Image
                      src={product.imagemUrl}
                      alt={product.nome}
                      fill
                      className="object-contain p-4"
                    />
                  ) : (
                    <Image
                      src="/images/products-showcase.svg"
                      alt={product.nome}
                      width={200}
                      height={150}
                      className="object-contain"
                    />
                  )}
                  
                  {/* 👇 Agora passamos o objeto inteiro para o toggleFavorite remover corretamente */}
                  <button
                    onClick={() => toggleFavorite(product as any)}
                    className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md text-red-600 hover:bg-red-50 transition z-10"
                    title="Remover dos favoritos"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                
                <div className="p-5 flex flex-col flex-grow">
                  {/* Mudamos de product.name para product.nome */}
                  <h3 className="font-bold text-lg text-slate-900 mb-4 line-clamp-2">{product.nome}</h3>
                  
                  <div className="mt-auto">
                    {/* Mudamos de product.price para product.preco */}
                    <p className="text-2xl font-bold text-red-600 mb-4">
                      R$ {Number(product.preco).toFixed(2).replace('.', ',')}
                    </p>
                    
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={isAddedToCart(product.id)}
                      className={`w-full py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
                        isAddedToCart(product.id)
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default'
                          : 'bg-slate-900 text-white hover:bg-slate-800 shadow-md'
                      }`}
                    >
                      <ShoppingCart size={18} />
                      {isAddedToCart(product.id) ? 'Já no Carrinho' : 'Adicionar ao Carrinho'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}