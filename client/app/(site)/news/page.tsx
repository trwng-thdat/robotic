'use client';

import React, { useEffect, useState } from 'react';
import { Menu, X, Calendar, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { New } from '@/app/(auth)/admin/news/page';
import { toast } from 'sonner';
import { Spinner } from '@/components/ui/spinner';

export default function NewsPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [newsList, setNewsList] = useState<New[]>([]);

  const formatDate = (dateString: string) => {
    if (!dateString) return { dateText: '', year: '' };
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return { dateText: `${day} Tháng ${month}`, year: year.toString() };
  };

  const fetchNews = async () => {
    try {
      setIsLoading(true);

      const res = await fetch('/api/news');
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Lỗi xảy ra khi tải tin tức');
      }

      const publishedNews = data.data.filter((item: New) => item.is_published);
      setNewsList(publishedNews);
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : 'Lỗi xảy ra khi tải tin tức';
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  return (
    <div className="bg-background text-foreground min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted py-16 md:py-24">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl translate-y-1/2" />

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center">
            <span className="text-sm font-bold text-primary uppercase tracking-wider">
              ROBOCUS NEWS
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-4 text-balance">
              TIN TỨC
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Cập nhật những tin tức mới nhất về cuộc thi ROBOCUS 2026
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isLoading ? (
              <div className="col-span-full text-center py-10 text-muted-foreground flex items-center gap-2 justify-center">
                <Spinner />
                <p>Đang tải tin tức...</p>
              </div>
            ) : newsList.length === 0 ? (
              <div className="col-span-full text-center py-10 text-muted-foreground">
                Chưa có tin tức nào.
              </div>
            ) : (
              newsList.map(item => {
                const { dateText, year } = formatDate(item.created_at);
                return (
                  <Link
                    href={`/news/${item.id}`}
                    key={item.id}
                    className="group flex flex-col h-full"
                  >
                    <article className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:border-primary/50 transition-all duration-300 flex flex-col h-full w-full">
                      <div className="relative h-48 bg-gradient-to-br from-primary/20 via-secondary/10 to-muted overflow-hidden">
                        {item.thumbnail_url ? (
                          <img
                            src={item.thumbnail_url}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-6xl font-black text-primary/30 group-hover:scale-110 transition-transform duration-300">
                              R
                            </div>
                          </div>
                        )}
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full shadow-sm">
                            ROBOCUS NEWS
                          </span>
                        </div>
                      </div>

                      <div className="p-6 flex-1 flex flex-col">
                        <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
                          <Calendar size={14} />
                          <span>
                            {dateText}
                            {year ? `, ${year}` : ''}
                          </span>
                        </div>

                        <h2 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                          {item.title}
                        </h2>

                        <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
                          {item.description}
                        </p>

                        <div className="flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all mt-auto">
                          <span>Đọc thêm</span>
                          <ArrowRight size={16} />
                        </div>
                      </div>
                    </article>
                  </Link>
                );
              })
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
