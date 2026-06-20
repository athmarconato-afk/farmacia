'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';

// 👇 1. Nova tipagem: agora ele espera o produto completo, não apenas o ID
interface FavoriteItem {
  id: number;
  nome: string;
  preco: number;
  imagemUrl?: string;
}

interface FavoritesContextType {
  favorites: FavoriteItem[];
  addToFavorites: (produto: FavoriteItem) => void;
  removeFromFavorites: (id: number) => void;
  isFavorite: (id: number) => boolean;
  toggleFavorite: (produto: FavoriteItem) => void;
  favoriteCount: number;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('favorites');
    if (stored) {
      try {
        setFavorites(JSON.parse(stored));
      } catch (error) {
        console.error('Erro ao carregar favoritos:', error);
      }
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('favorites', JSON.stringify(favorites));
    }
  }, [favorites, mounted]);

  // 👇 2. As funções agora lidam com o objeto do produto
  const addToFavorites = (produto: FavoriteItem) => {
    setFavorites(prev => {
      // Verifica se já não existe para não duplicar
      if (prev.some(item => item.id === produto.id)) return prev;
      return [...prev, produto];
    });
  };

  const removeFromFavorites = (id: number) => {
    setFavorites(prev => prev.filter(item => item.id !== id));
  };

  const isFavorite = (id: number) => favorites.some(item => item.id === id);

  const toggleFavorite = (produto: FavoriteItem) => {
    if (isFavorite(produto.id)) {
      removeFromFavorites(produto.id);
    } else {
      addToFavorites(produto);
    }
  };

  const favoriteCount = favorites.length;

  if (!mounted) return null;

  return (
    <FavoritesContext.Provider value={{ favorites, addToFavorites, removeFromFavorites, isFavorite, toggleFavorite, favoriteCount }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites must be used inside FavoritesProvider');
  return context;
}