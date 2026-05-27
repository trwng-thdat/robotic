'use client';

import { AdminSidebar } from '@/app/components/admin-sidebar';
import TinyMCE from '@/app/components/news/TinyMCE';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, FileText, FileUp, Loader2, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { toast } from 'sonner';

interface TableItem {
  id: string;
  name: string;
  html: string;
  pdf_url: string | null;
}

export default function EditTablePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [table, setTable] = useState<TableItem | null>(null);
  const [name, setName] = useState('A');
  const [html, setHtml] = useState('');
  const [pdf, setPdf] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isRemovingPdf, setIsRemovingPdf] = useState(false);
  const [isUploadingPdf, setIsUploadingPdf] = useState(false);
  const editorItem = useMemo(
    () => (table ? ({ html_content: table.html } as any) : null),
    [table?.id],
  );

  useEffect(() => {
    const loadTable = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(`/api/tables/${params.id}`);
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || 'Failed to load table');
        }

        setTable(data);
        setName(data.name);
        setHtml(data.html);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Failed to load table';
        toast.error(message);
        router.push('/admin/tables');
      } finally {
        setIsLoading(false);
      }
    };

    loadTable();
  }, [params.id, router]);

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

  const validateContent = () => {
    const normalizedName = name.trim().toUpperCase();

    if (!['A', 'B', 'C'].includes(normalizedName)) {
      toast.error('Bảng phải là A, B hoặc C');
      return null;
    }

    if (!html.trim()) {
      toast.error('HTML content is required');
      return null;
    }

    return { name: normalizedName, html };
  };

  const handleSave = async () => {
    const payload = validateContent();

    if (!payload) {
      return;
    }

    try {
      setIsSaving(true);
      const res = await fetch(`/api/tables/${params.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Update table failed');
      }

      setTable(data);
      setName(data.name);
      setHtml(data.html);
      toast.success('Table updated');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Update table failed';
      toast.error(message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleRemovePdf = async () => {
    if (!confirm('Remove this PDF?')) {
      return;
    }

    try {
      setIsRemovingPdf(true);
      const res = await fetch(`/api/tables/${params.id}/pdf`, {
        method: 'DELETE',
      });
      const data = await res.json();

      if (!data.success) {
        throw new Error(data.message || 'Remove PDF failed');
      }

      setTable(data.data);
      setPdf(null);
      toast.success('PDF removed');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Remove PDF failed';
      toast.error(message);
    } finally {
      setIsRemovingPdf(false);
    }
  };

  const handleUploadPdf = async () => {
    const payload = validateContent();

    if (!payload) {
      return;
    }

    if (!pdf) {
      toast.error('PDF file is required');
      return;
    }

    const formData = new FormData();
    formData.append('name', payload.name);
    formData.append('html', payload.html);
    formData.append('pdf', pdf);

    try {
      setIsUploadingPdf(true);
      const res = await fetch(`/api/tables/${params.id}/pdf`, {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();

      if (!data.success) {
        throw new Error(data.message || 'PDF upload failed');
      }

      setTable(data.data);
      setName(data.data.name);
      setHtml(data.data.html);
      setPdf(null);

      if (inputRef.current) {
        inputRef.current.value = '';
      }

      toast.success('PDF uploaded and content updated');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'PDF upload failed';
      toast.error(message);
    } finally {
      setIsUploadingPdf(false);
    }
  };

  if (isLoading || !table) {
    return (
      <div className="flex min-h-screen bg-background">
        <AdminSidebar />
        <main className="flex-1 md:ml-64 p-4 md:p-8">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading table...
          </div>
        </main>
      </div>
    );
  }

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
              <h1 className="text-3xl font-bold">Edit table</h1>
              <p className="text-muted-foreground text-sm mt-2">
                Update the table name and HTML content.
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
                  className="mt-3 h-11 w-full cursor-pointer rounded-md border bg-background px-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  <option value="A">Bảng A</option>
                  <option value="B">Bảng B</option>
                  <option value="C">Bảng C</option>
                </select>
              </Card>

              <Card className="p-5">
                <label className="text-sm font-semibold">PDF file</label>
                {table.pdf_url ? (
                  <div className="mt-3 space-y-3">
                    <a
                      href={table.pdf_url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded-md border bg-muted/30 px-3 py-2 text-sm text-primary hover:underline"
                    >
                      <FileText className="h-4 w-4" />
                      View current PDF
                    </a>
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full"
                      disabled={isRemovingPdf}
                      onClick={handleRemovePdf}
                    >
                      {isRemovingPdf ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                      Remove PDF
                    </Button>
                  </div>
                ) : (
                  <div className="mt-3 space-y-3">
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
                      className="flex min-h-32 w-full flex-col items-center justify-center gap-3 rounded-lg border border-dashed bg-muted/30 p-4 text-center transition-colors hover:border-primary hover:bg-muted/50"
                    >
                      <FileUp className="h-8 w-8 text-primary" />
                      <span className="text-sm font-medium">
                        {pdf ? pdf.name : 'Choose PDF'}
                      </span>
                    </button>
                    <Button
                      type="button"
                      className="w-full"
                      disabled={isUploadingPdf}
                      onClick={handleUploadPdf}
                    >
                      {isUploadingPdf ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <FileUp className="h-4 w-4" />
                      )}
                      Upload PDF and update content
                    </Button>
                  </div>
                )}
              </Card>
            </div>

            <div>
              <TinyMCE newsItem={editorItem} onChange={setHtml} />

              <div className="mt-6 flex gap-3">
                <Button onClick={handleSave} disabled={isSaving}>
                  {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  Save changes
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
