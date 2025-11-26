// src/app/api/register/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

export const runtime = 'nodejs';

// ✅ Валідаційна схема Zod
const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  name: z.string().optional(),
  role: z.enum(['STARTUP', 'INVESTOR']),
});

// ✅ Тайпґард для Prisma унікальної помилки
function isPrismaP2002(err: unknown): err is { code: 'P2002' } {
  return (
    typeof err === 'object' &&
    err !== null &&
    'code' in err &&
    (err as { code?: string }).code === 'P2002'
  );
}

export async function POST(req: Request) {
  try {
    // 1️⃣ Зчитуємо та перевіряємо тіло запиту
    const body = await req.json();
    const data = schema.parse(body);

    // 2️⃣ Перевіряємо, чи користувач уже існує
    const exist = await prisma.user.findUnique({
      where: { email: data.email },
    });
    if (exist) {
      return NextResponse.json(
        { error: 'Email already in use' },
        { status: 409 },
      );
    }

    // 3️⃣ Хешуємо пароль
    const hash = await bcrypt.hash(data.password, 10);

    // 4️⃣ Створюємо користувача
    const user = await prisma.user.create({
      data: {
        email: data.email,
        password: hash,
        name: data.name,
        role: data.role,
      },
      select: { id: true, email: true, role: true, name: true },
    });

    // 5️⃣ Успішна відповідь
    return NextResponse.json({ user }, { status: 201 });
  } catch (err: unknown) {
    // ❌ Валідація Zod
    if (err instanceof z.ZodError) {
      const msg = err.issues.map((i) => i.message).join(', ');
      return NextResponse.json({ error: msg }, { status: 400 });
    }

    // ❌ Унікальний email у Prisma
    if (isPrismaP2002(err)) {
      return NextResponse.json(
        { error: 'Email already in use' },
        { status: 409 },
      );
    }

    // ❌ Інші помилки
    const msg = err instanceof Error ? err.message : 'Invalid input';
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
