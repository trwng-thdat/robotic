'use client';

import { AdminSidebar } from '@/app/components/admin-sidebar';
import { Skeleton } from '@/components/ui/skeleton';
import { Mail, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

interface RegisterRequest {
  id: string;
  email: string;
  phone: string;
  is_resolve: boolean;
  created_at: string;
}

export default function RegisterRequestsPage() {
  const [requests, setRequests] = useState<RegisterRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'unresolved'>('unresolved');

  const filteredRequests = requests.filter(request => {
    if (filter === 'unresolved') {
      return !request.is_resolve;
    }
    return true;
  });

  useEffect(() => {
    const loadRequests = async () => {
      try {
        setIsLoading(true);
        const res = await fetch('/api/register');
        const data = await res.json();

        if (!data.success) {
          throw new Error(data.message || 'Failed to load requests');
        }

        setRequests(data.data);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Failed to load requests';
        toast.error(message);
      } finally {
        setIsLoading(false);
      }
    };

    loadRequests();
  }, []);

  const handleResolveChange = async (id: string, isResolve: boolean) => {
    try {
      setUpdatingId(id);
      const res = await fetch(`/api/register/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ is_resolve: isResolve }),
      });
      const data = await res.json();

      if (!data.success) {
        throw new Error(data.message || 'Failed to update request');
      }

      setRequests(prev =>
        prev
          .map(request => (request.id === id ? data.data : request))
          .sort((a, b) => {
            if (a.is_resolve !== b.is_resolve) {
              return Number(a.is_resolve) - Number(b.is_resolve);
            }

            return (
              new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
            );
          }),
      );
      toast.success(isResolve ? 'Marked as resolved' : 'Marked as new');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Failed to update request';
      toast.error(message);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Register requests</h1>
            <p className="text-muted-foreground text-sm mt-3">
              View email and phone submissions from clients.
            </p>
          </div>
          <div className="rounded-md border bg-card px-4 py-3 text-sm">
            <span className="text-muted-foreground">New</span>
            <span className="ml-2 font-semibold">
              {requests.filter(request => !request.is_resolve).length}
            </span>
            <span className="mx-2 text-muted-foreground">/</span>
            <span className="text-muted-foreground">Total</span>
            <span className="ml-2 font-semibold">{requests.length}</span>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('unresolved')}
              className={`px-4 py-2 text-sm font-semibold rounded-lg border transition cursor-pointer ${
                filter === 'unresolved'
                  ? 'bg-primary text-white border-primary shadow-xs'
                  : 'bg-white text-muted-foreground border-border hover:bg-slate-50'
              }`}
            >
              Chưa giải quyết ({requests.filter(r => !r.is_resolve).length})
            </button>
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 text-sm font-semibold rounded-lg border transition cursor-pointer ${
                filter === 'all'
                  ? 'bg-primary text-white border-primary shadow-xs'
                  : 'bg-white text-muted-foreground border-border hover:bg-slate-50'
              }`}
            >
              Tất cả ({requests.length})
            </button>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto rounded-xl border border-border bg-card shadow-xs">
          {isLoading ? (
            <div className="divide-y divide-border">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="grid gap-4 px-6 py-4 md:grid-cols-[1fr_1fr_180px_110px]"
                >
                  <Skeleton className="h-5 w-48" />
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-5 w-24" />
                  <Skeleton className="h-5 w-16 mx-auto" />
                </div>
              ))}
            </div>
          ) : filteredRequests.length ? (
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b bg-muted/40 text-muted-foreground font-semibold">
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Phone</th>
                  <th className="px-6 py-4">Submitted</th>
                  <th className="px-6 py-4 text-center">Resolved</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredRequests.map(request => (
                  <tr
                    key={request.id}
                    className={`transition hover:bg-muted/10 ${
                      request.is_resolve ? 'text-muted-foreground bg-muted/5' : 'bg-primary/5'
                    }`}
                  >
                    <td className="px-6 py-4 font-medium">
                      <a
                        href={`mailto:${request.email}`}
                        className="inline-flex items-center gap-2 text-primary hover:underline"
                      >
                        <Mail className="h-4 w-4" />
                        {request.email}
                      </a>
                    </td>
                    <td className="px-6 py-4">
                      <a
                        href={`tel:${request.phone}`}
                        className="inline-flex items-center gap-2 text-foreground hover:underline"
                      >
                        <Phone className="h-4 w-4" />
                        {request.phone}
                      </a>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {new Date(request.created_at).toLocaleString('vi-VN')}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <input
                        type="checkbox"
                        checked={request.is_resolve}
                        disabled={updatingId === request.id}
                        onChange={event =>
                          handleResolveChange(request.id, event.target.checked)
                        }
                        className="h-5 w-5 cursor-pointer rounded border-border accent-primary mx-auto"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="flex min-h-48 items-center justify-center text-sm text-muted-foreground">
              No register requests found.
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
