'use client';

import { AdminSidebar } from '@/app/components/admin-sidebar';
import { Search } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Skeleton } from '@/components/ui/skeleton';

interface StageRule {
  id: string;
  stage: string;
  group: string;
  html_content: string;
  created_at: string;
  updated_at: string;
}

export default function StageRulesPage() {
  const [rules, setRules] = useState<StageRule[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchRules = async () => {
    try {
      const res = await fetch('/api/stage-rules');
      if (!res.ok) {
        throw new Error(`API error: ${res.status}`);
      }
      const data = await res.json();
      if (Array.isArray(data)) {
        setRules(data);
      } else {
        console.error('API returned non-array response:', data);
        toast.error('Dữ liệu không hợp lệ');
        setRules([]);
      }
    } catch (err) {
      toast.error('Lỗi khi tải luật lệ');
      console.error(err);
      setRules([]);
    }
  };

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      await fetchRules();
      setIsLoading(false);
    };
    load();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Bạn chắc chắn muốn xóa?')) return;
    try {
      await fetch(`/api/stage-rules/${id}`, { method: 'DELETE' });
      toast.success('Xóa thành công');
      setRules(prev => prev.filter(r => r.id !== id));
    } catch (error) {
      toast.error('Xóa thất bại');
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <h1 className="text-3xl font-bold">Quản lý Luật Lệ Giai Đoạn</h1>
        <p className="text-muted-foreground text-sm mt-3">
          Tạo, chỉnh sửa và quản lý luật lệ cho các giai đoạn cuộc thi
        </p>

        <div className="w-full flex mt-5 gap-3">
          <div className="flex border border-gray-300 rounded-md p-2 mt-3 flex-1 gap-2">
            <Search className="text-muted-foreground w-5 h-5" />
            <input
              type="text"
              placeholder="Tìm kiếm luật lệ"
              className="border-none outline-none flex-1"
            />
          </div>
          <Link href="/admin/stage-rules/create">
            <button className="bg-primary text-white px-4 py-2 rounded-md mt-3 hover:opacity-90">
              + Luật Lệ Mới
            </button>
          </Link>
        </div>

        <div className="mt-6 grid gap-4">
          {isLoading ? (
            [...Array(3)].map((_, i) => <Skeleton key={i} className="h-24" />)
          ) : rules.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              Chưa có luật lệ nào
            </p>
          ) : (
            rules.map(rule => (
              <div
                key={rule.id}
                className="border rounded-lg p-4 hover:bg-muted transition"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-lg">{rule.stage}</h3>
                  <span className="bg-primary text-white px-3 py-1 rounded text-sm font-semibold">
                    Bảng {rule.group}
                  </span>
                </div>
                <div
                  className="text-sm text-muted-foreground mt-2 line-clamp-2"
                  dangerouslySetInnerHTML={{ __html: rule.html_content }}
                />
                <div className="flex gap-2 mt-4">
                  <Link href={`/admin/stage-rules/${rule.id}/edit`}>
                    <button className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600">
                      Sửa
                    </button>
                  </Link>
                  <button
                    onClick={() => handleDelete(rule.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
