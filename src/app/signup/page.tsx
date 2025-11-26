'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Button from '@/components/Button/Button';

type ErrorResponse = { error: string };
const hasErrorString = (x: unknown): x is ErrorResponse =>
  typeof x === 'object' &&
  x !== null &&
  'error' in x &&
  typeof (x as Record<string, unknown>).error === 'string';

export default function SignUpPage() {
  const router = useRouter();
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;
    setErr(null);
    setLoading(true);

    try {
      const f = new FormData(e.currentTarget);
      const role = String(f.get('role')) === 'startup' ? 'STARTUP' : 'INVESTOR';

      const payload = {
        name: String(f.get('name') || ''),
        email: String(f.get('email') || ''),
        password: String(f.get('password') || ''),
        role: role as 'STARTUP' | 'INVESTOR',
      };

      // 1) реєстрація
      const r = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!r.ok) {
        let msg = 'Registration failed';
        try {
          const j: unknown = await r.json();
          if (hasErrorString(j)) msg = j.error;
        } catch {}
        throw new Error(msg);
      }

      // 2) логін без редіректу
      const res = await signIn('credentials', {
        email: payload.email,
        password: payload.password,
        redirect: false,
      });

      if (!res || res.error) {
        throw new Error('Invalid email or password');
      }

      // 3) редірект за роллю
      router.push(role === 'STARTUP' ? '/startup' : '/investor');
    } catch (e: unknown) {
      const msg =
        e instanceof Error
          ? e.message
          : typeof e === 'string'
            ? e
            : 'Something went wrong';
      setErr(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="text-2xl font-semibold mb-4">Create account</h1>
      <form
        onSubmit={onSubmit}
        className="space-y-4"
        noValidate
        aria-busy={loading}
      >
        <div>
          <label className="block mb-1" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div>
          <label className="block mb-1" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div>
          <label className="block mb-1" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <fieldset className="space-y-2">
          <legend className="font-medium">Role</legend>
          <label className="flex items-center gap-2">
            <input type="radio" name="role" value="startup" defaultChecked />
            {''}
            Startup
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" name="role" value="investor" /> Investor
          </label>
        </fieldset>

        {err && <p className="text-red-600">{err}</p>}

        <Button
          type="submit"
          size="lg"
          disabled={loading}
          className="w-full rounded px-4 py-2 border"
        >
          {loading ? 'Creating...' : 'Sign up'}
        </Button>
      </form>
    </main>
  );
}
