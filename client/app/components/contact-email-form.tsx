'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { toast } from 'sonner';

export function ContactEmailForm() {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ registeringEmail: email, phoneNumber: phone }),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => null);
        throw new Error(errorBody?.message || 'Lỗi gửi email');
      }

      toast.success('Yêu cầu tham gia Robocus đã được gửi thành công!');
      setEmail('');
      setPhone('');
    } catch (error) {
      console.error('Error submitting contact form:', error);
      const message =
        error instanceof Error ? error.message : 'Có lỗi xảy ra khi gửi email';
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm p-6 md:p-8 text-left"
    >
      <div className="space-y-5">
        {/* Email field */}
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-white/90 mb-2"
          >
            Email của bạn
          </label>
          <Input
            id="contact-email"
            type="email"
            placeholder="example@email.com"
            required
            className="h-11 bg-white text-slate-900 placeholder:text-slate-400 border-transparent focus-visible:ring-white/50"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </div>

        {/* Phone field */}
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-semibold text-white/90 mb-2"
          >
            Số điện thoại
          </label>
          <Input
            id="contact-phone"
            type="tel"
            placeholder="09xxxxxxxx"
            className="h-11 bg-white text-slate-900 placeholder:text-slate-400 border-transparent focus-visible:ring-white/50"
            value={phone}
            onChange={e => setPhone(e.target.value)}
          />
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full h-11 bg-white text-primary font-semibold hover:bg-slate-50 hover:shadow-md transition-all duration-200 disabled:opacity-60"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
              Đang gửi...
            </span>
          ) : (
            'Đăng Ký Nhận Thông Tin'
          )}
        </Button>
      </div>
    </form>
  );
}
