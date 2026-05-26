import Image from 'next/image';
import Link from 'next/link';
import { Facebook, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white">
      {/* Gradient top border */}
      <div className="h-1 w-full bg-gradient-to-r from-primary via-primary/60 to-secondary" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-14">
        <div className="grid md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="inline-block mb-4 hover:opacity-80 transition-opacity">
              <Image
                src="/images/robocus2026-logo-01.png"
                alt="ROBOCUS 2026"
                width={140}
                height={40}
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Sân chơi công nghệ – sáng tạo robot dành cho thế hệ trẻ đam mê STEAM.
            </p>

            {/* Social */}
            <div className="flex gap-3 mt-5">
              <a
                href="https://facebook.com/RoboticsHCMUS"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-primary/80 flex items-center justify-center transition-colors duration-200"
              >
                <Facebook size={16} />
              </a>
              <a
                href="mailto:robotics@hcmus.edu.vn"
                aria-label="Email"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-primary/80 flex items-center justify-center transition-colors duration-200"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Nav links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-5 text-slate-300">
              Điều Hướng
            </h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              {[
                { href: '/#intro',    label: 'Giới Thiệu' },
                { href: '/#about',   label: 'Về Cuộc Thi' },
                { href: '/#rules',   label: 'Thể Lệ' },
                { href: '/#timeline',label: 'Timeline' },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-white transition-colors duration-200">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-5 text-slate-300">
              Bảng Thi
            </h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              {[
                { href: '/table/a', label: 'Bảng A' },
                { href: '/table/b', label: 'Bảng B' },
                { href: '/table/c', label: 'Bảng C' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white transition-colors duration-200">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href="/#history" className="hover:text-white transition-colors duration-200">
                  Lịch Sử
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-5 text-slate-300">
              Liên Hệ
            </h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 flex-shrink-0 text-primary" />
                <span>227 Nguyễn Văn Cừ, P.4, Q.5, TP.HCM</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="flex-shrink-0 text-primary" />
                <a href="tel:+84366399748" className="hover:text-white transition-colors duration-200">
                  0366.399.748
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="flex-shrink-0 text-primary" />
                <a href="mailto:robotics@hcmus.edu.vn" className="hover:text-white transition-colors duration-200">
                  robotics@hcmus.edu.vn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-xs">
          <p>© 2026 ROBOCUS — CLB Robotics IoT, Trường ĐH Khoa học Tự nhiên ĐHQG-HCM</p>
          <div className="flex items-center gap-4">
            <Image
              src="/images/robotics-iot-club-hcmus-logo-new-from-T8-2024-1080x340-01.png"
              alt="CLB Robotics IoT HCMUS"
              width={100}
              height={28}
              className="h-7 w-auto object-contain opacity-50 hover:opacity-80 transition-opacity"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
