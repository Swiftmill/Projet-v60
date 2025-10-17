'use server';

import { prisma } from '@/lib/prisma';
import { hash } from 'bcryptjs';
import { registerSchema } from '@/lib/validators/auth';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';

export async function registerUser(input: z.infer<typeof registerSchema>) {
  const data = registerSchema.parse(input);

  const exists = await prisma.user.findUnique({ where: { email: data.email } });
  if (exists) {
    throw new Error('Un compte existe déjà avec cet email.');
  }

  const password = await hash(data.password, 10);
  await prisma.user.create({
    data: {
      email: data.email,
      name: data.name,
      password,
      profile: {
        create: {}
      }
    }
  });

  revalidatePath('/');
}
