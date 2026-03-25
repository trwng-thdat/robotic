'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart3,
  Users,
  Calendar,
  Trophy,
  Settings,
  LogOut,
  Menu,
  Newspaper,
  TableOfContents,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    // { href: '/admin', label: 'Dashboard', icon: BarChart3 },
    // { href: '/admin/participants', label: 'Thí Sinh', icon: Users },
    // { href: '/admin/teams', label: 'Đội Thi', icon: Trophy },
    // { href: '/admin/events', label: 'Sự Kiện', icon: Calendar },
    // { href: '/admin/settings', label: 'Cài Đặt', icon: Settings },
    { href: '/admin/news', label: 'Tin Tức', icon: Newspaper },
    { href: '/admin/timeline', label: 'Timeline', icon: Calendar },
    { href: '/admin/stage-rules', label: 'Luật Lệ', icon: TableOfContents },
  ];

  const isActive = (href: string) => pathname === href;

  const handleLogout = async () => {
    await fetch('/api/logout', {
      method: 'POST',
    });

    router.replace('/login');
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 md:hidden"
      >
        <Menu className="w-6 h-6 text-primary" />
      </button>

      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-card border-r border-border transition-transform duration-300 md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-border">
          <h1 className="text-2xl font-bold text-primary">TECHBOT</h1>
          <p className="text-sm text-muted-foreground">Admin 2026</p>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map(item => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  active
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-muted'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <Button
            variant="outline"
            className="w-full gap-2 bg-transparent"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4" />
            Đăng Xuất
          </Button>
        </div>
      </aside>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
