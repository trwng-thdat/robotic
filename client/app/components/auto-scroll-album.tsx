'use client';

import { Image as ImageIcon, Loader2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

interface Photo {
  id: string;
  url: string;
}

type AlbumItem = Photo & { h: string };

const HEIGHTS = [
  'h-44',
  'h-28',
  'h-36',
  'h-52',
  'h-32',
  'h-48',
  'h-40',
  'h-24',
  'h-56',
];

function AlbumCard({ item }: { item: AlbumItem }) {
  return (
    <div
      className={`group relative w-full overflow-hidden rounded-2xl border border-[#ddd4ff] bg-[#f3efff] shadow-sm transition-all duration-300 hover:border-secondary/40 hover:shadow-md hover:shadow-primary/10 ${item.h}`}
    >
      <img
        src={item.url}
        alt="Robocus album"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </div>
  );
}

function EmptyCard({ className = 'h-36' }: { className?: string }) {
  return (
    <div
      className={`flex w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[#d8ceff] bg-white/80 text-primary/40 ${className}`}
    >
      <ImageIcon className="h-6 w-6" />
      <span className="text-[10px] font-semibold">Đang cập nhật</span>
    </div>
  );
}

function ScrollColumn({
  items,
  delay,
  duration,
}: {
  items: AlbumItem[];
  delay: string;
  duration: string;
}) {
  const doubled = [...items, ...items];

  return (
    <div className="min-h-0 min-w-0 flex-1 overflow-hidden">
      <div
        className="flex flex-col gap-3 animate-scroll-up"
        style={{ animationDelay: delay, animationDuration: duration }}
      >
        {doubled.map((item, index) => (
          <AlbumCard key={`${item.id}-${index}`} item={item} />
        ))}
      </div>
    </div>
  );
}

function LoadingAlbum() {
  return (
    <div className="flex h-full min-h-0 max-h-full items-center justify-center overflow-hidden rounded-3xl border border-[#ddd4ff] bg-white/60 p-3">
      <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
        <Loader2 className="h-4 w-4 animate-spin text-primary" />
        Đang tải album
      </div>
    </div>
  );
}

export function AutoScrollAlbum() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getPhotos = async () => {
      try {
        const res = await fetch('/api/album');
        const data = await res.json();

        if (data.success && Array.isArray(data.data)) {
          setPhotos(data.data);
        }
      } catch (error) {
        console.error('Failed to load album photos:', error);
      } finally {
        setIsLoading(false);
      }
    };

    getPhotos();
  }, []);

  const columns = useMemo(() => {
    const items = photos.map((photo, index) => ({
      ...photo,
      h: HEIGHTS[index % HEIGHTS.length],
    }));

    return [
      items.filter((_, index) => index % 3 === 0),
      items.filter((_, index) => index % 3 === 1),
      items.filter((_, index) => index % 3 === 2),
    ];
  }, [photos]);

  if (isLoading) {
    return <LoadingAlbum />;
  }

  if (!photos.length) {
    return (
      <div className="flex h-full min-h-0 max-h-full gap-3 overflow-hidden rounded-3xl border border-[#ddd4ff] bg-white/60 p-3 shadow-inner shadow-primary/5">
        <div className="flex-1 space-y-3">
          <EmptyCard className="h-44" />
          <EmptyCard className="h-28" />
          <EmptyCard className="h-36" />
        </div>
        <div className="flex-1 space-y-3">
          <EmptyCard className="h-32" />
          <EmptyCard className="h-48" />
          <EmptyCard className="h-24" />
        </div>
        <div className="flex-1 space-y-3">
          <EmptyCard className="h-28" />
          <EmptyCard className="h-40" />
          <EmptyCard className="h-36" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 max-h-full gap-3 overflow-hidden rounded-3xl border border-[#ddd4ff] bg-white/60 p-3 shadow-inner shadow-primary/5">
      <ScrollColumn
        items={columns[0].length ? columns[0] : columns[1]}
        delay="0s"
        duration="30s"
      />
      <ScrollColumn
        items={columns[1].length ? columns[1] : columns[0]}
        delay="-12s"
        duration="26s"
      />
      <ScrollColumn
        items={columns[2].length ? columns[2] : columns[0]}
        delay="-6s"
        duration="32s"
      />
    </div>
  );
}
