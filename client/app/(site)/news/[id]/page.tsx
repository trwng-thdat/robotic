import { Calendar, ArrowLeft, User } from 'lucide-react';
import Link from 'next/link';
import type { New } from '@/app/(auth)/admin/news/page';

type Props = {
  params: Promise<{ id: string }>;
};

async function fetchNewById(id: string): Promise<New | null> {
  const res = await fetch(`${process.env.SERVER_URL}/news/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    cache: 'no-store',
  });

  if (res.status === 404) {
    return null;
  }

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to get news');
  }

  return (await res.json()) as New;
}

function calculateReadTime(html: string) {
  const plainText = html
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const words = plainText ? plainText.split(' ').length : 0;
  return Math.max(1, Math.ceil(words / 220));
}

export default async function NewsDetailPage({ params }: Props) {
  const { id } = await params;
  const newItem = await fetchNewById(id);

  const createdDate = newItem?.created_at
    ? new Date(newItem.created_at)
    : new Date();
  const createdAtText = new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(createdDate);
  const readTime = newItem
    ? `${calculateReadTime(newItem.html_content)} phút đọc`
    : '1 phút đọc';

  if (!newItem) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">404</h1>
          <p className="text-muted-foreground mb-6">Không tìm thấy bài viết</p>
          <Link href="/news" className="text-primary hover:underline">
            Quay lại trang tin tức
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <section
        className="relative overflow-hidden py-14 md:py-20"
        style={
          newItem.thumbnail_url
            ? {
                backgroundImage: `url(${newItem.thumbnail_url})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }
            : undefined
        }
      >
        <div className="absolute inset-0 bg-linear-to-br from-background/95 via-background/85 to-background/95" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.2),transparent_40%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,hsl(var(--secondary)/0.25),transparent_42%)]" />
        <div className="absolute top-0 right-0 h-80 w-80 rounded-full bg-primary/20 blur-3xl -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-secondary/20 blur-3xl translate-y-1/2" />

        <div className="relative z-10 mx-auto max-w-5xl px-4 md:px-6">
          <Link
            href="/news"
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/70 px-4 py-2 text-sm text-muted-foreground backdrop-blur-md transition hover:text-primary"
          >
            <ArrowLeft size={18} />
            <span>Quay lại tin tức</span>
          </Link>

          <div className="rounded-2xl border border-border/70 bg-background/70 p-6 backdrop-blur-lg shadow-xl md:p-10">
            <h1 className="mb-6 text-3xl font-semibold leading-tight text-balance md:text-5xl md:leading-[1.1]">
              {newItem.title}
            </h1>

            {newItem.description && (
              <p className="mb-8 max-w-3xl text-base leading-relaxed text-foreground/80 md:text-lg">
                {newItem.description}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 text-sm text-foreground/75">
              <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/80 px-3 py-1.5">
                <User size={14} />
                <span>Ban tổ chức ROBOCUS</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/80 px-3 py-1.5">
                <Calendar size={14} />
                <span>{createdAtText}</span>
              </div>
              <div className="inline-flex items-center rounded-full border border-border/70 bg-background/80 px-3 py-1.5 font-medium">
                {readTime}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 pt-8 md:pb-24 md:pt-12">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <div className="rounded-2xl border border-border/80 bg-card/70 p-6 shadow-lg backdrop-blur-sm md:p-10">
            <article
              className="prose prose-zinc max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-h2:mt-12 prose-h2:text-2xl prose-h3:mt-8 prose-h3:text-xl prose-p:my-5 prose-p:leading-8 prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-blockquote:rounded-r-lg prose-blockquote:border-l-4 prose-blockquote:border-primary/60 prose-blockquote:bg-primary/5 prose-blockquote:px-4 prose-blockquote:py-3 prose-figure:my-8 prose-img:rounded-xl prose-img:border prose-img:border-border prose-table:block prose-table:w-full prose-table:overflow-x-auto prose-th:bg-muted/60 prose-th:px-3 prose-th:py-2 prose-td:px-3 prose-td:py-2"
              dangerouslySetInnerHTML={{ __html: newItem.html_content }}
            />
          </div>

          {/* <div className="mt-12 pt-8 border-t border-border">
            <div className="flex items-center gap-4">
              <span className="font-semibold flex items-center gap-2">
                <Share2 size={18} />
                Chia sẻ:
              </span>
              <div className="flex gap-2">
                <button className="w-10 h-10 bg-[#1877F2] text-white rounded-full flex items-center justify-center hover:opacity-90 transition">
                  <Facebook size={18} />
                </button>
                <button className="w-10 h-10 bg-foreground text-background rounded-full flex items-center justify-center hover:opacity-90 transition">
                  <Twitter size={18} />
                </button>
              </div>
            </div>
          </div> */}
        </div>
      </section>
    </div>
  );
}
