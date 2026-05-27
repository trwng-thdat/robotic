'use client';

import { AdminSidebar } from '@/app/components/admin-sidebar';
import TinyMCE from '@/app/components/news/TinyMCE';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, FileUp, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { ChangeEvent, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export default function CreateTablePage() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState('A');
  const [html, setHtml] = useState('');
  const [pdf, setPdf] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;

    if (!file) {
      setPdf(null);
      return;
    }

    const isPdf =
      file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');

    if (!isPdf) {
      toast.error('Please choose a PDF file');
      event.target.value = '';
      setPdf(null);
      return;
    }

    setPdf(file);
  };

  const handleSubmit = async () => {
    const normalizedName = name.trim().toUpperCase();

    if (!['A', 'B', 'C'].includes(normalizedName)) {
      toast.error('Bảng phải là A, B hoặc C');
      return;
    }

    if (!html.trim()) {
      toast.error('HTML content is required');
      return;
    }

    if (!pdf) {
      toast.error('PDF file is required');
      return;
    }

    const formData = new FormData();
    formData.append('name', normalizedName);
    formData.append('html', html);
    formData.append('pdf', pdf);

    try {
      setIsSubmitting(true);
      const res = await fetch('/api/tables', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();

      if (!data.success) {
        throw new Error(data.message || 'Create table failed');
      }

      toast.success('Table created');
      router.push('/admin/tables');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Create table failed';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="max-w-5xl">
          <div className="mb-8 flex items-center gap-4">
            <Button asChild variant="outline" size="icon">
              <Link href="/admin/tables">
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Create table</h1>
              <p className="text-muted-foreground text-sm mt-2">
                Add one table letter, HTML content, and a PDF file.
              </p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
            <div className="space-y-6">
              <Card className="p-5">
                <label className="text-sm font-semibold" htmlFor="table-name">
                  Bảng
                </label>
                <select
                  id="table-name"
                  value={name}
                  onChange={event => setName(event.target.value)}
                  className="mt-3 h-11 w-full rounded-md border bg-background px-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 cursor-pointer"
                >
                  <option value="A">Bảng A</option>
                  <option value="B">Bảng B</option>
                  <option value="C">Bảng C</option>
                </select>
                <p className="mt-2 text-xs text-muted-foreground">
                  Chọn bảng đấu: A, B hoặc C.
                </p>
              </Card>

              <Card className="p-5">
                <label className="text-sm font-semibold">PDF file</label>
                <input
                  ref={inputRef}
                  type="file"
                  accept="application/pdf,.pdf"
                  className="hidden"
                  onChange={handleFileChange}
                />
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="mt-3 flex min-h-32 w-full flex-col items-center justify-center gap-3 rounded-lg border border-dashed bg-muted/30 p-4 text-center transition-colors hover:border-primary hover:bg-muted/50"
                >
                  <FileUp className="h-8 w-8 text-primary" />
                  <span className="text-sm font-medium">
                    {pdf ? pdf.name : 'Choose PDF'}
                  </span>
                </button>
              </Card>
            </div>

            <div>
              <TinyMCE newsItem={null} onChange={setHtml} />

              <div className="mt-6 flex gap-3">
                <Button onClick={handleSubmit} disabled={isSubmitting}>
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : null}
                  Create table
                </Button>
                <Button asChild variant="outline">
                  <Link href="/admin/tables">Cancel</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
