'use client';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const NAV_LINKS = [
  { href: '/#intro',    label: 'Giới Thiệu' },
  { href: '/#about',   label: 'Về Cuộc Thi' },
  { href: '/news',     label: 'Tin Tức' },
  { href: '/#rules',   label: 'Thể Lệ' },
  { href: '/#timeline',label: 'Timeline' },
  { href: '/#history', label: 'Lịch Sử' },
  { href: '/#contact', label: 'Liên Hệ' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-sm border-b border-border/60'
          : 'bg-white border-b border-border'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group" aria-label="ROBOCUS trang chủ">
          <Image
            src="/images/robocus2026-logo-01.png"
            alt="ROBOCUS 2026 Logo"
            width={140}
            height={40}
            className="h-10 w-auto object-contain transition-opacity group-hover:opacity-80"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative px-3 py-2 text-sm font-medium text-slate-700 rounded-lg hover:text-primary hover:bg-primary/5 transition-all duration-200 group"
            >
              {link.label}
              <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-200 rounded-full" />
            </Link>
          ))}

          <Link
            href="/#contact"
            className="ml-3 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary/90 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
          >
            Đăng Ký
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:bg-slate-100 transition"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isMenuOpen ? 'max-h-[480px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="border-t border-border bg-white/95 backdrop-blur-sm px-4 py-4 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-2.5 text-sm font-medium text-slate-700 rounded-lg hover:text-primary hover:bg-primary/5 transition-all duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="/#contact"
            className="mt-2 px-4 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg text-center hover:bg-primary/90 transition"
            onClick={() => setIsMenuOpen(false)}
          >
            Đăng Ký
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
