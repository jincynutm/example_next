'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  Shield,
  AlertCircle,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Check,
  LogIn,
  Loader2,
} from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('eve.holt@reqres.in');
  const [password, setPassword] = useState('pistol');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const isEmailValid = useMemo(() => {
    if (!email) return true;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }, [email]);

  const canSubmit = !!email && !!password && isEmailValid && !loading;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    setLoading(true);
    setError('');

    try {
      const response = await fetch('https://reqres.in/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': 'reqres-free-v1',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        router.push('/users');
      } else {
        setError(data.error || 'Invalid credentials');
      }
    } catch {
      setError('Network error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-dvh overflow-hidden bg-gradient-to-br from-indigo-200 via-violet-800 to-fuchsia-200">
      {/* <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-black/10 blur-3xl" />
      </div> */}

      <div className="relative flex min-h-dvh items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="group rounded-2xl border border-white/20 bg-white/80 p-8 shadow-2xl backdrop-blur-xl transition hover:border-white/30">
            {/* Header */}
            <div className="mb-8 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md">
                <Shield className="h-7 w-7" aria-hidden />
              </div>
              <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
                Sign in
              </h1>
            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="mb-6 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 flex-none text-red-500" aria-hidden />
                <span>{error}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-gray-700">
                  Email
                </label>
                <div
                  className={[
                    'group/input relative flex items-center rounded-xl border bg-white shadow-sm',
                    isEmailValid ? 'border-gray-200 focus-within:border-indigo-400' : 'border-red-300',
                    'focus-within:ring-4 focus-within:ring-indigo-100 transition',
                  ].join(' ')}
                >
                  <span className="pl-3 text-gray-400">
                    <Mail className="h-5 w-5" aria-hidden />
                  </span>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    inputMode="email"
                    className="w-full rounded-xl border-0 bg-transparent px-3 py-3 text-gray-900 placeholder-gray-400 outline-none"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={!isEmailValid}
                    aria-describedby={!isEmailValid ? 'email-error' : undefined}
                  />
                  {email && isEmailValid && (
                    <span className="pr-3 text-emerald-500">
                      <Check className="h-5 w-5" aria-hidden />
                    </span>
                  )}
                </div>
                {!isEmailValid && (
                  <p id="email-error" className="mt-1.5 text-xs text-red-600">
                    Invalid email format
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-gray-700">
                  Password
                </label>
                <div className="relative flex items-center rounded-xl border border-gray-200 bg-white shadow-sm focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-100 transition">
                  <span className="pl-3 text-gray-400">
                    <Lock className="h-5 w-5" aria-hidden />
                  </span>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    className="w-full rounded-xl border-0 bg-transparent px-3 py-3 text-gray-900 placeholder-gray-400 outline-none"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="group pr-3 text-gray-400 transition hover:text-gray-600 focus:outline-none"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" aria-hidden />
                    ) : (
                      <Eye className="h-5 w-5" aria-hidden />
                    )}
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between">
                <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-gray-600">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  onClick={() => router.push('/register')}
                  className="text-sm font-medium text-indigo-700 underline underline-offset-4 hover:text-indigo-800"
                >
                  Don&apos;t have an account? Sign up
                </button>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={!canSubmit}
                className={[
                  'relative inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-lg transition',
                  canSubmit
                    ? 'bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300'
                    : 'bg-indigo-400 cursor-not-allowed opacity-70',
                ].join(' ')}
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                    Signing in...
                  </>
                ) : (
                  <>
                    <LogIn className="h-5 w-5" aria-hidden />
                    Sign in
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
