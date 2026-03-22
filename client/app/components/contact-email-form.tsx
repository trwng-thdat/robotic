'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function ContactEmailForm() {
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
        />
      </div>

      <div className="flex justify-end">
        <Button
          type="button"
          className="h-11 bg-white text-primary hover:bg-slate-100 px-6"
        >
          Gửi
        </Button>
      </div>
    </div>
  );
}
