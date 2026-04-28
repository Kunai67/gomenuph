'use client';

import { useState } from 'react';
import { createClient } from '@/app/lib/supabase/client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import ThemeToggle from '@/app/components/ThemeToggle';
import { Eye, EyeOff, Check, X } from 'lucide-react';
import BrandLogo from '@/app/components/BrandLogo';
import { validatePassword } from '@/app/lib/password-validation';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const validation = validatePassword(password);
    if (!validation.isValid) {
      setError(validation.errors.join('. '));
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      setSuccess(true);
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4 font-sans dark:bg-zinc-900">
        <div className="absolute right-4 top-4">
          <ThemeToggle />
        </div>
        
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/20">
                <svg className="h-6 w-6 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">Check your email</h2>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                We&apos;ve sent you a confirmation link to <strong>{email}</strong>. Click the link to verify your account.
              </p>
              <Link
                href="/auth/login"
                className="mt-6 inline-block text-sm font-medium text-zinc-900 hover:underline dark:text-zinc-100"
              >
                Back to login
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4 font-sans dark:bg-zinc-900">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>
      
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <BrandLogo size="xl" />
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">Create an account</h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Start managing your digital menu</p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
          <form onSubmit={handleSignup} className="space-y-4">
            {error && (
              <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-900/20 dark:text-red-400">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={8}
                  className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 pr-10 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setShowPassword(!showPassword);
                  }}
                  onMouseDown={(e) => e.preventDefault()}
                  onTouchStart={(e) => e.preventDefault()}
                  tabIndex={-1}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 cursor-pointer touch-none select-none"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <div className="mt-2 space-y-1 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div
                    className={`flex items-center gap-1 ${password.length >= 8 ? "text-green-600 dark:text-green-400" : "text-zinc-500 dark:text-zinc-400"}`}
                  >
                    {password.length >= 8 ? (
                      <Check size={12} />
                    ) : (
                      <X size={12} />
                    )}
                    <span>At least 8 characters</span>
                  </div>
                  <div
                    className={`flex items-center gap-1 ${/[A-Z]/.test(password) ? "text-green-600 dark:text-green-400" : "text-zinc-500 dark:text-zinc-400"}`}
                  >
                    {/[A-Z]/.test(password) ? (
                      <Check size={12} />
                    ) : (
                      <X size={12} />
                    )}
                    <span>One uppercase letter</span>
                  </div>
                  <div
                    className={`flex items-center gap-1 ${/[a-z]/.test(password) ? "text-green-600 dark:text-green-400" : "text-zinc-500 dark:text-zinc-400"}`}
                  >
                    {/[a-z]/.test(password) ? (
                      <Check size={12} />
                    ) : (
                      <X size={12} />
                    )}
                    <span>One lowercase letter</span>
                  </div>
                  <div
                    className={`flex items-center gap-1 ${/[0-9]/.test(password) ? "text-green-600 dark:text-green-400" : "text-zinc-500 dark:text-zinc-400"}`}
                  >
                    {/[0-9]/.test(password) ? (
                      <Check size={12} />
                    ) : (
                      <X size={12} />
                    )}
                    <span>One number</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-(--brand-green) px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[--brand-green-dark] disabled:opacity-50"
            >
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-zinc-600 dark:text-zinc-400">
            Already have an account?{' '}
            <Link href="/auth/login" className="font-medium text-(--brand-green) hover:underline">
              Sign in
            </Link>
          </div>
        </div>

        <div className="mt-4 text-center">
          <Link href="/" className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
