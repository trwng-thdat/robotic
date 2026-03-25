'use client';

import { useState } from 'react';
import { Spinner } from '@/components/ui/spinner';
import { toast } from 'sonner';

const Page = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error('Vui lòng nhập username hoặc mật khẩu.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success('Đăng nhập thành công!');
        window.location.href = '/admin';
      } else {
        toast.error(data.message || 'Đăng nhập thất bại. Vui lòng thử lại.');
      }
    } catch (error) {
      toast.error('Lỗi kết nối. Vui lòng kiểm tra server.');
      console.error('Login error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(1200px_600px_at_10%_-10%,#ffe3c0,transparent),radial-gradient(1000px_500px_at_90%_-20%,#c7f1ff,transparent),linear-gradient(180deg,#f8f5f0_0%,#f1efe8_100%)]">
      <div className="mx-auto flex min-h-screen max-w-md items-center px-6 py-16">
        <div className="w-full rounded-3xl border border-black/10 bg-white/80 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.18)] backdrop-blur">
          <h1 className="text-2xl font-semibold text-neutral-900">Login</h1>
          <p className="mt-2 text-sm text-neutral-500">
            Enter your email and password to continue.
          </p>
          <form className="mt-6 flex flex-col gap-5" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="email"
                className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500"
              >
                Email/User name
              </label>
              <input
                id="email"
                type="text"
                name="email"
                placeholder="you@example.com"
                autoComplete="email"
                disabled={isSubmitting}
                className="mt-3 w-full rounded-2xl border border-black/10 bg-neutral-50 px-4 py-3 text-base text-neutral-900 outline-none transition focus:border-black/30 focus:bg-white focus:ring-4 focus:ring-amber-100"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                name="password"
                placeholder="••••••••"
                autoComplete="current-password"
                disabled={isSubmitting}
                className="mt-3 w-full rounded-2xl border border-black/10 bg-neutral-50 px-4 py-3 text-base text-neutral-900 outline-none transition focus:border-black/30 focus:bg-white focus:ring-4 focus:ring-amber-100"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-neutral-900 px-6 py-3 text-base font-semibold text-white shadow-[0_18px_40px_rgba(0,0,0,0.25)] transition hover:-translate-y-0.5 hover:bg-black disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <Spinner className="h-4 w-4" />
                  Signing in...
                </>
              ) : (
                'Sign in'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Page;
