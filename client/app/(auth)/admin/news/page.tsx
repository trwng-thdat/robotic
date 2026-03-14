import { AdminSidebar } from '@/app/components/admin-sidebar';
import { Search } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

const page = () => {
  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <h1 className="text-3xl font-bold ">Quản lý tin tức</h1>
        <p className="text-muted-foreground text-sm mt-3">
          Tạo, chỉnh sửa và quản lý các bài viết tin tức cho trang web TECHBOT
        </p>

        <div className="w-full flex mt-5 gap-3">
          <div className="flex border border-gray-300 rounded-md p-2 mt-3 flex-1 gap-2">
            <Search className="text-muted-foreground w-5 h-5 items-center" />
            <input
              type="text"
              name=""
              id=""
              placeholder="Tìm kiếm tin tức"
              className="border-none outline-none flex-1"
            />
          </div>
          <Link href="/admin/news/create">
            <button className="bg-primary text-white px-4 py-2 rounded-md mt-3 flex-none hover:cursor-pointer hover:opacity-90">
              + Bài viết mới
            </button>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default page;
