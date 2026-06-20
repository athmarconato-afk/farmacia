'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isModalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  login: (userData: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Verifica se já existe um usuário salvo ao carregar a página
  useEffect(() => {
    const storedUser = localStorage.getItem('@FarmaciaApp:user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const login = (userData: User) => {
    setUser(userData);
    localStorage.setItem('@FarmaciaApp:user', JSON.stringify(userData));
    closeModal();
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('@FarmaciaApp:user');
  };

  return (
    <AuthContext.Provider value={{ user, isModalOpen, openModal, closeModal, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  return context;
}