import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Roboto } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'ROBOCUS 2026 — Cuộc Thi Robotics HCMUS',
  description:
    'ROBOCUS là cuộc thi giải pháp sáng tạo Robot dành cho học sinh đam mê công nghệ và robotics, do CLB Robotics – IoT Trường ĐH Khoa học Tự nhiên ĐHQG-HCM tổ chức.',
};

const roboto = Roboto({
  subsets: ['latin', 'vietnamese'],
  weight: ['300', '400', '500', '700', '900'],
  variable: '--font-roboto',
  display: 'swap',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased ${roboto.className}`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
