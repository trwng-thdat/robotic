'use client';

import React, { useEffect, useState } from 'react';
import { AdminSidebar } from '../../../components/admin-sidebar';
import TimelineCard, { Timeline } from '@/app/components/timeline/TimelineCard';
import { Search, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Skeleton } from '@/components/ui/skeleton';

const TimelineListPage = () => {
  const router = useRouter();

  const [timelines, setTimelines] = useState<Timeline[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const getTimelines = async () => {
    try {
      const res = await fetch('/api/timelines', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      const data = await res.json();

      if (data.success) {
        setTimelines(data.data);
      }
    } catch (err) {
      console.error('Error fetching timelines:', err);
      const msg =
        err instanceof Error
          ? err.message
          : 'Lỗi xảy ra khi tải danh sách timeline';
      toast.error(msg);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        await getTimelines();
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleDelete = async (id: string) => {
    // if (!window.confirm('Bạn có chắc muốn xóa mốc thời gian này không?')) {
    //   return;
    // }

    setDeletingId(id);

    try {
      const res = await fetch(`/api/timelines/${id}`, {
        method: 'DELETE',
      });

      const data = await res.json();

      if (data.success) {
        toast.success('Xóa mốc thời gian thành công');

        setTimelines(prev => prev.filter(item => item.id !== id));

        router.refresh();
      } else {
        toast.error(data.message || 'Xóa mốc thời gian thất bại');
      }
    } catch (error) {
      console.error('Delete timeline error:', error);
      toast.error('Có lỗi xảy ra khi xóa mốc thời gian');
    } finally {
      setDeletingId(null);
    }
  };

  const filteredTimelines = timelines.filter(
    timeline =>
      timeline.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      timeline.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div>
          <h1 className="text-3xl font-bold">Quản lý Timeline</h1>
          <p className="text-muted-foreground text-sm mt-3">
            Tạo, chỉnh sửa và quản lý các mốc thời gian cho dòng thời gian dự án
          </p>
        </div>

        <div className="w-full flex flex-col sm:flex-row gap-3 mt-5">
          <div className="flex border border-border rounded-md px-3 py-2 flex-1 gap-2 bg-background">
            <Search className="text-muted-foreground w-5 h-5 flex-shrink-0" />
            <input
              type="text"
              placeholder="Tìm kiếm mốc thời gian..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="border-none outline-none flex-1 bg-transparent text-sm"
            />
          </div>

          <Link href="/admin/timeline/create" className="sm:flex-none">
            <button className="w-full sm:w-auto bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors font-medium">
              + Tạo mốc mới
            </button>
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
            {[1, 2, 3, 4].map(i => (
              <div
                key={i}
                className="p-6 rounded-xl border bg-card text-card-foreground shadow"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                  </div>
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-4/5" />
                  <div className="flex gap-4 pt-2 border-t">
                    <Skeleton className="h-10 w-1/2" />
                    <Skeleton className="h-10 w-1/2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredTimelines.length === 0 ? (
          <div className="mt-12 text-center">
            <div className="text-muted-foreground text-lg mb-4">
              {searchQuery
                ? '🔍 Không tìm thấy mốc thời gian nào phù hợp'
                : '📅 Chưa có mốc thời gian nào'}
            </div>
            {!searchQuery && (
              <Link href="/admin/timeline/create">
                <button className="bg-primary text-primary-foreground px-6 py-2 rounded-md hover:bg-primary/90 transition-colors font-medium">
                  Tạo mốc thời gian đầu tiên
                </button>
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
            {filteredTimelines.map(timeline => (
              <TimelineCard
                key={timeline.id}
                timeline={timeline}
                onDelete={handleDelete}
                isDeleting={deletingId === timeline.id}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default TimelineListPage;
