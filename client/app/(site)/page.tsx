import {
  Calendar,
  ChevronDown,
  Cog,
  Lightbulb,
  Rocket,
  Cpu,
  BrainCircuit,
  GraduationCap,
  Users,
  Trophy,
  Users2,
  UserCheck,
  Layers,
  Milestone,
  ArrowRight,
  MousePointerClick,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { AutoScrollAlbum } from '@/app/components/auto-scroll-album';
import { RegisterCTA } from '@/app/components/register-cta';
import { ScrollReveal, StaggerChildren } from '@/app/components/scroll-reveal';

interface Time {
  id: string;
  date: Date;
  title: string;
  description: string;
}

function convertDate(date: Date) {
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  return date.toLocaleDateString('vi-VN', options);
}

/**
 * Fetch timeline data từ Backend (Public API)
 * Gọi trực tiếp Backend, không qua BFF route vì đây là public data
 * Dùng cache: 'no-store' để luôn cập nhật dữ liệu mới nhất
 */
async function getTimelines() {
  try {
    const res = await fetch(`${process.env.SERVER_URL}/timelines`, {
      cache: 'no-store',
    });

    if (!res.ok) {
      console.error('Failed to fetch timelines:', res.statusText);
      return [];
    }

    const data = await res.json();
    const timelines = Array.isArray(data) ? data : [];
    const sortedTimelines = timelines.sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    return sortedTimelines;
  } catch (error) {
    console.error('Error fetching timelines:', error);
    return [];
  }
}

interface Organizer {
  id: string;
  name: string;
  logo_url: string;
  description: string | null;
  display_order: number;
}

interface Sponsor extends Organizer {
  tier: 'MAIN' | 'CO';
  website_url: string | null;
}

/**
 * Fetch organizers từ Backend (Public API)
 */
async function getOrganizers(): Promise<Organizer[]> {
  try {
    const res = await fetch(`${process.env.SERVER_URL}/organizers`, {
      cache: 'no-store',
    });

    if (!res.ok) {
      console.error('Failed to fetch organizers:', res.statusText);
      return [];
    }

    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error fetching organizers:', error);
    return [];
  }
}

/**
 * Fetch sponsors từ Backend (Public API)
 */
async function getSponsors(): Promise<Sponsor[]> {
  try {
    const res = await fetch(`${process.env.SERVER_URL}/sponsors`, {
      cache: 'no-store',
    });

    if (!res.ok) {
      console.error('Failed to fetch sponsors:', res.statusText);
      return [];
    }

    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error fetching sponsors:', error);
    return [];
  }
}

/**
 * SponsorCard Component
 */
function SponsorCard({ sponsor, isMain = false }: { sponsor: Sponsor; isMain?: boolean }) {
  const content = (
    <>
      {/* Decorative gradient background on hover */}
      <div 
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
          isMain ? 'bg-gradient-to-br from-primary/5 to-purple-50/30' : 'bg-gradient-to-br from-slate-100 to-slate-200/50'
        }`} 
      />

      <div className="relative z-10 flex flex-col h-full">
        {/* Logo container */}
        <div className={`${isMain ? 'h-40 md:h-56 mb-8 w-full' : 'h-20 md:h-24 mb-6'} flex items-center justify-center`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={sponsor.logo_url}
            alt={sponsor.name}
            className={`h-full w-full object-contain transition-transform duration-500 ease-out ${
              isMain ? 'group-hover:scale-110 drop-shadow-sm' : 'group-hover:scale-105'
            }`}
          />
        </div>
        <div className="text-center flex flex-col items-center flex-1">
          {/* Name */}
          <h4 
            className={`font-bold mb-3 transition-colors ${
              isMain 
                ? 'text-base md:text-lg text-primary' 
                : 'text-sm md:text-base text-slate-600 group-hover:text-slate-800'
            }`}
          >
            {sponsor.name}
          </h4>
          {/* Description */}
          {sponsor.description && (
            <p className="leading-relaxed text-sm text-justify w-full text-slate-600">
              {sponsor.description}
            </p>
          )}
        </div>
      </div>
    </>
  );

  const containerClass = `group block relative flex-1 basis-full md:basis-0 min-w-0 bg-white/90 backdrop-blur-sm rounded-2xl transition-all duration-500 overflow-hidden ${
    isMain 
      ? 'md:min-w-80 p-6 md:p-8 border-2 border-primary/20 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/15 hover:-translate-y-2' 
      : 'md:min-w-60 p-6 md:p-8 border-2 border-slate-200 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-500/15 hover:-translate-y-1'
  }`;

  if (sponsor.website_url) {
    return (
      <a href={sponsor.website_url} target="_blank" rel="noopener noreferrer" className={containerClass}>
        {content}
      </a>
    );
  }

  return (
    <div className={containerClass}>
      {content}
    </div>
  );
}

/**
 * RulesCard Component
 */
function RulesCard({
  letter,
  title,
  desc,
  path,
}: {
  letter: string;
  title: string;
  desc: string;
  path: string;
}) {
  return (
    <Link href={path} className="group relative cursor-pointer block h-full">
      {/* Hover glow layer */}
      <div className="absolute -inset-0.5 bg-gradient-to-br from-primary to-secondary rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />

      <div className="card-accent-top relative bg-white/90 backdrop-blur-sm p-6 md:p-8 rounded-2xl border-2 border-[#ddd4ff] group-hover:border-transparent group-hover:shadow-xl group-hover:shadow-primary/10 transition-all duration-300 h-full flex flex-col">
        {/* Large letter watermark */}
        <div className="gradient-text text-6xl md:text-8xl font-black leading-none mb-4 select-none transition-transform duration-500 group-hover:scale-110 origin-bottom-left">
          {letter}
        </div>
        <h3 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-primary transition-colors duration-200">
          {title}
        </h3>
        <p className="text-slate-600 mb-6 flex-1 text-sm md:text-base">
          {desc}
        </p>
        <div className="flex items-center gap-2 text-primary font-semibold text-sm">
          Tìm hiểu thêm
          <ArrowRight
            size={16}
            className="group-hover:translate-x-1 transition-transform duration-200"
          />
        </div>
      </div>
    </Link>
  );
}

/**
 * TimelineClient Component
 */
function TimelineClient({ timelines }: { timelines: Time[] }) {
  if (!timelines || timelines.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 max-w-3xl mx-auto">
        <div className="text-center space-y-4 border-2 border-dashed border-[#d7ceff] rounded-2xl p-8 md:p-12 bg-white/70 backdrop-blur-sm">
          <Calendar className="w-14 h-14 text-primary/40 mx-auto" />
          <p className="text-lg font-semibold text-slate-700">
            Các mốc thời gian đang được Ban Tổ Chức cập nhật
          </p>
          <p className="text-slate-500 text-sm">Vui lòng quay lại sau nhé!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative max-w-3xl mx-auto px-4">
      {/* Glow behind center line */}
      <div className="absolute left-[24px] md:left-1/2 -translate-x-1/2 top-4 bottom-12 w-4 bg-primary/10 blur-xl rounded-full" />
      {/* Central line for desktop / Left line for mobile */}
      <div className="absolute left-[24px] md:left-1/2 -translate-x-1/2 top-4 bottom-12 w-0.5 bg-gradient-to-b from-primary/60 via-primary/30 to-transparent" />

      <div className="space-y-12">
        {timelines.map((item, i) => {
          const isEven = i % 2 === 1;
          const dateStr = convertDate(new Date(item.date));

          return (
            <ScrollReveal
              key={item.id || i}
              direction={isEven ? 'left' : 'right'}
              delay={i * 80}
              duration={600}
              distance={30}
            >
              <div className="relative flex items-start group">
                {/* Number circle */}
                <div className="absolute left-1 md:left-1/2 md:-translate-x-1/2 top-0 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm ring-4 ring-primary/10 group-hover:ring-primary/30 group-hover:animate-pulse-ring transition-all duration-300 z-10">
                  {i + 1}
                </div>

                {/* Content box */}
                <div
                  className={`w-full pl-14 md:pl-0 md:w-[calc(50%-28px)] ${isEven ? 'md:ml-auto md:text-left' : 'md:mr-auto md:text-right'}`}
                >
                  <div className="inline-block text-xs font-bold text-primary uppercase tracking-widest mb-2 bg-primary/10 px-3 py-1 rounded-full">
                    {dateStr}
                  </div>
                  <h3 className="text-lg md:text-xl font-bold mb-2 group-hover:text-primary transition-colors duration-200">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </div>
  );
}

/**
 * HomePage — Server Component
 */
export default async function Home() {
  const [timelines, organizers, sponsors] = await Promise.all([
    getTimelines(),
    getOrganizers(),
    getSponsors(),
  ]);

  const mainSponsors = sponsors.filter(s => s.tier === 'MAIN');
  const coSponsors = sponsors.filter(s => s.tier === 'CO');

  return (
    <div className="bg-[#fbf7ff] text-foreground min-h-screen">
      {/* ─── Poster ───────────────────────────────────────────────── */}
      <section className="section-divider relative pt-24 pb-12 md:pt-32 md:pb-16 bg-gradient-to-b from-[#07051c] via-[#0a0624] to-[#12082f] overflow-hidden flex flex-col items-center justify-center">
        {/* Subtle dot pattern and background glow */}
        <div className="pointer-events-none absolute inset-0 dot-grid opacity-10" />
        <div className="pointer-events-none absolute -top-40 w-full h-80 bg-primary/16 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[640px] bg-secondary/10 rounded-full blur-3xl animate-glow-pulse" />

        <div className="relative max-w-5xl mx-auto px-4 md:px-6 w-full z-10">
          <ScrollReveal direction="up" duration={700}>
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden shadow-2xl shadow-primary/15 border border-white/10 hover:border-secondary/40 hover:shadow-secondary/15 hover:-translate-y-1 transition-all duration-500 ease-out">
              <Image
                src="/images/20260603-poster-khoi-dong-04.png"
                alt="Poster Khởi Động ROBOCUS 2026"
                fill
                className="object-cover md:object-contain"
                sizes="(max-width: 768px) 100vw, 1024px"
                priority
              />
            </div>
          </ScrollReveal>
        </div>

        {/* Scroll-down indicator */}
        <div className="mt-8 md:mt-10 flex flex-col items-center gap-2 z-10">
          <span className="text-white/40 text-xs font-semibold uppercase tracking-widest hidden md:block">
            Khám phá
          </span>
          <ChevronDown className="w-6 h-6 text-white/50 animate-bounce-down" />
        </div>
      </section>

      {/* ─── HERO ────────────────────────────────────────────────── */}
      <section className="section-divider relative overflow-hidden bg-gradient-to-br from-[#fff9ff] via-[#f7f1ff] to-[#eef4ff] py-16 md:py-28">
        {/* Dot grid pattern */}
        <div className="pointer-events-none absolute inset-0 dot-grid opacity-40" />
        {/* Background orbs */}
        <div className="pointer-events-none absolute top-0 right-0 w-[420px] h-[420px] bg-primary/10 rounded-full blur-3xl -translate-y-1/3 translate-x-1/4 animate-glow-pulse" />
        <div className="pointer-events-none absolute bottom-0 left-0 w-[320px] h-[320px] bg-secondary/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 animate-glow-pulse delay-300" />

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left: Copy */}
            <div className="space-y-6 animate-fade-up text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-bold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                Robocus 2026
              </div>

              <div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight text-[#11162f]">
                  Sáng Tạo &amp;{' '}
                  <span className="gradient-text">Chinh Phục</span>
                </h1>
              </div>

              <p className="text-base md:text-lg text-slate-600 max-w-lg leading-relaxed mx-auto md:mx-0">
                Sân chơi công nghệ đỉnh cao dành cho những bạn trẻ đam mê
                robotics và trí tuệ nhân tạo. Cơ hội thể hiện tài năng — không
                giới hạn.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center md:justify-start">
                <a
                  href="#contact"
                  className="shimmer-btn group inline-flex items-center justify-center gap-2 px-8 py-3.5 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 transition-all duration-200"
                >
                  Đăng Ký Ngay
                  <ArrowRight
                    size={17}
                    className="group-hover:translate-x-0.5 transition-transform"
                  />
                </a>
                <a
                  href="#intro"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border-2 border-primary/30 text-primary rounded-xl font-semibold hover:border-primary hover:bg-primary/5 transition-all duration-200"
                >
                  Tìm Hiểu Thêm
                </a>
              </div>
            </div>

            {/* Right: Visual card */}
            <div className="relative animate-slide-in delay-200 hidden md:block">
              {/* Decorative floating cards */}
              <div className="relative h-[420px]">
                {/* Main glow blob */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/18 via-[#8f62ff]/10 to-secondary/14 rounded-3xl" />

                {/* Floating stat cards */}
                <div className="absolute top-8 left-8 bg-white/90 rounded-2xl shadow-xl shadow-primary/10 p-5 border border-[#ddd4ff] animate-float">
                  <div className="text-3xl font-black gradient-text">3+</div>
                  <div className="text-xs text-slate-500 mt-1 font-medium">
                    Năm tổ chức
                  </div>
                </div>

                <div className="absolute top-8 right-8 bg-white/90 rounded-2xl shadow-xl shadow-primary/10 p-5 border border-[#ddd4ff] animate-float delay-200">
                  <div className="text-3xl font-black gradient-text">150+</div>
                  <div className="text-xs text-slate-500 mt-1 font-medium">
                    Thí sinh
                  </div>
                </div>

                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/90 rounded-2xl shadow-xl shadow-secondary/10 p-5 border border-[#ddd4ff] animate-float delay-400 min-w-[140px] text-center">
                  <div className="text-3xl font-black gradient-text">50+</div>
                  <div className="text-xs text-slate-500 mt-1 font-medium">
                    Đội tham gia
                  </div>
                </div>

                {/* Robot image center */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-36 h-36 transform -rotate-6 hover:rotate-0 hover:scale-110 transition-all duration-500 ease-out animate-float delay-100 drop-shadow-2xl">
                    <Image
                      src="/images/wedo.png"
                      alt="Wedo Robot"
                      fill
                      className="object-contain"
                      sizes="(max-width: 768px) 100vw, 144px"
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── INTRO ───────────────────────────────────────────────── */}
      <section
        id="intro"
        className="section-divider py-16 md:py-28 bg-[#fff9ff]"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {/* Section label */}
          <ScrollReveal direction="up" duration={600}>
            <div className="text-center mb-10 md:mb-14">
              <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/8 px-4 py-1.5 rounded-full">
                Giới Thiệu
              </span>
              <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-4">
                ROBOCUS <span className="gradient-text">2026</span>
              </h2>
              <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto">
                Cuộc thi giải pháp sáng tạo Robot ROBOCUS — sân chơi dành cho
                học sinh đam mê công nghệ, lập trình và robotics.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-5 md:gap-6">
            {[
              {
                icon: Cog,
                title: 'STEAM',
                desc: 'Tiếp cận kiến thức Khoa học, Công nghệ, Kỹ thuật, Nghệ thuật và Toán học qua trải nghiệm thực hành lắp ráp và lập trình robot.',
                color: 'text-blue-600',
                bg: 'bg-gradient-to-br from-blue-50 to-blue-100/50',
              },
              {
                icon: Lightbulb,
                title: 'Sáng Tạo',
                desc: 'Không ngừng đổi mới qua từng năm, mang đến sân chơi tri thức đầy thú vị, bất ngờ và bứt phá.',
                color: 'text-amber-600',
                bg: 'bg-gradient-to-br from-amber-50 to-amber-100/50',
              },
              {
                icon: Rocket,
                title: 'Chinh Phục',
                desc: 'Sân chơi bổ ích để các bạn thử sức, học hỏi và phát triển kỹ năng trong lĩnh vực robotics và công nghệ.',
                color: 'text-rose-600',
                bg: 'bg-gradient-to-br from-rose-50 to-rose-100/50',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <ScrollReveal
                  key={i}
                  direction="up"
                  delay={i * 120}
                  duration={600}
                  distance={30}
                  className="h-full"
                >
                  <div className="card-accent-top group p-6 md:p-8 bg-white/90 backdrop-blur-sm border border-[#ddd4ff] rounded-2xl hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 hover:border-primary/30 transition-all duration-300 h-full">
                    <div
                      className={`mb-5 inline-flex items-center justify-center w-12 h-12 rounded-2xl ${item.bg} ${item.color}`}
                    >
                      <Icon className="w-6 h-6" strokeWidth={1.75} />
                    </div>
                    <h3 className="text-lg md:text-xl font-bold mb-3 group-hover:text-primary transition-colors duration-200">
                      {item.title}
                    </h3>
                    <p className="text-slate-500 leading-relaxed text-sm">
                      {item.desc}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── ABOUT ───────────────────────────────────────────────── */}
      <section
        id="about"
        className="section-divider relative py-16 md:py-28 bg-[#f2edff] overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {/* Decorative orb */}
          <div className="pointer-events-none absolute top-1/2 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 hidden md:block" />
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            {/* Left */}
            <ScrollReveal direction="left" duration={700} distance={50}>
              <div>
                <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/8 px-4 py-1.5 rounded-full">
                  Về Cuộc Thi
                </span>
                <h2 className="text-3xl md:text-4xl font-bold mt-5 mb-6">
                  Về <span className="gradient-text">ROBOCUS 2026</span>
                </h2>
                <p className="text-slate-600 mb-5 leading-relaxed">
                  ROBOCUS 2026 là năm thứ 4 tổ chức với nhiều sự đổi mới và sáng
                  tạo. Chúng tôi mang đến sân chơi bổ ích, mở rộng quy mô và
                  nâng cao chất lượng cuộc thi.
                </p>
              </div>
            </ScrollReveal>

            {/* Right: Stat cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  number: '3+',
                  label: 'Năm hình thành và phát triển',
                  icon: Milestone,
                },
                { number: '50+', label: 'Đội thi đấu tham gia', icon: Users2 },
                { number: '150+', label: 'Thí sinh tham gia', icon: UserCheck },
                { number: '3', label: 'Hạng mục thi đấu', icon: Layers },
              ].map((card, i) => {
                const Icon = card.icon;
                return (
                  <ScrollReveal
                    key={i}
                    direction="zoom"
                    delay={i * 120}
                    duration={600}
                  >
                    <div className="bg-white/90 backdrop-blur-sm p-5 md:p-7 rounded-2xl border border-[#d8ceff] hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 hover:border-primary/30 transition-all duration-300 group">
                      <div className="flex justify-between items-start mb-4">
                        <div className="gradient-text text-4xl md:text-5xl font-black tracking-tight">
                          {card.number}
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center text-primary/60 group-hover:bg-primary/15 group-hover:text-primary transition-all duration-200">
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>
                      <div className="text-sm font-medium text-slate-500 leading-snug">
                        {card.label}
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── RULES ───────────────────────────────────────────────── */}
      <section
        id="rules"
        className="section-divider py-16 md:py-28 bg-[#fff9ff]"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <ScrollReveal direction="up" duration={600}>
            <div className="text-center mb-14">
              <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/8 px-4 py-1.5 rounded-full">
                Thể Lệ
              </span>
              <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-4">
                Nội Dung <span className="gradient-text">Bảng Đấu</span>
              </h2>
              <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                ROBOCUS 2026 chia thành 3 bảng đấu phù hợp với trình độ khác
                nhau của các bạn.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-5 md:gap-8">
            {[
              {
                letter: 'A',
                title: 'Bảng A',
                desc: 'Dành cho những bạn mới bắt đầu, muốn khám phá thế giới robotics và lập trình robot lần đầu.',
                path: '/table/a',
              },
              {
                letter: 'B',
                title: 'Bảng B',
                desc: 'Dành cho thí sinh có kiến thức cơ bản về lập trình và robotics, muốn nâng cao kỹ năng.',
                path: '/table/b',
              },
              {
                letter: 'C',
                title: 'Bảng C',
                desc: 'Dành cho thí sinh có kinh nghiệm và kỹ năng nâng cao trong lập trình và robotics.',
                path: '/table/c',
              },
            ].map((item, i) => (
              <ScrollReveal
                key={i}
                direction="up"
                delay={i * 150}
                duration={600}
                distance={35}
                className="h-full"
              >
                <RulesCard
                  letter={item.letter}
                  title={item.title}
                  desc={item.desc}
                  path={item.path}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TIMELINE ────────────────────────────────────────────── */}
      <section
        id="timeline"
        className="section-divider py-16 md:py-28 bg-[#f2edff]"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <ScrollReveal direction="up" duration={600}>
            <div className="text-center mb-14">
              <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/8 px-4 py-1.5 rounded-full">
                Lịch Trình
              </span>
              <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-4">
                Timeline <span className="gradient-text">Cuộc Thi</span>
              </h2>
              <p className="text-lg text-slate-500">
                Lộ trình sự kiện chính của ROBOCUS 2026
              </p>
            </div>
          </ScrollReveal>

          <TimelineClient timelines={timelines} />
        </div>
      </section>

      {/* ─── HISTORY ─────────────────────────────────────────────── */}
      <section
        id="history"
        className="section-divider py-16 md:py-28 bg-gradient-to-br from-[#fff9ff] via-[#f8f1ff] to-[#eef4ff] overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-12 gap-10 items-stretch">
            {/* Left column */}
            <div className="lg:col-span-5 space-y-10">
              <ScrollReveal direction="left" duration={700} distance={40}>
                <div>
                  <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/8 px-4 py-1.5 rounded-full">
                    Hành Trình ROBOCUS
                  </span>
                  <h2 className="text-3xl md:text-5xl font-extrabold uppercase mt-5 text-slate-900 leading-tight">
                    ROBOCUS Qua <br />
                    <span className="gradient-text">Các Mùa</span>
                  </h2>
                </div>
              </ScrollReveal>

              <div className="space-y-5">
                {[
                  {
                    title: 'Robocus 2023',
                    desc: 'Điểm khởi đầu — cánh cửa mở ra sân chơi sáng tạo cho những bạn trẻ mang đam mê với robot. Hành trình ấy đã thắp lên ngọn lửa khám phá và hun đúc tinh thần chinh phục thử thách.',
                  },
                  {
                    title: 'Robocus 2024',
                    desc: 'Tiếp nối thành công với các bảng đấu chuyên sâu hơn về kỹ thuật và tư duy giải quyết vấn đề. Không khí sôi động và cạnh tranh nhưng tràn đầy tinh thần học hỏi.',
                  },
                  {
                    title: 'Robocus 2025',
                    desc: 'Kỷ niệm cột mốc 3 năm cùng dấu ấn 10 năm CLB Robotics–IoT. Số lượng đội thi kỷ lục, màn tranh tài mãn nhãn và quy chế thi đấu chuyên nghiệp.',
                  },
                ].map((item, i) => (
                  <ScrollReveal
                    key={i}
                    direction="left"
                    delay={150 + i * 120}
                    duration={600}
                    distance={30}
                  >
                    <div className="flex gap-4 items-start rounded-2xl border border-[#ddd4ff] bg-white/90 p-5 shadow-sm hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md hover:shadow-primary/10 transition-all duration-300 group">
                      <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 border border-primary/20 bg-primary/8 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-all duration-200">
                        <Cpu className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 mb-1.5 group-hover:text-primary transition-colors duration-200">
                          {item.title}
                        </h3>
                        <p className="text-slate-500 text-sm leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            {/* Right column: album */}
            <ScrollReveal
              direction="right"
              duration={800}
              distance={50}
              className="lg:col-span-7 flex flex-col relative min-h-0 overflow-hidden lg:pt-20"
            >
              <div className="flex justify-between items-center mb-5">
                <span className="text-xs font-bold text-primary uppercase tracking-widest">
                  Album Ảnh
                </span>
                <span className="text-xs text-primary font-semibold bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
                  Hình ảnh ROBOCUS
                </span>
              </div>
              <div className="h-[420px] min-h-[420px] overflow-hidden sm:h-[460px] md:h-[520px] lg:h-[520px] lg:min-h-0 lg:flex-none">
                <AutoScrollAlbum />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── ORGANIZERS ──────────────────────────────────────────── */}
      {organizers.length > 0 && (
        <section className="section-divider py-16 md:py-28 bg-[#f2edff]">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <ScrollReveal direction="up" duration={600}>
              <div className="text-center mb-14">
                <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/8 px-4 py-1.5 rounded-full">
                  Đơn Vị
                </span>
                <h2 className="text-3xl md:text-5xl font-bold mt-4">
                  Đơn Vị <span className="gradient-text">Tổ Chức</span>
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 gap-8">
              {organizers.map((org, i) => (
                <ScrollReveal
                  key={org.id}
                  direction={i % 2 === 0 ? 'left' : 'right'}
                  delay={i % 2 === 0 ? 0 : 100}
                  duration={600}
                  distance={30}
                  className="h-full"
                >
                  <div className="group bg-white/90 backdrop-blur-sm p-6 md:p-8 rounded-2xl border border-[#ddd4ff] hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 hover:border-primary/30 transition-all duration-300 h-full">
                    <div className="h-14 mb-6 flex items-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={org.logo_url}
                        alt={org.name}
                        className="h-full w-auto object-contain"
                      />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-primary group-hover:underline decoration-primary/40">
                      {org.name}
                    </h3>
                    {org.description && (
                      <p className="text-slate-500 leading-relaxed text-sm">
                        {org.description}
                      </p>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── SPONSORS ────────────────────────────────────────────── */}
      {sponsors.length > 0 && (
        <section className="section-divider py-16 md:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <ScrollReveal direction="up" duration={600}>
              <div className="text-center mb-14">
                <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/8 px-4 py-1.5 rounded-full">
                  Đồng Hành
                </span>
                <h2 className="text-3xl md:text-5xl font-bold mt-4">
                  Nhà <span className="gradient-text">Tài Trợ</span>
                </h2>
              </div>
            </ScrollReveal>

            {/* Nhà Tài Trợ Chính */}
            {mainSponsors.length > 0 && (
              <ScrollReveal direction="up" delay={100} duration={600}>
                <div className="mb-14">
                  <h3 className="text-center text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">
                    Nhà Tài Trợ Chính
                  </h3>
                  <div className="flex flex-col md:flex-row flex-wrap items-stretch justify-between gap-6 md:gap-8">
                    {mainSponsors.map(sponsor => (
                      <SponsorCard key={sponsor.id} sponsor={sponsor} isMain={true} />
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            )}

            {/* Đồng Tài Trợ */}
            {coSponsors.length > 0 && (
              <ScrollReveal direction="up" delay={200} duration={600}>
                <div>
                  <h3 className="text-center text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">
                    Đồng Tài Trợ
                  </h3>
                  <div className="flex flex-col md:flex-row flex-wrap items-stretch justify-between gap-6 md:gap-8">
                    {coSponsors.map(sponsor => (
                      <SponsorCard key={sponsor.id} sponsor={sponsor} />
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            )}
          </div>
        </section>
      )}

      {/* ─── CONTACT ─────────────────────────────────────────────── */}
      <section
        id="contact"
        className="relative py-16 md:py-28 overflow-hidden bg-gradient-to-br from-[#080622] via-[#17104a] to-[#2b0d4e] text-white"
      >
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute top-0 right-0 w-80 h-80 bg-white/8 rounded-full blur-3xl animate-glow-pulse" />
        <div className="pointer-events-none absolute bottom-0 left-0 w-80 h-80 bg-secondary/25 rounded-full blur-3xl animate-glow-pulse delay-300" />
        <div className="pointer-events-none absolute inset-0 dot-grid opacity-10" />

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10 text-center">
          <ScrollReveal direction="up" duration={700}>
            <span className="text-xs font-bold uppercase tracking-widest bg-white/15 px-4 py-1.5 rounded-full">
              Liên Hệ
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mt-6 mb-4">
              Tham Gia <span className="text-white/80">ROBOCUS 2026</span>
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto mb-12">
              Để lại thông tin để nhận thông báo mới nhất về ngày đăng ký và
              lịch thi đấu.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={200} duration={600}>
            <RegisterCTA />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
