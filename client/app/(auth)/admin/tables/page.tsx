'use client';

import { AdminSidebar } from '@/app/components/admin-sidebar';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Edit2, FileText, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

interface TableItem {
  id: string;
  name: string;
  html: string;
  pdf_url: string | null;
}

export default function TablesPage() {
  const [tables, setTables] = useState<TableItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const getTables = async () => {
    const res = await fetch('/api/tables');
    const data = await res.json();

    if (!data.success) {
      throw new Error(data.message || 'Failed to load tables');
    }

    setTables(data.data);
  };

  useEffect(() => {
    const loadTables = async () => {
      try {
        setIsLoading(true);
        await getTables();
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Failed to load tables';
        toast.error(message);
      } finally {
        setIsLoading(false);
      }
    };

    loadTables();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this table?')) {
      return;
    }

    try {
      setDeletingId(id);
      const res = await fetch(`/api/tables/${id}`, {
        method: 'DELETE',
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || 'Delete failed');
      }

      setTables(prev => prev.filter(table => table.id !== id));
      toast.success('Table deleted');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Delete failed';
      toast.error(message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Tables</h1>
            <p className="text-muted-foreground text-sm mt-3">
              Manage table content and PDF files.
            </p>
          </div>
          <Button asChild>
            <Link href="/admin/tables/create">
              <Plus className="h-4 w-4" />
              New table
            </Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} className="h-44 rounded-lg" />
            ))
          ) : tables.length ? (
            tables.map(table => (
              <div
                key={table.id}
                className="rounded-lg border bg-card p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-md border bg-muted text-2xl font-bold">
                      {table.name}
                    </div>
                    <div>
                      <h2 className="font-semibold">Table {table.name}</h2>
                      {table.pdf_url ? (
                        <a
                          href={table.pdf_url}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-sm text-primary hover:underline"
                        >
                          <FileText className="h-4 w-4" />
                          View PDF
                        </a>
                      ) : (
                        <p className="mt-1 text-sm text-muted-foreground">
                          No PDF uploaded
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button asChild type="button" variant="outline" size="icon">
                      <Link href={`/admin/tables/${table.id}/edit`}>
                        <Edit2 className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      disabled={deletingId === table.id}
                      onClick={() => handleDelete(table.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div
                  className="mt-4 line-clamp-3 rounded-md border bg-muted/30 p-3 text-sm text-muted-foreground"
                  dangerouslySetInnerHTML={{ __html: table.html }}
                />
              </div>
            ))
          ) : (
            <div className="col-span-full flex min-h-52 flex-col items-center justify-center rounded-lg border border-dashed bg-muted/30 text-center">
              <FileText className="h-10 w-10 text-muted-foreground" />
              <p className="mt-3 text-sm text-muted-foreground">
                No tables have been created yet.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
