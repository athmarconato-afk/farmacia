import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nome, telefone, email, senha } = body;

    // Verifica se o usuário já existe no banco
    const usuarioExiste = await prisma.user.findUnique({ where: { email } });
    
    if (usuarioExiste) {
      return NextResponse.json({ message: 'Este e-mail já está em uso.' }, { status: 400 });
    }

    // Criptografa a senha
    const senhaHash = await bcrypt.hash(senha, 10);

    // Salva no banco
    const novoUsuario = await prisma.user.create({
      data: {
        name: nome,
        email: email,
        password: senhaHash,
        phone: telefone 
      }
    });

    return NextResponse.json({ message: 'Usuário criado com sucesso!' }, { status: 201 });

  } catch (error) {
    // 👇 ESTA É A LINHA MÁGICA QUE VAI NOS DIZER O QUE ESTÁ ACONTECENDO 👇
    console.error("🔥 ERRO FATAL NO CADASTRO:", error); 
    
    return NextResponse.json({ message: 'Erro interno no servidor.' }, { status: 500 });
  }
}