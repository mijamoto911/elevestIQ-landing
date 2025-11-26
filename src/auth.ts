import type { NextAuthOptions } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';

type AppUser = {
  id: string;
  email: string;
  name?: string | null;
  role: 'STARTUP' | 'INVESTOR';
};

export const authConfig: NextAuthOptions = {
  session: { strategy: 'jwt' },

  providers: [
    Credentials({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(c) {
        if (!c?.email || !c.password) return null;

        const user = await prisma.user.findUnique({
          where: { email: c.email },
        });
        if (!user) return null;

        const ok = await bcrypt.compare(c.password, user.password);
        if (!ok) return null;

        const safeUser: AppUser = {
          id: user.id,
          email: user.email,
          name: user.name ?? null,
          role: user.role,
        };
        return safeUser;
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const u = user as AppUser;
        token.id = u.id;
        token.role = u.role;
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
      }
      return session;
    },
  },
};
