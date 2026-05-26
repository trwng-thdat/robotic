'use client';

import { useState } from 'react';
import { Spinner } from '@/components/ui/spinner';
import { toast } from 'sonner';
import Image from 'next/image';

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
        headers: { 'Content-Type': 'application/json' },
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100 flex items-center justify-center px-4 py-16">
      {/* Decorative blobs */}
      <div className="pointer-events-none fixed top-0 right-0 w-[500px] h-[500px] bg-primary/6 rounded-full blur-3xl -translate-y-1/3" />
      <div className="pointer-events-none fixed bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-3xl translate-y-1/3" />

      <div className="relative w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-3xl border border-black/8 shadow-2xl shadow-slate-200/80 overflow-hidden">
          {/* Top accent bar */}
          <div className="h-1.5 w-full bg-gradient-to-r from-primary via-primary/70 to-secondary" />

          <div className="p-8">
            {/* Logo */}
            <div className="flex justify-center mb-8">
              <Image
                src="/images/robocus2026-logo-01.png"
                alt="ROBOCUS 2026"
                width={160}
                height={50}
                className="h-12 w-auto object-contain"
                priority
              />
            </div>

            <h1 className="text-2xl font-bold text-slate-900 text-center">Đăng nhập</h1>
            <p className="mt-1.5 text-sm text-slate-500 text-center mb-7">
              Dành cho Ban Tổ Chức ROBOCUS
            </p>

            <form className="space-y-5" onSubmit={handleSubmit}>
              {/* Email field */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2"
                >
                  Email / Tên đăng nhập
                </label>
                <input
                  id="email"
                  type="text"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  disabled={isSubmitting}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:border-primary/50 focus:bg-white focus:ring-4 focus:ring-primary/10 disabled:opacity-60"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
              </div>

              {/* Password field */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2"
                >
                  Mật khẩu
                </label>
                <input
                  id="password"
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  disabled={isSubmitting}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition-all focus:border-primary/50 focus:bg-white focus:ring-4 focus:ring-primary/10 disabled:opacity-60"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/25 hover:bg-primary/90 hover:-translate-y-0.5 hover:shadow-primary/40 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
              >
                {isSubmitting ? (
                  <>
                    <Spinner className="h-4 w-4" />
                    Đang đăng nhập...
                  </>
                ) : (
                  'Đăng nhập'
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Footer note */}
        <p className="text-center text-xs text-slate-400 mt-6">
          © 2026 ROBOCUS — CLB Robotics IoT HCMUS
        </p>
      </div>
    </div>
  );
};

export default Page;
