'use client';

import { useCart } from '@/src/contexts/CartContext';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';

export default function CarrinhoPage() {
  const { cartItems, cartTotal, clearCart, addToCart, removeFromCart, updateQuantity } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-red-600"></div>
      </div>
    );
  }

  const formatCurrency = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  // Regra de negócio: Frete grátis acima de R$ 150
  const valorFrete = cartTotal > 150 ? 0 : 15.90;
  const valorTotalFinal = cartTotal + (cartItems.length > 0 ? valorFrete : 0);
  const faltaParaFreteGratis = 150 - cartTotal;

  // ==== NOVA FUNÇÃO: Finalizar compra pelo WhatsApp ====
  const finalizarCompraWhatsApp = () => {
    if (cartItems.length === 0) return;

    // 1. Monta a lista de itens
    const itensTexto = cartItems.map((item) => 
      `- ${item.quantity}x ${item.name} (${formatCurrency(item.price)})`
    ).join('\n');

    // 2. Define o texto do frete
    const freteTexto = valorFrete === 0 ? 'Grátis' : formatCurrency(valorFrete);

    // 3. Monta a mensagem completa
    const mensagem = `Olá! Gostaria de finalizar o seguinte pedido:\n\n*Resumo do Pedido:*\n${itensTexto}\n\n*Subtotal:* ${formatCurrency(cartTotal)}\n*Frete:* ${freteTexto}\n*Total a pagar:* *${formatCurrency(valorTotalFinal)}*\n\nComo podemos prosseguir com o pagamento e a entrega?`;

    // 4. Cria o link e abre o WhatsApp
    const numeroWhatsApp = "5518991073283"; // Seu número
    const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;
    
    window.open(urlWhatsApp, '_blank');
  };

  return (
    <section className="w-full py-12 md:py-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-8 flex items-center gap-3">
          <ShoppingBag className="text-red-600" size={36} />
          Carrinho de Compras
        </h1>
        
        {cartItems.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <ShoppingBag className="mx-auto h-20 w-20 text-slate-300 mb-6" />
            <h2 className="text-2xl font-bold text-slate-700 mb-3">Seu carrinho está vazio</h2>
            <p className="text-lg text-slate-500 mb-8">Adicione medicamentos e produtos de saúde para continuar.</p>
            <Link href="/" className="inline-flex items-center px-8 py-4 text-lg font-bold rounded-xl text-white bg-red-600 hover:bg-red-700 transition shadow-lg hover:-translate-y-1">
              Voltar para a Vitrine
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Lista de Produtos (Esquerda) */}
            <div className="lg:col-span-2 space-y-4">
              {/* Barra de Progresso do Frete */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                {faltaParaFreteGratis > 0 ? (
                  <p className="text-sm font-medium text-slate-700 mb-2">
                    Faltam <span className="text-red-600 font-bold">{formatCurrency(faltaParaFreteGratis)}</span> para ter <span className="text-teal-600 font-bold">Frete Grátis!</span>
                  </p>
                ) : (
                  <p className="text-sm font-bold text-teal-600 mb-2 flex items-center gap-1">
                    <ShieldCheck size={18} /> Parabéns! Você ganhou Frete Grátis.
                  </p>
                )}
                <div className="w-full bg-slate-100 rounded-full h-2.5">
                  <div 
                    className={`h-2.5 rounded-full transition-all duration-500 ${faltaParaFreteGratis <= 0 ? 'bg-teal-500' : 'bg-red-500'}`} 
                    style={{ width: `${Math.min((cartTotal / 150) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>

              {/* Itens do Carrinho */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="divide-y divide-slate-100">
                  {cartItems.map((item: any) => (
                    <div key={item.id} className="flex flex-col sm:flex-row items-center gap-6 p-6">
                      <div className="w-24 h-24 bg-slate-50 rounded-lg flex-shrink-0 flex items-center justify-center p-2 border border-slate-100 relative">
                        
                        {/* 👇 MODIFICADO AQUI: Agora a imagem é dinâmica com fallback 👇 */}
                        <Image 
                          src={item.imagemUrl || item.imageUrl || item.image || "/images/products-showcase.svg"} 
                          alt={item.name} 
                          width={80} 
                          height={80} 
                          className="object-contain max-h-full max-w-full" 
                        />
                        
                      </div>
                      
                      <div className="flex-1 text-center sm:text-left">
                        <h2 className="font-bold text-lg text-slate-900">{item.name}</h2>
                        <p className="text-sm text-slate-500 mt-1">{formatCurrency(item.price)} / unidade</p>
                      </div>
                      
                      <div className="flex items-center gap-6">
                        <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50 p-1">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 text-slate-500 hover:text-red-600 transition">
                            <Minus size={16} />
                          </button>
                          <span className="w-10 text-center text-slate-900 font-bold">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 text-slate-500 hover:text-teal-600 transition">
                            <Plus size={16} />
                          </button>
                        </div>
                        <div className="text-right w-24">
                          <p className="text-red-600 font-bold text-lg">{formatCurrency(item.price * item.quantity)}</p>
                        </div>
                      </div>

                      <button onClick={() => removeFromCart(item.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-full transition" title="Remover item">
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="bg-slate-50 p-4 border-t border-slate-100 flex justify-between items-center">
                  <button onClick={clearCart} className="text-sm text-slate-500 hover:text-red-600 font-medium flex items-center gap-1 transition">
                    <Trash2 size={16} /> Esvaziar carrinho
                  </button>
                  <Link href="/" className="text-sm font-bold text-slate-700 hover:text-red-600 transition">
                    Continuar comprando →
                  </Link>
                </div>
              </div>
            </div>

            {/* Resumo do Pedido (Direita) */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl border border-slate-200 shadow-lg p-6 sticky top-24">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Resumo do Pedido</h3>
                
                <div className="space-y-4 mb-6 text-slate-600">
                  <div className="flex justify-between">
                    <span>Subtotal ({cartItems.length} itens)</span>
                    <span className="font-medium text-slate-900">{formatCurrency(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Frete</span>
                    {valorFrete === 0 ? (
                      <span className="font-bold text-teal-600">Grátis</span>
                    ) : (
                      <span className="font-medium text-slate-900">{formatCurrency(valorFrete)}</span>
                    )}
                  </div>
                </div>
                
                <div className="border-t border-slate-200 pt-4 mb-8">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-slate-900">Total</span>
                    <span className="text-3xl font-black text-red-600">{formatCurrency(valorTotalFinal)}</span>
                  </div>
                  <p className="text-xs text-slate-500 text-right mt-1">Em até 3x sem juros</p>
                </div>

                <button
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-green-600 text-white font-bold text-lg rounded-xl hover:bg-green-700 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                  onClick={finalizarCompraWhatsApp}
                >
                  Finalizar Compra <ArrowRight size={20} />
                </button>
                
                <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
                  <ShieldCheck size={16} className="text-teal-600" />
                  Ambiente 100% seguro e criptografado
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </section>
  );
}