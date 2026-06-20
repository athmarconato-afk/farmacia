import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, senha } = body;

    // Busca o usuário no banco
    const usuario = await prisma.user.findUnique({ where: { email } });

    // Se não achar o usuário ou a senha estiver errada, bloqueia!
    if (!usuario || !usuario.password) {
      return NextResponse.json({ message: 'E-mail ou senha inválidos.' }, { status: 401 });
    }

    const senhaCorreta = await bcrypt.compare(senha, usuario.password);

    if (!senhaCorreta) {
      return NextResponse.json({ message: 'E-mail ou senha inválidos.' }, { status: 401 });
    }

    // Login com sucesso (retorna os dados pro frontend sem a senha)
    return NextResponse.json({ 
      message: 'Login realizado', 
      user: { id: usuario.id, name: usuario.name, email: usuario.email } 
    }, { status: 200 });

  } catch (error) {
    return NextResponse.json({ message: 'Erro interno no servidor.' }, { status: 500 });
  }
}