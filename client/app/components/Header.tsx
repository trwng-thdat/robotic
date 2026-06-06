'use client';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { href: '/#intro', label: 'Giới Thiệu' },
  { href: '/#about', label: 'Về Cuộc Thi' },
  { href: '/news', label: 'Tin Tức' },
  { href: '/#rules', label: 'Thể Lệ' },
  { href: '/#timeline', label: 'Timeline' },
  { href: '/#history', label: 'Lịch Sử' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll(); // Check on mount
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || !isHome
          ? 'bg-[#14093c]/90 backdrop-blur-xl shadow-lg shadow-black/20 border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 group"
          aria-label="ROBOCUS trang chủ"
        >
          <Image
            src="/images/robocus2026-logo-01.png"
            alt="ROBOCUS 2026 Logo"
            width={140}
            height={40}
            className="h-10 w-auto object-contain brightness-0 invert transition-all duration-500 group-hover:opacity-80"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 group ${
                scrolled || !isHome
                  ? 'text-white/80 hover:text-white hover:bg-white/10'
                  : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}
            >
              {link.label}
              <span
                className={`absolute bottom-1 left-3 right-3 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 rounded-full ${
                  scrolled || !isHome ? 'bg-secondary' : 'bg-white'
                }`}
              />
            </Link>
          ))}

          <Link
            href="https://docs.google.com/forms/d/e/1FAIpQLSfpBvlNYG1vE2jXkYRRDni5sm0zloHOA_N7_oST4WVNq03thQ/viewform?usp=dialog"
            className={`ml-3 px-4 py-2 text-sm font-semibold rounded-lg hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 ${
              scrolled || !isHome
                ? 'bg-white/10 text-white border border-white/20 hover:bg-secondary hover:border-secondary'
                : 'bg-white/15 text-white border border-white/30 hover:bg-white/25 backdrop-blur-sm'
            }`}
          >
            Đăng Ký
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className={`md:hidden w-9 h-9 flex items-center justify-center rounded-lg transition ${
            scrolled
              ? 'hover:bg-white/10 text-white'
              : 'hover:bg-white/10 text-white'
          }`}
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
        <div className="border-t border-white/10 bg-[#14093c]/95 backdrop-blur-xl px-4 py-4 flex flex-col gap-1">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-2.5 text-sm font-medium text-white/80 rounded-lg hover:text-white hover:bg-white/10 transition-all duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/#contact"
            className="mt-2 px-4 py-2.5 bg-secondary text-white text-sm font-semibold rounded-lg text-center hover:bg-secondary/90 transition"
            onClick={() => setIsMenuOpen(false)}
          >
            Đăng Ký
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
