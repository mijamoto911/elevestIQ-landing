import 'next-auth';
import 'next-auth/jwt';

declare module 'next-auth' {
  interface Session {
    user: {
      id?: string;
      name?: string | null;
      email?: string | null;
      role?: 'STARTUP' | 'INVESTOR';
    };
  }

  interface User {
    id: string;
    email: string;
    name?: string | null;
    role: 'STARTUP' | 'INVESTOR';
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id?: string;
    role?: 'STARTUP' | 'INVESTOR';
  }
}
