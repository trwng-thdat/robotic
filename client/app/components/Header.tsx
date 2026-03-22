'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

const Header = () => {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => router.push('/')}
        >
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-lg">
            T
          </div>
          <span className="font-bold text-xl">ROBOCUS</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/#intro" className="hover:text-primary transition">
            Giới Thiệu
          </Link>
          <Link href="/#about" className="hover:text-primary transition">
            Về Cuộc Thi
          </Link>
          <Link href="/news" className="hover:text-primary transition">
            Tin Tức
          </Link>
          <Link href="/#rules" className="hover:text-primary transition">
            Thể Lệ
          </Link>
          <Link href="/#timeline" className="hover:text-primary transition">
            Timeline
          </Link>
          <Link href="/#history" className="hover:text-primary transition">
            Lịch Sử
          </Link>
          <Link href="/#contact" className="hover:text-primary transition">
            Liên lạc
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-white">
          <div className="px-4 py-4 flex flex-col gap-4">
            <a href="/#intro" className="hover:text-primary transition">
              Giới Thiệu
            </a>
            <a href="/#about" className="hover:text-primary transition">
              Về Cuộc Thi
            </a>
            <a href="/#rules" className="hover:text-primary transition">
              Thể Lệ
            </a>
            <a href="/#timeline" className="hover:text-primary transition">
              Timeline
            </a>
            <a href="/#history" className="hover:text-primary transition">
              Lịch Sử
            </a>
            <a href="/#contact" className="hover:text-primary transition">
              Liên lạc
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
