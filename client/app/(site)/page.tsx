import React from 'react';
import { ChevronDown, Calendar } from 'lucide-react';
import Link from 'next/link';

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
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error fetching timelines:', error);
    return [];
  }
}

/**
 * RulesCard Component - Client Component để handle click navigation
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
    <Link href={path} className="group relative cursor-pointer block">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-secondary rounded-3xl opacity-0 group-hover:opacity-100 transition blur" />
      <div className="relative bg-white p-8 rounded-3xl border-2 border-primary hover:shadow-xl transition">
        <div className="text-6xl font-black text-primary/20 mb-4">{letter}</div>
        <h3 className="text-2xl font-bold mb-3">{title}</h3>
        <p className="text-slate-600 mb-6">{desc}</p>
        <button className="text-primary font-semibold hover:text-primary/80 transition flex items-center gap-2">
          Tìm hiểu thêm{' '}
          <ChevronDown
            size={18}
            className="group-hover:translate-y-1 transition"
          />
        </button>
      </div>
    </Link>
  );
}

/**
 * TimelineClient Component - Client Component để handle interactivity
 */
function TimelineClient({ timelines }: { timelines: any[] }) {
  if (!timelines || timelines.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 max-w-3xl mx-auto">
        <div className="text-center space-y-4 border-2 border-dashed border-slate-300 rounded-2xl p-8 md:p-12 bg-slate-50/50">
          <Calendar className="w-16 h-16 text-slate-400 mx-auto" />
          <p className="text-lg font-semibold text-slate-700">
            Các mốc thời gian sự kiện đang được Ban Tổ Chức cập nhật
          </p>
          <p className="text-slate-600">Vui lòng quay lại sau nhé!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {timelines.map((item, i) => (
        <div key={item.id || i} className="flex gap-6">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
              {i + 1}
            </div>
            {i < timelines.length - 1 && (
              <div className="w-1 h-20 bg-gradient-to-b from-primary to-primary/20 mt-2" />
            )}
          </div>
          <div className="pb-8">
            <div className="text-sm font-bold text-primary uppercase tracking-widest mb-1">
              {item.date}
            </div>
            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
            <p className="text-slate-600">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * HomePage - Server Component
 */

export default async function Home() {
  const timelines = await getTimelines();

  return (
    <div className="bg-white text-foreground min-h-screen">
      {/* Navigation */}

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-white to-slate-50 py-20 md:py-32">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl translate-y-1/2" />

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="text-sm font-bold text-primary uppercase tracking-wider">
                  CUỘC THI ROBOTICS
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-balance leading-tight">
                ROBOCUS <span className="text-primary">2026</span>
              </h1>
              <p className="text-xl text-slate-600">
                Sáng tạo, Đổi mới, Chinh phục. Sân chơi công nghệ dành cho những
                bạn đam mê robotics và trí tuệ nhân tạo.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <button className="px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition text-center cursor-pointer">
                  Đăng Ký Ngay
                </button>
                <button className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition text-center cursor-pointer">
                  Tìm Hiểu Thêm
                </button>
              </div>
            </div>

            <div className="relative h-96 md:h-full">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-secondary/10 to-transparent rounded-3xl" />
              <div className="relative flex items-center justify-center h-full">
                <div className="text-6xl md:text-8xl font-black text-primary/20">
                  🤖
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section id="intro" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              ROBOCUS 2026
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Cuộc thi giải pháp sáng tạo Robot ROBOCUS là sân chơi dành cho học
              sinh đam mê công nghệ, lập trình và robotics.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              {
                icon: '⚙️',
                title: 'STEAM',
                desc: 'Tiếp cận kiến thức Khoa học, Công nghệ, Kỹ thuật, Nghệ thuật và Toán học qua trải nghiệm thực hành.',
              },
              {
                icon: '💡',
                title: 'Sáng Tạo',
                desc: 'Không ngừng đổi mới qua từng năm, mang đến sân chơi tri thức đầy thú vị và bứt phá.',
              },
              {
                icon: '🚀',
                title: 'Chinh Phục',
                desc: 'Sân chơi bổ ích để các bạn thử sức, học hỏi và phát triển kỹ năng trong lĩnh vực robotics.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 border border-border rounded-2xl hover:shadow-lg hover:border-primary transition"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Về ROBOCUS 2026</h2>
              <p className="text-lg text-slate-600 mb-6">
                ROBOCUS 2026 là năm thứ 4 tổ chức cuộc thi với nhiều sự đổi mới
                và sáng tạo. Chúng tôi mang đến sân chơi bổ ích, mở rộng quy mô
                và nâng cao chất lượng cuộc thi.
              </p>
              <p className="text-lg text-slate-600 mb-6">
                Với không khí sôi động, cạnh tranh nhưng tràn đầy tinh thần học
                hỏi, ROBOCUS là nơi các bạn trẻ có thể:
              </p>
              <ul className="space-y-3">
                {[
                  'Phát triển kỹ năng lập trình và robotics',
                  'Học hỏi từ các chuyên gia trong lĩnh vực',
                  'Kết nối với những bạn cùng đam mê',
                  'Chinh phục những thử thách mới',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-1">✓</span>
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <div className="bg-white p-8 rounded-2xl border border-border">
                <div className="text-5xl font-bold text-primary mb-2">3</div>
                <div className="text-slate-600">
                  Năm hình thành và phát triển
                </div>
              </div>
              <div className="bg-white p-8 rounded-2xl border border-border">
                <div className="text-5xl font-bold text-primary mb-2">50+</div>
                <div className="text-slate-600">Đội thi đấu tham gia</div>
              </div>
              <div className="bg-white p-8 rounded-2xl border border-border">
                <div className="text-5xl font-bold text-primary mb-2">150+</div>
                <div className="text-slate-600">Thí sinh tham gia</div>
              </div>
              <div className="bg-white p-8 rounded-2xl border border-border">
                <div className="text-5xl font-bold text-primary mb-2">4</div>
                <div className="text-slate-600">Hạng mục thi đấu</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rules Section */}
      <section id="rules" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Thể Lệ Cuộc Thi
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              ROBOCUS 2026 chia thành 3 bảng đấu khác nhau phù hợp với trình độ
              của các bạn.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              {
                letter: 'A',
                title: 'Bảng A',
                desc: 'Dành cho những bạn mới bắt đầu, muốn khám phá thế giới robotics.',
                path: '/table/a',
              },
              {
                letter: 'B',
                title: 'Bảng B',
                desc: 'Dành cho thí sinh có kiến thức cơ bản về lập trình và robotics.',
                path: '/table/b',
              },
              {
                letter: 'C',
                title: 'Bảng C',
                desc: 'Dành cho thí sinh có kinh nghiệm lập trình và robotics nâng cao.',
                path: '/table/c',
              },
            ].map((item, i) => (
              <RulesCard
                key={i}
                letter={item.letter}
                title={item.title}
                desc={item.desc}
                path={item.path}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section id="timeline" className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Timeline Cuộc Thi
            </h2>
            <p className="text-lg text-slate-600">
              Lộ trình sự kiện chính của ROBOCUS 2026
            </p>
          </div>

          <TimelineClient timelines={timelines} />
        </div>
      </section>

      {/* History Section */}
      <section id="history" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Hành Trình ROBOCUS
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Từ lần đầu tiên ra mắt đến nay, ROBOCUS đã trở thành sân chơi lớn
              của cộng đồng robotics.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              {
                year: '2023',
                title: 'ROBOCUS 2023',
                desc: 'Điểm khởi đầu, không chỉ là một cuộc thi, mà là cánh cửa mở ra sân chơi sáng tạo cho những bạn trẻ đam mê robot. Hành trình ấy đã thắp lên ngọn lửa khám phá.',
              },
              {
                year: '2024',
                title: 'ROBOCUS 2024',
                desc: 'Tiếp nối thành công, ROBOCUS 2024 đã mở rộng quy mô với các bảng đấu chuyên sâu hơn. Không khí sôi động, cạnh tranh nhưng tràn đầy tinh thần học hỏi.',
              },
              {
                year: '2025',
                title: 'ROBOCUS 2025',
                desc: 'Năm thứ 3 với nhiều sự đổi mới và sáng tạo. Mang đến sân chơi bổ ích hơn với quy mô lớn hơn và chất lượng tốt hơn. Cũng là kỉ niệm 10 năm thành lập của CLB Robotics - IoT',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-gradient-to-br from-slate-50 to-white p-8 rounded-2xl border border-border hover:shadow-lg transition"
              >
                <div className="text-sm font-bold text-primary uppercase tracking-wider mb-2">
                  {item.year}
                </div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Organizations Section */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Đơn Vị Tổ Chức
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                org: 'CLB Robotics - IoT',
                desc: 'Là lực lượng nòng cốt đứng sau cuộc thi ROBOCUS, tập hợp những sinh viên đam mê công nghệ, sáng tạo và nghiên cứu trong các lĩnh vực robot, lập trình, và Internet vạn vật.',
              },
              {
                org: 'Trung Tâm Đào Tạo Quốc Tế ITEC',
                desc: 'Đơn vị đồng hành hỗ trợ kỹ thuật và chuyên môn, tạo cầu nối giữa sinh viên và môi trường công nghệ toàn cầu thông qua các chương trình đào tạo.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-2xl border border-border hover:shadow-lg hover:border-primary transition"
              >
                <h3 className="text-2xl font-bold mb-3 text-primary">
                  {item.org}
                </h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Liên Hệ Với Chúng Tôi
          </h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto mb-12">
            Có câu hỏi hoặc muốn tìm hiểu thêm về ROBOCUS 2026? Hãy liên hệ với
            chúng tôi.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { icon: '📧', title: 'Email', value: 'ROBOCUS@example.com' },
              { icon: '📱', title: 'Hotline/Zalo', value: '0366.399.748' },
              {
                icon: '📍',
                title: 'Địa Chỉ',
                value: '227 Nguyễn Văn Cừ, TP. Hồ Chí Minh',
              },
            ].map((item, i) => (
              <div key={i} className="bg-white/10 backdrop-blur p-6 rounded-xl">
                <div className="text-3xl mb-2">{item.icon}</div>
                <div className="font-semibold mb-1">{item.title}</div>
                <div className="opacity-90">{item.value}</div>
              </div>
            ))}
          </div>

          <a
            href="https://facebook.com/roboticshcmus"
            className="inline-block px-8 py-3 bg-white text-primary rounded-lg font-semibold hover:bg-slate-100 transition"
          >
            Theo Dõi Fanpage
          </a>
        </div>
      </section>
    </div>
  );
}
