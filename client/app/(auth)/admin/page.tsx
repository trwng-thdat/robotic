'use client';

import { AdminSidebar } from '@/app/components/admin-sidebar';
import { ShieldAlert } from 'lucide-react';

const Page = () => {
  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <h1 className="text-3xl font-bold">Quản lý hệ thống</h1>
        <p className="text-muted-foreground text-sm mt-3">
          Khu vực này chỉ dành cho quản trị viên
        </p>

        <div className="mt-6 rounded-xl border bg-card text-card-foreground p-6 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="rounded-full bg-primary/10 p-3">
              <ShieldAlert className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">Trang dành cho Admin</h2>
              <p className="text-muted-foreground mt-2">
                Để sử dụng các chức năng quản lý bài viết, vui lòng chọn mục phù
                hợp ở thanh sidebar bên trái.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Page;
