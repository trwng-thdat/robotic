'use client';

import React, { useState } from 'react';
import {
  Menu,
  X,
  Calendar,
  ArrowLeft,
  User,
  Share2,
  Facebook,
  Twitter,
} from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

type NewsItem = {
  title: string;
  date: string;
  year: string;
  author: string;
  thumbnail: string;
  contentHtml: string;
};

const newsData: Record<string, NewsItem> = {
  'khoi-tranh-cuoc-thi-techbot-2026': {
    title: 'Khởi tranh cuộc thi TECHBOT 2026',
    date: '01 Tháng 02',
    year: '2026',
    author: 'Câu lạc bộ Robotics-IoT, VNUHCM-US',
    thumbnail: `/images/test.png`,
    contentHtml: `
    <figure>
        <img 
          src="/images/test.png" 
          alt="Robot thi đấu TECHBOT"
          loading="lazy"
        />
        <figcaption>
          Robot tự hành trong vòng thi TECHBOT
        </figcaption>
      </figure> 

      <p>
        Chính thức khởi tranh cuộc thi Giải pháp Sáng tạo Robot 
        <strong>TECHBOT 2026</strong> do CLB Robotics-IoT VNUHCM-US tổ chức thực hiện 
        với sự đồng hành của Trung tâm đào tạo quốc tế ITEC và 
        Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM.
      </p>

      <p>
        TECHBOT là một sân chơi lớn dành cho các tài năng trẻ yêu thích lĩnh vực robot 
        và công nghệ, mang lại cơ hội để các sinh viên thể hiện khả năng sáng tạo, 
        kỹ năng kỹ thuật và khả năng làm việc nhóm thông qua việc thiết kế và xây dựng 
        các robot thông minh và ứng dụng trong thực tế.
      </p>

      <blockquote>
        ThS. Cao Xuân Nam - Chủ nhiệm CLB Robotics-IoT, giảng viên Khoa CNTT 
        Trường Đại học Khoa học Tự nhiên, VNUHCM-US, chia sẻ: 
        “Chúng tôi rất vinh dự được đồng hành cùng các bạn trẻ trong hành trình 
        khám phá và phát triển sáng tạo. TECHBOT không chỉ là một cuộc thi, 
        mà còn là một cơ hội để kết nối và chia sẻ kiến thức, kinh nghiệm giữa 
        các tài năng trẻ và các chuyên gia hàng đầu trong ngành.”
      </blockquote>

      <p>
        Đặc biệt, TECHBOT cũng đã nhận được sự ủng hộ từ 
        Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM, một trong những trường đại học 
        hàng đầu Việt Nam với mục tiêu tạo ra những nguồn nhân lực chất lượng cao 
        trong lĩnh vực khoa học tự nhiên và công nghệ.
      </p>

      <p>
        Để tiếp nối thành công, CLB Robotics-IoT chính thức phát động cuộc thi 
        TECHBOT 2026 cùng với sự đồng hành của các nhà tài trợ. 
        Cuộc thi TECHBOT 2026 dự kiến sẽ khởi động từ tháng 2 năm 2026 
        và chính thức diễn ra vào tháng 4 năm 2026, với hàng loạt các hoạt động 
        như thiết kế, lập trình, thử nghiệm và trình bày ý tưởng trước ban giám khảo.
      </p>

      <p>
        Các thí sinh sẽ được đánh giá dựa trên sự sáng tạo, tính ứng dụng và hiệu suất 
        của robot mà họ tạo ra. TECHBOT không chỉ là cuộc thi, mà còn là cơ hội để tạo ra 
        những ý tưởng đột phá, khám phá và phát triển tài năng trong lĩnh vực robot hóa 
        và trí tuệ nhân tạo, góp phần nâng cao năng lực cạnh tranh và sáng tạo của 
        người trẻ Việt Nam trong cộng đồng quốc tế.
      </p>

      <p>
        Chúng tôi hy vọng rằng TECHBOT 2026 sẽ tiếp tục mang lại những trải nghiệm 
        đáng nhớ và kích thích sự phát triển sáng tạo của tương lai đất nước.
      </p>
    `,
  },
  'test-html-tags': {
    title: 'Bài test render HTML nâng cao',
    date: '06 Tháng 02',
    year: '2026',
    author: 'Dev Team',
    thumbnail: `/images/test.png`,
    contentHtml: `
      <p>
        Đây là đoạn mở đầu. Bài viết này dùng để 
        <mark>test các thẻ HTML ít gặp</mark> 
        trong trang tin tức.
      </p>

      <hr />

      <h2>1. Hình ảnh + caption</h2>

      <figure>
        <img 
          src="/images/news-1.jpg" 
          alt="Robot thi đấu TECHBOT"
          loading="lazy"
        />
        <figcaption>
          Robot tự hành trong vòng thi TECHBOT
        </figcaption>
      </figure>

      <h2>2. Highlight thông tin quan trọng</h2>

      <aside>
        <strong>Thông tin nhanh:</strong>
        <ul>
          <li>⏰ Thời gian: Tháng 4 / 2026</li>
          <li>📍 Địa điểm: ĐH Khoa học Tự nhiên</li>
          <li>🤖 Chủ đề: Robot & AI</li>
        </ul>
      </aside>

      <h2>3. Quote + cite</h2>

      <blockquote>
        TECHBOT không chỉ là cuộc thi, mà là nơi khơi nguồn sáng tạo
        cho thế hệ kỹ sư trẻ Việt Nam.
        <cite>— Ban tổ chức TECHBOT</cite>
      </blockquote>

      <h2>4. Code block trong bài báo</h2>

      <pre><code>
const robot = {
  speed: 10,
  sensors: ['camera', 'lidar'],
  ai: true
};
      </code></pre>

      <h2>5. Bảng dữ liệu</h2>

      <table>
        <thead>
          <tr>
            <th>Năm</th>
            <th>Số đội</th>
            <th>Cấp độ</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>2023</td>
            <td>40</td>
            <td>Khởi đầu</td>
          </tr>
          <tr>
            <td>2024</td>
            <td>50+</td>
            <td>Mở rộng</td>
          </tr>
          <tr>
            <td>2026</td>
            <td>?</td>
            <td>Đột phá</td>
          </tr>
        </tbody>
      </table>

      <details>
        <summary>Xem thêm chi tiết kỹ thuật</summary>
        <p>
          Các đội được khuyến khích áp dụng AI, Computer Vision
          và Embedded Systems trong thiết kế robot.
        </p>
      </details>

      <p>
        Kết thúc bài test. Nếu mày thấy mọi thứ render đẹp,
        nghĩa là hệ thống HTML của mày đã <strong>OK cho production</strong>.
      </p>
    `,
  },
};

export default function NewsDetailPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const params = useParams();
  const slug = params.slug as string;
  const news = newsData[slug];

  if (!news) {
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
    <div className="bg-background text-foreground min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted py-12 md:py-16">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl translate-y-1/2" />

        <div className="max-w-4xl mx-auto px-4 md:px-6 relative z-10">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition mb-6"
          >
            <ArrowLeft size={18} />
            <span>Quay lại tin tức</span>
          </Link>

          {/* <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full mb-4">
            {news.category}
          </span> */}

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance leading-tight">
            {news.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
            <div className="flex items-center gap-2">
              <User size={16} />
              <span className="text-sm">{news.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              <span className="text-sm">
                {news.date}, {news.year}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <article
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: news.contentHtml }}
          />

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

      <section className="py-12 md:py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">
            Tin Tức Liên Quan
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(newsData)
              .filter(([key]) => key !== slug)
              .slice(0, 3)
              .map(([key, item]) => (
                <Link href={`/news/${key}`} key={key} className="group">
                  <article className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg hover:border-primary/50 transition-all duration-300">
                    <div className="relative h-40 overflow-hidden">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 text-muted-foreground text-xs mb-2">
                        <Calendar size={12} />
                        <span>
                          {item.date}, {item.year}
                        </span>
                      </div>
                      <h3 className="font-bold group-hover:text-primary transition-colors line-clamp-2">
                        {item.title}
                      </h3>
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
