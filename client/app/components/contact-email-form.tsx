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
    // Xử lý gửi form ở đây

    try {
      console.log('start fetch');
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ registeringEmail: email, phoneNumber: phone }),
      });
      console.log('fetch completed');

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
    <div className="max-w-xl mx-auto rounded-2xl border border-white/30 bg-white/10 p-6 md:p-8 backdrop-blur">
      <div className="space-y-3 mb-3">
        <label
          htmlFor="contact-email"
          className="block text-left text-sm font-semibold"
        >
          Email của bạn
        </label>
        <Input
          id="contact-email"
          type="email"
          placeholder="example@email.com"
          className="h-11 bg-white text-slate-900 placeholder:text-slate-500 border-white"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
      </div>

      <div className="space-y-3 mb-4">
        <label
          htmlFor="contact-phone"
          className="block text-left text-sm font-semibold"
        >
          Số điện thoại
        </label>
        <Input
          id="contact-phone"
          type="tel"
          placeholder="09xxxxxxxx"
          className="h-11 bg-white text-slate-900 placeholder:text-slate-500 border-white"
          value={phone}
          onChange={e => setPhone(e.target.value)}
        />
      </div>

      <div className="flex justify-end">
        <Button
          type="button"
          className="h-11 bg-white text-primary hover:bg-slate-100 px-6"
          onClick={handleSubmit}
        >
          {isLoading ? 'Đang gửi...' : 'Gửi'}
        </Button>
      </div>
    </div>
  );
}
