'use client';

import { useState } from 'react';
import { signIn, useSession } from '@/lib/auth-client';

export default function LoginPage() {
  const { isPending } = useSession();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const { error } = await signIn.username({
      username,
      password,
      callbackURL: '/admin',
    });

    if (error) {
      setError('Sai tên đăng nhập hoặc mật khẩu');
      return;
    }
  }

  return (
    <main className="mx-auto flex max-w-sm flex-col gap-4 px-4 py-16">
      <h1 className="text-2xl font-bold">Đăng nhập quản trị</h1>
      <form onSubmit={onSubmit} className="flex flex-col gap-3">
        <input
          className="rounded-lg border border-neutral-700 bg-neutral-900 p-3"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Tên đăng nhập"
          autoComplete="username"
          required
        />
        <input
          type="password"
          className="rounded-lg border border-neutral-700 bg-neutral-900 p-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Mật khẩu"
          autoComplete="current-password"
          required
        />
        {error && (
          <p role="alert" className="text-sm text-red-400">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-cyan-400 p-3 font-bold text-neutral-950"
        >
          {isPending ? 'Đang đăng nhập...' : 'Đăng nhập'}
        </button>
      </form>
    </main>
  );
}
