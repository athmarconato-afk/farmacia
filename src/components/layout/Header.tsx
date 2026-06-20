'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation'; // <-- Importante para saber a página atual
import { ShoppingCart, Heart, User as UserIcon, LogOut, Settings, Menu, X, Cross } from 'lucide-react';
import { useCart } from '@/src/contexts/CartContext';
import { useFavorites } from '@/src/contexts/FavoritesContext';
import { useAuth } from '@/src/contexts/AuthContext';

export default function Header() {
  const pathname = usePathname(); // Pega a rota atual
  
  const { cartItems } = useCart();
  const { favorites } = useFavorites();
  const { user, openModal, logout } = useAuth();
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Calcula o total de itens no carrinho
  const totalCartItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // 👇 FUNÇÃO MÁGICA: Controla o deslize suave e evita o erro 404
  const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    // Só assumimos o controle manual se JÁ estivermos na página inicial
    if (pathname === '/') {
      e.preventDefault(); // Impede o Next.js de tentar carregar uma nova rota
      
      if (targetId === 'inicio') {
        // Se for Início, vai para o topo da página
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        // Se for produto/categoria, procura o ID e desliza até ele
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
      setIsMobileMenuOpen(false); // Fecha o menu mobile se estiver aberto
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-md">
              <Cross size={24} className="text-white" />
            </div>
            <span className="font-extrabold text-2xl tracking-tight text-slate-900 hidden sm:block">
              Pharma<span className="text-red-600">Express</span>
            </span>
          </Link>

          {/* Navegação Desktop - COM SCROLL MANUAL */}
          <nav className="hidden md:flex items-center gap-8">
            <Link 
              href="/" 
              onClick={(e) => handleNavigation(e, 'inicio')} 
              className="text-slate-600 hover:text-red-600 font-medium transition-colors"
            >
              Início
            </Link>
            <Link 
              href="/#produtos" 
              onClick={(e) => handleNavigation(e, 'produtos')} 
              className="text-slate-600 hover:text-red-600 font-medium transition-colors"
            >
              Produtos
            </Link>
            <Link 
              href="/#categorias" 
              onClick={(e) => handleNavigation(e, 'categorias')} 
              className="text-slate-600 hover:text-red-600 font-medium transition-colors"
            >
              Categorias
            </Link>
          </nav>

          {/* Ícones de Ação e Usuário */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Ícone de Usuário / Auth */}
            <div className="relative">
              {user ? (
                <div className="relative group">
                  <button 
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center gap-2 p-2 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all focus:ring-2 focus:ring-red-500 focus:outline-none"
                  >
                    <div className="w-9 h-9 bg-teal-600 text-white rounded-full flex items-center justify-center font-bold shadow-sm">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-sm font-bold text-slate-700 hidden lg:block">
                      Olá, {user.name.split(' ')[0]}
                    </span>
                  </button>

                  {/* Menu Dropdown do Usuário */}
                  {isDropdownOpen && (
                    <>
                      <div 
                        className="fixed inset-0 z-40" 
                        onClick={() => setIsDropdownOpen(false)}
                      ></div>
                      <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 animate-fade-in">
                        <div className="px-4 py-3 border-b border-slate-100 mb-2">
                          <p className="text-sm font-bold text-slate-900">{user.name}</p>
                          <p className="text-xs text-slate-500 truncate">{user.email}</p>
                        </div>
                        <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-3 transition-colors">
                          <Settings size={18} className="text-slate-400" /> Administrar Conta
                        </button>
                        <button 
                          onClick={() => {
                            logout();
                            setIsDropdownOpen(false);
                          }} 
                          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-3 transition-colors"
                        >
                          <LogOut size={18} /> Sair
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <button 
                  onClick={openModal} 
                  className="flex items-center gap-2 p-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all font-medium border border-transparent hover:border-red-100"
                >
                  <UserIcon size={24} />
                  <span className="hidden sm:block text-sm">Entrar / Cadastrar</span>
                </button>
              )}
            </div>

            {/* Divisor */}
            <div className="hidden sm:block w-px h-8 bg-slate-200 mx-1"></div>

            {/* Favoritos */}
            <Link 
              href="/favoritos" 
              className="relative p-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all border border-transparent hover:border-red-100 flex items-center justify-center"
            >
              <Heart size={24} className={favorites.length > 0 ? "fill-red-600 text-red-600" : ""} />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                  {favorites.length}
                </span>
              )}
            </Link>

            {/* Carrinho */}
            <Link 
              href="/carrinho" 
              className="relative p-2 text-slate-600 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-all border border-transparent hover:border-teal-100 flex items-center justify-center"
            >
              <ShoppingCart size={24} />
              {totalCartItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-teal-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                  {totalCartItems}
                </span>
              )}
            </Link>

            {/* Botão Menu Mobile */}
            <button 
              className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg ml-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

          </div>
        </div>
      </div>

      {/* Menu Mobile Expandido - COM SCROLL MANUAL */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 animate-fade-in">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <Link 
              href="/" 
              onClick={(e) => handleNavigation(e, 'inicio')} 
              className="block px-4 py-3 text-base font-medium text-slate-900 hover:bg-slate-50 rounded-lg"
            >
              Início
            </Link>
            <Link 
              href="/#produtos" 
              onClick={(e) => handleNavigation(e, 'produtos')} 
              className="block px-4 py-3 text-base font-medium text-slate-900 hover:bg-slate-50 rounded-lg"
            >
              Produtos
            </Link>
            <Link 
              href="/#categorias" 
              onClick={(e) => handleNavigation(e, 'categorias')} 
              className="block px-4 py-3 text-base font-medium text-slate-900 hover:bg-slate-50 rounded-lg"
            >
              Categorias
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}