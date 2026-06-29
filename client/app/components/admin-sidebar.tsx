'use client';

import { Button } from '@/components/ui/button';
import {
  Building2,
  Calendar,
  ClipboardList,
  Handshake,
  Images,
  LogOut,
  Menu,
  Newspaper,
  Table2,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { href: '/admin/news', label: 'News', icon: Newspaper },
    { href: '/admin/album', label: 'Album', icon: Images },
    { href: '/admin/timeline', label: 'Timeline', icon: Calendar },
    { href: '/admin/tables', label: 'Tables', icon: Table2 },
    { href: '/admin/organizers', label: 'Organizers', icon: Building2 },
    { href: '/admin/sponsors', label: 'Sponsors', icon: Handshake },
    { href: '/admin/register', label: 'Requests', icon: ClipboardList },
  ];

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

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
        className={`fixed left-0 top-0 h-screen w-64 bg-card border-r border-border transition-transform duration-300 md:translate-x-0 z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-border flex flex-col gap-2">
          <Image
            src="/images/robocus2026-logo-01.png"
            alt="ROBOCUS 2026"
            width={160}
            height={45}
            className="h-10 w-auto object-contain"
            priority
          />
          <p className="text-xs text-muted-foreground font-semibold uppercase tracking-widest pl-1 mt-1">
            Admin 2026
          </p>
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
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  active
                    ? 'bg-primary text-white shadow-md shadow-primary/20'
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
            className="w-full gap-2 bg-transparent text-slate-700 border-slate-200 hover:bg-slate-50 hover:text-slate-900 transition-colors"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </aside>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
