'use client';

import { Image as ImageIcon } from 'lucide-react';

/* ─── Types ────────────────────────────────────────────── */
type CardInfo = { label: string; year: string; h: string };

/* ─── Column data (varying heights = masonry feel, scaled down for smaller frame) ─────── */
const COL1: CardInfo[] = [
  { label: 'Khai mạc',       year: '2023', h: 'h-44' },
  { label: 'Chung kết',      year: '2023', h: 'h-24' },
  { label: 'Trao giải',      year: '2024', h: 'h-32' },
  { label: 'Kỷ niệm 10 năm', year: '2025', h: 'h-48' },
  { label: 'Bế mạc',         year: '2025', h: 'h-28' },
];

const COL2: CardInfo[] = [
  { label: 'Thi đấu bảng A', year: '2023', h: 'h-28' },
  { label: 'Sân đấu bảng B', year: '2024', h: 'h-48' },
  { label: 'Đội thi',        year: '2024', h: 'h-32' },
  { label: 'Robot 2025',     year: '2025', h: 'h-24' },
  { label: 'Đêm Gala',       year: '2025', h: 'h-40' },
];

const COL3: CardInfo[] = [
  { label: 'Lễ khai mạc',    year: '2023', h: 'h-32' },
  { label: 'Vòng loại',      year: '2024', h: 'h-24' },
  { label: 'Vòng chung kết', year: '2024', h: 'h-52' },
  { label: 'Tổng kết',       year: '2025', h: 'h-32' },
  { label: 'Ban tổ chức',    year: '2025', h: 'h-28' },
];

/* ─── Single card ───────────────────────────────────────── */
function AlbumCard({ item }: { item: CardInfo }) {
  return (
    <div
      className={`group relative bg-white border border-slate-200 rounded-2xl ${item.h} w-full overflow-hidden flex flex-col items-center justify-center p-3 shadow-sm transition-all duration-300 hover:border-primary/40 hover:shadow-md`}
    >
      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Year pill */}
      <span className="absolute top-2.5 right-2.5 bg-primary/10 text-primary text-[9px] font-bold px-2 py-0.5 rounded-full border border-primary/15 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        {item.year}
      </span>

      <div className="relative z-10 flex flex-col items-center gap-2 text-center">
        <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-primary/15 group-hover:text-primary transition-all duration-300">
          <ImageIcon className="w-5 h-5" aria-hidden="true" />
        </div>
        <span className="text-[10px] font-semibold text-slate-500 group-hover:text-slate-800 transition-colors duration-200 leading-tight">
          {item.label}
        </span>
        <span className="text-[9px] text-primary/50 group-hover:text-primary font-mono tracking-wider transition-colors duration-200">
          Mùa {item.year}
        </span>
      </div>
    </div>
  );
}

/* ─── One scrolling column ──────────────────────────────── */
function ScrollColumn({
  items,
  delay,
  duration = '28s',
}: {
  items: CardInfo[];
  delay: string;
  duration?: string;
}) {
  // Duplicate content so the -50% translate creates a seamless loop
  const doubled = [...items, ...items];

  return (
    <div className="flex-1 min-w-0 overflow-hidden">
      <div
        className="flex flex-col gap-3 animate-scroll-up"
        style={{ animationDelay: delay, animationDuration: duration }}
      >
        {doubled.map((item, i) => (
          <AlbumCard key={`${item.label}-${i}`} item={item} />
        ))}
      </div>
    </div>
  );
}

/* ─── Main export ───────────────────────────────────────── */
export function AutoScrollAlbum() {
  return (
    <div className="flex gap-3 h-full overflow-hidden rounded-3xl border border-slate-200 bg-slate-50/60 p-3">
      {/* Col 1: normal speed */}
      <ScrollColumn items={COL1} delay="0s"    duration="30s" />
      {/* Col 2: slightly offset so it starts mid-way (stagger) */}
      <ScrollColumn items={COL2} delay="-12s"  duration="26s" />
      {/* Col 3: different offset again */}
      <ScrollColumn items={COL3} delay="-6s"   duration="32s" />
    </div>
  );
}
