'use client';

import React, { useState } from 'react';
import { Menu, X, Calendar, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const newsItems = [
  {
    id: 1,
    slug: 'khoi-tranh-cuoc-thi-techbot-2026',
    title: 'Khởi tranh cuộc thi TECHBOT 2026',
    excerpt:
      'Chính thức khởi tranh cuộc thi Giải pháp Sáng tạo Robot TECHBOT 2026 do CLB Robotics-IoT VNUHCM-US tổ chức thực hiện với sự đồng hành của Trung tâm đào tạo quốc tế ITEC.',
    date: '01 Tháng 02',
    year: '2026',
    category: 'TECHBOT 2026',
    image: '/news-techbot-2026.jpg',
  },
  {
    id: 2,
    slug: 'nhin-lai-cuoc-thi-techbot-2024',
    title: 'Nhìn lại cuộc thi TECHBOT 2024',
    excerpt:
      'Tiếp nối thành công của TECHBOT 2023, TECHBOT 2024 đã mở rộng quy mô với các bảng đấu chuyên sâu hơn, mang đến không khí sôi động và cạnh tranh.',
    date: '20 Tháng 07',
    year: '2024',
    category: 'TECHBOT 2024',
    image: '/news-techbot-2024.jpg',
  },
  {
    id: 3,
    slug: 'ket-qua-chung-ket-techbot-2023',
    title: 'Kết quả chung kết TECHBOT 2023',
    excerpt:
      'Vòng chung kết TECHBOT 2023 đã diễn ra thành công tốt đẹp với sự tham gia của hơn 50 đội thi từ các trường đại học trên cả nước.',
    date: '15 Tháng 08',
    year: '2023',
    category: 'TECHBOT 2023',
    image: '/news-techbot-2023.jpg',
  },
];

export default function NewsPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="bg-background text-foreground min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted py-16 md:py-24">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl translate-y-1/2" />

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center">
            <span className="text-sm font-bold text-primary uppercase tracking-wider">
              TECHBOT NEWS
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-4 text-balance">
              TIN TỨC
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Cập nhật những tin tức mới nhất về cuộc thi TECHBOT
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsItems.map(item => (
              <Link href={`/news/${item.slug}`} key={item.id} className="group">
                <article className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:border-primary/50 transition-all duration-300">
                  <div className="relative h-48 bg-gradient-to-br from-primary/20 via-secondary/10 to-muted overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-6xl font-black text-primary/30 group-hover:scale-110 transition-transform duration-300">
                        T
                      </div>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
                      <Calendar size={14} />
                      <span>
                        {item.date}, {item.year}
                      </span>
                    </div>

                    <h2 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {item.title}
                    </h2>

                    <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
                      {item.excerpt}
                    </p>

                    <div className="flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all">
                      <span>Đọc thêm</span>
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
