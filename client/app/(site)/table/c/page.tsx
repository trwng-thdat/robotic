'use client';

import React, { useState } from 'react';
import {
  ChevronDown,
  Trophy,
  Users,
  Zap,
  CheckCircle2,
  BookOpen,
  Play,
  Target,
  Cpu,
  Gamepad2,
  Grid3x3,
  AlertTriangle,
} from 'lucide-react';
import Link from 'next/link';
import { StageRulesDisplay } from '@/app/(site)/components/stage-rules-display';

export default function TableCDetail() {
  const [expandedSection, setExpandedSection] = useState<number | null>(0);

  return (
    <div className="bg-white text-foreground min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50 py-16 md:py-24">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl translate-y-1/2" />

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="text-center md:text-left flex-1">
              <span className="text-sm font-bold text-emerald-600 uppercase tracking-widest">
                Bảng Thi Nâng Cao
              </span>
              <h1 className="text-5xl md:text-6xl font-bold mt-4 mb-4">
                BẢNG <span className="text-emerald-600">C</span>
              </h1>
              <p className="text-xl text-slate-600 max-w-2xl">
                Dành cho những thí sinh muốn thử thách bản thân với công nghệ
                robotics tiên tiến. Tư duy chiến thuật và phối hợp là chìa khóa
                thành công!
              </p>
            </div>
            <div className="w-32 h-32 md:w-48 md:h-48 rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-500 p-1">
              <div className="w-full h-full rounded-3xl bg-white flex items-center justify-center text-emerald-600 text-8xl font-black">
                C
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Theme Overview */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-4xl font-bold mb-12 text-center text-balance">
            Chủ Đề: Phối Hợp Robot
          </h2>
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-emerald-50 to-teal-50 p-8 md:p-12 rounded-3xl border-2 border-emerald-200">
            <p className="text-lg text-slate-700 leading-relaxed">
              Trong một thế giới ngày càng hiện đại, ROBOT không chỉ nhận sự
              điều khiển của con người mà còn cần khả năng phối hợp thông minh
              giữa điều khiển và tự động để giải quyết những thử thách phức tạp.
              Bảng C là sân chơi nơi các đội sẽ thiết kế và lập trình những
              chiếc xe điều khiển và tự hành bằng vi mạch để cùng nhau thực hiện
              chuỗi nhiệm vụ phối hợp đa dạng.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed mt-4">
              Tốc độ, độ chính xác và sự phối hợp chính là chìa khóa chiến
              thắng. Đây không chỉ là một thử thách kỹ thuật, mà còn là nơi thể
              hiện tư duy chiến thuật, khả năng phối hợp nhuần nhuyễn và sự sáng
              tạo của các bạn trẻ yêu công nghệ.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Facts */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold mb-12 text-center">
            Thông Tin Cơ Bản
          </h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-2xl border border-border hover:border-emerald-600 hover:shadow-lg transition group">
              <Users
                className="text-emerald-600 mb-4 group-hover:scale-110 transition"
                size={28}
              />
              <div className="text-sm text-slate-600 mb-1 font-semibold">
                Kích Cỡ Đội
              </div>
              <div className="font-bold text-xl mb-2 text-foreground">
                1 thành viên
              </div>
              <div className="text-xs text-slate-500">+ 1 Huấn luyện viên</div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-border hover:border-emerald-600 hover:shadow-lg transition group">
              <Cpu
                className="text-teal-600 mb-4 group-hover:scale-110 transition"
                size={28}
              />
              <div className="text-sm text-slate-600 mb-1 font-semibold">
                Robot Cần Xây Dựng
              </div>
              <div className="font-bold text-xl mb-2 text-foreground">
                2 Chiếc
              </div>
              <div className="text-xs text-slate-500">Tự hành + Điều khiển</div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-border hover:border-emerald-600 hover:shadow-lg transition group">
              <Trophy
                className="text-yellow-600 mb-4 group-hover:scale-110 transition"
                size={28}
              />
              <div className="text-sm text-slate-600 mb-1 font-semibold">
                Hình Thức Thi
              </div>
              <div className="font-bold text-xl mb-2 text-foreground">
                Đối Kháng
              </div>
              <div className="text-xs text-slate-500">
                1v1 trên bản đồ duy nhất
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Robot Specifications */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-4xl font-bold mb-12 text-center">
            Thông Số Kỹ Thuật Robot
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Robot 1 */}
            <div className="bg-gradient-to-br from-emerald-50 to-transparent p-8 rounded-2xl border-2 border-emerald-300 hover:shadow-lg transition">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Zap className="text-emerald-600" size={28} />
                Robot 1: Tự Hành
              </h3>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg border border-emerald-200">
                  <p className="text-sm text-slate-600 font-semibold mb-1">
                    Kích Thước Tối Đa
                  </p>
                  <p className="font-bold text-foreground">
                    15 cm × 15 cm × 10 cm
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-emerald-200">
                  <p className="text-sm text-slate-600 font-semibold mb-1">
                    Chức Năng Chính
                  </p>
                  <ul className="space-y-2 text-slate-700 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle2
                        size={16}
                        className="text-emerald-600 flex-shrink-0 mt-0.5"
                      />
                      Di chuyển qua mê cung
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2
                        size={16}
                        className="text-emerald-600 flex-shrink-0 mt-0.5"
                      />
                      Vận chuyển vật phẩm
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2
                        size={16}
                        className="text-emerald-600 flex-shrink-0 mt-0.5"
                      />
                      Đến vị trí giao nhận
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Robot 2 */}
            <div className="bg-gradient-to-br from-teal-50 to-transparent p-8 rounded-2xl border-2 border-teal-300 hover:shadow-lg transition">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Gamepad2 className="text-teal-600" size={28} />
                Robot 2: Điều Khiển
              </h3>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg border border-teal-200">
                  <p className="text-sm text-slate-600 font-semibold mb-1">
                    Kích Thước Tối Đa
                  </p>
                  <p className="font-bold text-foreground">
                    25 cm × 15 cm × 10 cm
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-teal-200">
                  <p className="text-sm text-slate-600 font-semibold mb-1">
                    Chức Năng Chính
                  </p>
                  <ul className="space-y-2 text-slate-700 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle2
                        size={16}
                        className="text-teal-600 flex-shrink-0 mt-0.5"
                      />
                      Tìm kiếm vật phẩm
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2
                        size={16}
                        className="text-teal-600 flex-shrink-0 mt-0.5"
                      />
                      Gắp và vận chuyển hàng
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2
                        size={16}
                        className="text-teal-600 flex-shrink-0 mt-0.5"
                      />
                      Vượt qua chướng ngại vật
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StageRulesDisplay group="C" />

      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Thể Lệ Chi Tiết
          </h2>

          <div className="w-full h-[80vh] rounded-2xl overflow-hidden border border-border bg-white shadow">
            <iframe
              src="/tableC.pdf"
              className="w-full h-full"
              title="Table C Rules PDF"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
