'use client';

import { CartProvider } from '@/src/contexts/CartContext';
import { FavoritesProvider } from '@/src/contexts/FavoritesContext';
import { AuthProvider } from '@/src/contexts/AuthContext'; // <-- NOVO IMPORT AQUI

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    // O AuthProvider agora "abraça" toda a sua aplicação
    <AuthProvider>
      <CartProvider>
        <FavoritesProvider>
          {children}
        </FavoritesProvider>
      </CartProvider>
    </AuthProvider>
  );
}