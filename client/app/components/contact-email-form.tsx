'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { toast } from 'sonner';

export function ContactEmailForm() {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, phone }),
      });
      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        throw new Error(data?.message || 'Submit failed');
      }

      toast.success('Register request submitted successfully');
      setEmail('');
      setPhone('');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Failed to submit request';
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
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-white/90 mb-2"
          >
            Email
          </label>
          <Input
            id="contact-email"
            type="email"
            placeholder="example@email.com"
            required
            className="h-11 bg-white text-slate-900 placeholder:text-slate-400 border-transparent focus-visible:ring-white/50"
            value={email}
            onChange={event => setEmail(event.target.value)}
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-semibold text-white/90 mb-2"
          >
            Phone number
          </label>
          <Input
            id="contact-phone"
            type="tel"
            placeholder="09xxxxxxxx"
            required
            className="h-11 bg-white text-slate-900 placeholder:text-slate-400 border-transparent focus-visible:ring-white/50"
            value={phone}
            onChange={event => setPhone(event.target.value)}
          />
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full h-11 bg-white text-primary font-semibold hover:bg-slate-50 hover:shadow-md transition-all duration-200 disabled:opacity-60"
        >
          {isLoading ? 'Submitting...' : 'Register'}
        </Button>
      </div>
    </form>
  );
}
