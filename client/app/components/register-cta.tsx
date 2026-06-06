'use client';

import { ExternalLink, ClipboardCheck } from 'lucide-react';

export function RegisterCTA() {
  const googleFormUrl =
    'https://docs.google.com/forms/d/e/1FAIpQLSfpBvlNYG1vE2jXkYRRDni5sm0zloHOA_N7_oST4WVNq03thQ/viewform?usp=dialog';

  return (
    <div className="max-w-xl mx-auto rounded-3xl border border-white/20 bg-white/10 backdrop-blur-md p-8 md:p-10 text-center shadow-2xl shadow-black/10 relative overflow-hidden group transition-all duration-300 hover:border-white/30 hover:shadow-white/5">
      {/* Background soft glows inside the card */}
      <div className="absolute -top-24 -left-24 w-48 h-48 bg-white/5 rounded-full blur-3xl pointer-events-none group-hover:bg-white/10 transition-colors duration-500" />
      <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-white/5 rounded-full blur-3xl pointer-events-none group-hover:bg-white/10 transition-colors duration-500" />

      <div className="relative z-10 flex flex-col items-center">
        {/* Animated Badge Icon */}
        <div className="mb-6 flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 border border-white/15 text-white shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 ease-out">
          <ClipboardCheck className="w-8 h-8 text-white" strokeWidth={1.5} />
        </div>

        {/* Title */}
        <h3 className="text-xl md:text-2xl font-bold mb-3 text-white tracking-wide">
          Biểu Mẫu Đăng Ký ROBOCUS 2026
        </h3>

        {/* Description */}
        <p className="text-white/80 text-sm md:text-base mb-8 max-w-sm leading-relaxed">
          Đăng ký thông tin trực tuyến để chính thức ghi danh tham gia và nhận các thông báo mới nhất về lịch trình thi đấu.
        </p>

        {/* Action Button */}
        <a
          href={googleFormUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shimmer-btn inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-white font-semibold rounded-xl border border-white/20 shadow-lg hover:shadow-white/10 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 group/btn w-full sm:w-auto text-sm md:text-base cursor-pointer"
        >
          <span>Mở Form Đăng Ký</span>
          <ExternalLink
            size={16}
            className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200"
          />
        </a>
      </div>
    </div>
  );
}
