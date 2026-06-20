'use client';
import { useState } from 'react';
import { useAuth } from '@/src/contexts/AuthContext';
import { X, Mail, Lock, User, Phone, Eye, EyeOff } from 'lucide-react'; // Adicionado Eye e EyeOff

export default function AuthModal() {
  const { isModalOpen, closeModal, login } = useAuth();
  const [isLoginView, setIsLoginView] = useState(true);

  // Estados para capturar o que o usuário digita
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    senha: '',
    confirmaSenha: ''
  });

  // Estados para o olhinho da senha
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Estados de erro e carregamento
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isModalOpen) return null;

  // Atualiza os dados conforme o usuário digita
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // 1. VERIFICAÇÃO DE SENHA (Apenas no cadastro)
    if (!isLoginView && formData.senha !== formData.confirmaSenha) {
      setError('As senhas não coincidem. Tente novamente.');
      return; // Trava aqui, não vai pro banco
    }

    setIsLoading(true);

    try {
      if (isLoginView) {
        // 4. LOGIN REAL (Bloqueia dados falsos)
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: formData.email, senha: formData.senha }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'E-mail ou senha inválidos.');
        }

        // Se deu sucesso, loga no contexto e fecha o modal
        login(data.user); 
        closeModal();

      } else {
        // 3. SALVAR NO BANCO DE DADOS (Cadastro)
        const response = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            nome: formData.nome,
            telefone: formData.telefone,
            email: formData.email,
            senha: formData.senha,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Erro ao criar conta.');
        }

        alert('Conta criada com sucesso! Faça login para continuar.');
        setIsLoginView(true); // Muda para a aba de login
      }
    } catch (err: any) {
      setError(err.message); // Exibe o erro na tela
    } finally {
      setIsLoading(false);
    }
  };

  // Ajustei o padding da direita (pr-12) para o texto não ficar embaixo do ícone do olho
  const inputClasses = "w-full pl-10 pr-12 py-3 rounded-lg border border-slate-300 bg-white text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition caret-slate-900 cursor-default";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative">
        <button onClick={closeModal} className="absolute top-4 right-4 text-slate-400 hover:text-red-600 transition">
          <X size={24} />
        </button>

        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              {isLoginView ? 'Bem-vindo de volta!' : 'Crie sua conta'}
            </h2>
            <p className="text-slate-500 text-sm">
              {isLoginView ? 'Acesse sua conta para continuar' : 'Preencha os dados abaixo para começar'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Mensagem de Erro Visual */}
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-medium text-center border border-red-200">
                {error}
              </div>
            )}

            {!isLoginView && (
              <>
                <div className="relative">
                  <User className="absolute left-3 top-3 text-slate-400" size={20} />
                  <input type="text" name="nome" value={formData.nome} onChange={handleChange} placeholder="Nome Completo" required className={inputClasses} />
                </div>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 text-slate-400" size={20} />
                  <input type="tel" name="telefone" value={formData.telefone} onChange={handleChange} placeholder="Telefone (com DDD)" required className={inputClasses} />
                </div>
              </>
            )}

            <div className="relative">
              <Mail className="absolute left-3 top-3 text-slate-400" size={20} />
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="E-mail" required className={inputClasses} />
            </div>

            {/* 2. CAMPO DE SENHA COM BOTÃO DE OLHO */}
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-slate-400" size={20} />
              <input 
                type={showPassword ? "text" : "password"} 
                name="senha" value={formData.senha} onChange={handleChange} 
                placeholder="Senha" required className={inputClasses} 
              />
              <button 
                type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 transition"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* CAMPO DE CONFIRMAR SENHA COM BOTÃO DE OLHO */}
            {!isLoginView && (
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-slate-400" size={20} />
                <input 
                  type={showConfirmPassword ? "text" : "password"} 
                  name="confirmaSenha" value={formData.confirmaSenha} onChange={handleChange} 
                  placeholder="Confirme a Senha" required className={inputClasses} 
                />
                <button 
                  type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 transition"
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            )}

            <button disabled={isLoading} type="submit" className="w-full py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition shadow-md mt-6 disabled:opacity-70">
              {isLoading ? 'Aguarde...' : (isLoginView ? 'Entrar' : 'Cadastrar')}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button onClick={() => { setIsLoginView(!isLoginView); setError(''); }} className="text-sm font-medium text-slate-600 hover:text-red-600 transition">
              {isLoginView ? 'Ainda não tem conta? Cadastre-se' : 'Já tem uma conta? Faça login'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}