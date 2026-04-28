'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signUp } from '../../lib/auth';
import Link from 'next/link';

export default function SignupForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = signUp(email, password);
    if (!result.success) {
      setError(result.error);
      return;
    }
    router.push('/dashboard');
  }

  return (
    <div className="w-full max-w-sm bg-zinc-800 border border-zinc-700 rounded-2xl p-6 shadow-lg">
      <div className="mb-6">
        <h1 className="text-slate-100 text-2xl font-bold tracking-tight">
          Create an account
        </h1>
        <p className="text-zinc-400 text-sm mt-1">
          Start tracking your daily habits today
        </p>
      </div>

      {error && (
        <div className="mb-4 px-3 py-2.5 rounded-lg bg-red-500/10 border border-red-500/20">
          <p className="text-red-400 text-sm font-medium">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label
            htmlFor="signup-email"
            className="block text-slate-300 text-sm font-medium mb-1.5"
          >
            Email
          </label>
          <input
            id="signup-email"
            data-testid="auth-signup-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="you@example.com"
            className="w-full px-3 py-2.5 rounded-lg bg-zinc-900 border border-zinc-700 text-slate-100 text-sm placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-150"
          />
        </div>

        <div>
          <label
            htmlFor="signup-password"
            className="block text-slate-300 text-sm font-medium mb-1.5"
          >
            Password
          </label>
          <input
            id="signup-password"
            data-testid="auth-signup-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="••••••••"
            className="w-full px-3 py-2.5 rounded-lg bg-zinc-900 border border-zinc-700 text-slate-100 text-sm placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-150"
          />
        </div>

        <button
          type="submit"
          data-testid="auth-signup-submit"
          className="w-full py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white text-sm font-semibold transition-all duration-150 mt-1"
        >
          Sign Up
        </button>
      </form>

      <p className="text-zinc-500 text-sm text-center mt-5">
        Already have an account?{' '}
        <Link
          href="/login"
          className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors duration-150"
        >
          Log in
        </Link>
      </p>
    </div>
  );
}