'use client';

import { AdminSidebar } from '@/app/components/admin-sidebar';
import NewCard from '@/app/components/news/NewCard';
import { Search } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Skeleton } from '@/components/ui/skeleton';

export interface New {
  id: string;
  title: string;
  thumbnail_url: string;
  description: string;
  html_content: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

const page = () => {
  const [news, setNews] = useState<New[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const getNews = async () => {
    const res = await fetch('/api/news', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await res.json();
    setNews(data.data);
  };

  useEffect(() => {
    const fetchNewsData = async () => {
      try {
        setIsLoading(true);
        await getNews();
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : 'Lỗi xảy ra khi tải tin tức';
        toast.error(msg);
      } finally {
        setIsLoading(false);
      }
    };

    fetchNewsData();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/news/${id}`, {
        method: 'DELETE',
      });
      const data = await res.json();

      if (data.success) {
        toast.success('Xóa bài viết thành công');
        setNews(prev => prev.filter(item => item.id !== id));
      } else {
        toast.error(data.message || 'Xóa bài viết thất bại');
      }
    } catch (error) {
      console.error(error);
      toast.error('Có lỗi xảy ra khi xóa bài viết');
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <h1 className="text-3xl font-bold ">Quản lý tin tức</h1>
        <p className="text-muted-foreground text-sm mt-3">
          Tạo, chỉnh sửa và quản lý các bài viết tin tức cho trang web ROBOCUS 2026
        </p>

        <div className="w-full flex mt-5 gap-3">
          <div className="flex border border-gray-300 rounded-md p-2 mt-3 flex-1 gap-2">
            <Search className="text-muted-foreground w-5 h-5 items-center" />
            <input
              type="text"
              name=""
              id=""
              placeholder="Tìm kiếm tin tức"
              className="border-none outline-none flex-1"
            />
          </div>
          <Link href="/admin/news/create">
            <button className="bg-primary text-white px-4 py-2 rounded-md mt-3 flex-none hover:cursor-pointer hover:opacity-90">
              + Bài viết mới
            </button>
          </Link>
        </div>

        {isLoading ? (
          <div className="flex flex-col gap-4 mt-6">
            {[1, 2, 3, 4].map(i => (
              <div
                key={i}
                className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-xl border bg-card text-card-foreground shadow opacity-70"
              >
                <Skeleton className="w-full sm:w-48 h-32 shrink-0 rounded-md" />
                <div className="flex-1 flex flex-col justify-between h-full py-1 w-full">
                  <div>
                    <div className="flex items-start gap-3 mb-2">
                      <Skeleton className="h-7 w-3/4 rounded-md" />
                      <Skeleton className="h-6 w-24 rounded-full" />
                    </div>
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-4/5 mb-4" />
                  </div>
                  <div className="flex items-center gap-4">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-4 w-32" />
                  </div>
                </div>
                <div className="flex sm:flex-col gap-2 shrink-0 sm:ml-4 self-end sm:self-center w-full sm:w-auto mt-4 sm:mt-0">
                  <Skeleton className="h-10 w-full sm:w-28 rounded-md" />
                  <Skeleton className="h-10 w-full sm:w-28 rounded-md" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-4 mt-6">
            {news.map(item => (
              <NewCard key={item.id} news={item} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default page;
