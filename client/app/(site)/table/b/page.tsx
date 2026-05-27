'use client';
import React, { useState, useEffect } from 'react';
import {
  ChevronDown,
  Trophy,
  Users,
  Clock,
  Layers,
  Zap,
  CheckCircle2,
  BookOpen,
  Play,
  Target,
  Rocket,
  AlertCircle,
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

export default function TableBDetail() {
  const [table, setTable] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchTable() {
      try {
        const res = await fetch('/api/tables/name/b');
        if (res.ok) {
          const result = await res.json();
          if (result) {
            setTable(result);
          }
        }
      } catch (error) {
        console.error('Failed to fetch table B:', error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchTable();
  }, []);
  return (
    <div className="bg-white text-foreground min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-secondary/5 via-white to-blue-50 py-16 md:py-24">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl translate-y-1/2" />

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="text-center md:text-left flex-1">
              <span className="text-sm font-bold text-secondary uppercase tracking-widest">
                Bảng Thi Trung Cấp
              </span>
              <h1 className="text-5xl md:text-6xl font-black mt-4 mb-4">
                BẢNG <span className="text-secondary">B</span>
              </h1>
              <p className="text-xl text-slate-600 max-w-2xl">
                Chinh phục không gian sâu: Thiết kế robot tự động để thực hiện
                chuỗi nhiệm vụ khám phá vũ trụ
              </p>
            </div>
            <div className="w-32 h-32 md:w-48 md:h-48 rounded-3xl bg-gradient-to-br from-secondary to-cyan-400 p-1">
              <div className="w-full h-full rounded-3xl bg-white flex items-center justify-center text-secondary text-8xl font-black">
                B
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Theme Overview */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-4xl font-bold mb-12 text-center">
            Chủ Đề: Khám Phá Vũ Trụ
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-secondary/5 to-cyan-400/5 p-8 md:p-12 rounded-3xl border-2 border-secondary/20">
              <p className="text-lg text-slate-700 leading-relaxed mb-4">
                Con người đang bước vào kỷ nguyên chinh phục không gian sâu. Các
                nhóm Robot tiên phong đóng vai trò quan trọng trong việc xây
                dựng các căn cứ không gian, khai thác tài nguyên và đảm bảo sự
                sống cho con người ngoài Trái Đất.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                Trong bảng thi đấu này, các đội sẽ thiết kế robot tự động để
                thực hiện chuỗi nhiệm vụ mô phỏng các hoạt động cần thiết để
                sinh tồn và chinh phục vũ trụ.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Two Groups Section */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-4xl font-bold mb-12 text-center">
            Hai Nhóm Thi Đấu
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* SPIKE Prime */}
            <div className="bg-white p-8 rounded-2xl border-2 border-secondary/30 hover:shadow-lg transition">
              <div className="text-4xl mb-4">🔵</div>
              <h3 className="text-2xl font-bold mb-6">B-SPIKE PRIME</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-secondary mb-2">
                    Kích Thước Robot
                  </p>
                  <p className="text-slate-700">25 cm × 25 cm</p>
                </div>
                <div>
                  <p className="font-semibold text-secondary mb-2">Động Cơ</p>
                  <ul className="text-slate-700 space-y-1">
                    <li>• 2 động cơ trung bình</li>
                    <li>• 1 động cơ lớn</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-secondary mb-2">Cảm Biến</p>
                  <ul className="text-slate-700 space-y-1">
                    <li>• 1 cảm biến màu sắc</li>
                    <li>• 1 cảm biến siêu âm</li>
                    <li>• 1 cảm biến chạm</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Mindstorm EV3 */}
            <div className="bg-white p-8 rounded-2xl border-2 border-cyan-500/30 hover:shadow-lg transition">
              <div className="text-4xl mb-4">🟦</div>
              <h3 className="text-2xl font-bold mb-6">B-MINDSTORM EV3</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-cyan-600 mb-2">
                    Kích Thước Robot
                  </p>
                  <p className="text-slate-700">25 cm × 25 cm</p>
                </div>
                <div>
                  <p className="font-semibold text-cyan-600 mb-2">Động Cơ</p>
                  <ul className="text-slate-700 space-y-1">
                    <li>• 2 động cơ lớn</li>
                    <li>• 1 động cơ trung bình</li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-cyan-600 mb-2">Cảm Biến</p>
                  <ul className="text-slate-700 space-y-1">
                    <li>• 1 cảm biến màu sắc</li>
                    <li>• 1 cảm biến siêu âm</li>
                    <li>• 2 cảm biến chạm</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Facts */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold mb-12 text-center">
            Thông Tin Cơ Bản
          </h2>
          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              {
                icon: Users,
                label: 'Kích Cỡ Đội',
                value: '2 thành viên',
                desc: '+ 1 Huấn luyện viên',
              },
              {
                icon: Clock,
                label: 'Thời Gian Lắp Ráp',
                value: '60 phút',
                desc: 'Trước thi đấu',
              },
              {
                icon: Zap,
                label: 'Lượt Thi Đấu',
                value: '2 lần',
                desc: 'Chính thức',
              },
              {
                icon: Target,
                label: 'Thời Gian / Lượt',
                value: '3 phút',
                desc: 'Tối đa',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="bg-slate-50 p-6 rounded-2xl border border-border hover:border-secondary hover:shadow-lg transition group"
                >
                  <Icon
                    className="text-secondary mb-4 group-hover:scale-110 transition"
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
                src={table?.pdf_url || '/tableB.pdf'}
                className="w-full h-full"
                title="Table B Rules PDF"
              />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
