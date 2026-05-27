'use client';

import React, { useState, useEffect } from 'react';
import {
  ChevronDown,
  Trophy,
  Users,
  Clock,
  Layers,
  Zap,
  Target,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  Play,
} from 'lucide-react';
import Link from 'next/link';


const isHtmlEmpty = (html: string | null | undefined) => {
  if (!html) return true;
  const trimmed = html.trim();
  return (
    trimmed === '' ||
    trimmed === '<p></p>' ||
    trimmed === '<p><br></p>' ||
    trimmed === '<p>&nbsp;</p>'
  );
};

export default function TableADetail() {
  const [table, setTable] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchTable() {
      try {
        const res = await fetch('/api/tables/name/a');
        if (res.ok) {
          const result = await res.json();
          if (result) {
            setTable(result);
          }
        }
      } catch (error) {
        console.error('Failed to fetch table A:', error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchTable();
  }, []);
  return (
    <div className="bg-white text-foreground min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-r from-primary/5 via-white to-secondary/5 py-16 md:py-24">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl translate-y-1/2" />

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="text-center md:text-left flex-1">
              <span className="text-sm font-bold text-primary uppercase tracking-widest">
                Bảng Thi Nâng Cao
              </span>
              <h1 className="text-5xl md:text-6xl font-black font-family mt-4 mb-4">
                BẢNG <span className="text-primary">A</span>
              </h1>
              <p className="text-xl text-slate-600 max-w-2xl">
                Dành cho những thí sinh có kinh nghiệm lập trình và robotics
                nâng cao. Chinh phục thách thức "Life Beyond Earth"!
              </p>
            </div>
            <div className="w-32 h-32 md:w-48 md:h-48 rounded-3xl bg-gradient-to-br from-primary to-secondary p-1">
              <div className="w-full h-full rounded-3xl bg-white flex items-center justify-center text-primary text-8xl font-black">
                A
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-4xl font-bold mb-12 text-center text-balance">
            Chủ Đề: Life Beyond Earth
          </h2>
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-primary/5 to-secondary/5 p-8 md:p-12 rounded-3xl border-2 border-primary/20">
            <p className="text-lg text-slate-700 leading-relaxed mb-4">
              "Cuộc sống bên ngoài Trái Đất" không còn chỉ là ý tưởng trong các
              bộ phim khoa học viễn tưởng, mà đang dần trở thành một câu hỏi
              nghiêm túc của thời đại:{' '}
              <strong>
                Liệu con người có thể sinh sống và phát triển trên các hành tinh
                khác?
              </strong>
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              Trong tương lai, khi Trái Đất đối mặt với nhiều thách thức như
              biến đổi khí hậu, cạn kiệt tài nguyên, việc tìm kiếm một "ngôi nhà
              thứ hai" cho nhân loại là điều tất yếu. Với chủ đề này, bạn sẽ
              khám phá cách công nghệ robotics có thể giúp xây dựng nền tảng cho
              sự sống trên các hành tinh khác.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold mb-12 text-center">
            Thông Tin Cơ Bản
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: Users,
                label: 'Kích Cỡ Đội',
                value: '2 thành viên',
                desc: 'Mỗi đội + HLV',
              },
              {
                icon: Layers,
                label: 'Bộ Dụng Cụ',
                value: 'Lego Wedo 2.0',
                desc: '2 bộ/đội',
              },
              {
                icon: Clock,
                label: 'Thời Gian Thi Đấu',
                value: '5 phút/trận',
                desc: 'Tối đa',
              },
              {
                icon: Trophy,
                label: 'Hạng Mục',
                value: '2 phần thi',
                desc: 'Thuyết trình + Sa bàn',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="bg-white p-6 rounded-2xl border border-border hover:border-primary hover:shadow-lg transition group"
                >
                  <Icon
                    className="text-primary mb-4 group-hover:scale-110 transition"
                    size={28}
                  />
                  <div className="text-sm text-slate-600 mb-1 font-semibold">
                    {item.label}
                  </div>
                  <div className="font-bold text-xl mb-2 text-foreground">
                    {item.value}
                  </div>
                  <div className="text-xs text-slate-500">{item.desc}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-4xl font-bold mb-12 text-center">
            Bộ Dụng Cụ Thi Đấu
          </h2>
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-primary/5 to-transparent p-8 rounded-2xl border border-primary/20">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Zap className="text-primary" size={28} />
                Lego Wedo 2.0
              </h3>
              <ul className="space-y-4">
                {[
                  'Mỗi đội sử dụng 2 bộ dụng cụ',
                  '1 bộ cho mô hình thuyết trình ý tưởng',
                  '1 bộ cho phần thi đấu sa bàn',
                  'Bộ dụng cụ có thể chứa: 1 Hub, 2 động cơ, 1 cảm biến khoảng cách, 1 cảm biến nghiêng',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2
                      className="text-primary flex-shrink-0 mt-1"
                      size={20}
                    />
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-secondary/5 to-transparent p-8 rounded-2xl border border-secondary/20">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Users className="text-secondary" size={28} />
                Cấu Tạo Đội
              </h3>
              <ul className="space-y-4">
                {[
                  '2 thành viên chính',
                  '1 Huấn luyện viên chính thức',
                  '1 Huấn luyện viên phụ (nếu có)',
                  'Phải tham gia cả 2 vòng thi: Thuyết trình và Sa bàn',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2
                      className="text-secondary flex-shrink-0 mt-1"
                      size={20}
                    />
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>



      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Thể Lệ Chi Tiết
          </h2>

          {table?.html && !isHtmlEmpty(table.html) && (
            <div className="mx-auto max-w-5xl mb-12 rounded-2xl border border-border bg-white p-6 shadow-md md:p-10">
              <article
                className="prose prose-zinc max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-h2:mt-6 prose-h2:text-2xl prose-h3:mt-4 prose-h3:text-xl prose-p:my-4 prose-p:leading-7 prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-blockquote:rounded-r-lg prose-blockquote:border-l-4 prose-blockquote:border-primary/60 prose-blockquote:bg-primary/5 prose-blockquote:px-4 prose-blockquote:py-3 prose-figure:my-6 prose-img:rounded-xl prose-img:border prose-img:border-border prose-table:block prose-table:w-full prose-table:overflow-x-auto prose-th:bg-muted/60 prose-th:px-3 prose-th:py-2 prose-td:px-3 prose-td:py-2"
                dangerouslySetInnerHTML={{ __html: table.html }}
              />
            </div>
          )}

          <div className="w-full h-[80vh] rounded-2xl overflow-hidden border border-border bg-white shadow relative">
            {isLoading ? (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              </div>
            ) : (
              <iframe
                src={table?.pdf_url || '/tableA.pdf'}
                className="w-full h-full"
                title="Table A Rules PDF"
              />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
