'use client';

import { AdminSidebar } from '@/app/components/admin-sidebar';
import { Search, Plus, Edit2, Trash2, BookOpen } from 'lucide-react';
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
    <div className="flex min-h-screen bg-slate-50/50">
      <AdminSidebar />
      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Quản lý Luật Lệ Giai Đoạn</h1>
          <p className="text-muted-foreground text-sm mt-2">
            Tạo, chỉnh sửa và quản lý luật lệ cho các giai đoạn cuộc thi
          </p>

          <div className="w-full flex items-center mt-6 gap-4">
            <div className="flex items-center border border-slate-200 bg-white rounded-xl px-4 py-2.5 flex-1 gap-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all shadow-sm">
              <Search className="text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Tìm kiếm luật lệ..."
                className="border-none outline-none flex-1 text-slate-800 placeholder-slate-400 text-sm"
              />
            </div>
            <Link href="/admin/stage-rules/create">
              <button className="bg-primary text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer text-sm">
                <Plus size={16} />
                Luật Lệ Mới
              </button>
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {isLoading ? (
              [...Array(4)].map((_, i) => (
                <div key={i} className="bg-white border border-slate-100 rounded-2xl p-6 space-y-4 shadow-sm animate-pulse">
                  <div className="flex justify-between">
                    <Skeleton className="h-6 w-1/3 rounded-md" />
                    <Skeleton className="h-6 w-20 rounded-full" />
                  </div>
                  <Skeleton className="h-16 w-full rounded-md" />
                  <div className="flex gap-2">
                    <Skeleton className="h-9 w-20 rounded-xl" />
                    <Skeleton className="h-9 w-20 rounded-xl" />
                  </div>
                </div>
              ))
            ) : rules.length === 0 ? (
              <div className="col-span-full border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center bg-white shadow-sm">
                <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500 font-medium">Chưa có luật lệ nào được tạo</p>
                <p className="text-slate-400 text-sm mt-1">Bấm nút "Luật Lệ Mới" phía trên để bắt đầu</p>
              </div>
            ) : (
              rules.map(rule => {
                const groupUpper = rule.group.toUpperCase();
                let badgeStyle = 'bg-blue-50 text-blue-600 border-blue-100';
                if (groupUpper === 'B') {
                  badgeStyle = 'bg-red-50 text-red-600 border-red-100';
                } else if (groupUpper === 'C') {
                  badgeStyle = 'bg-emerald-50 text-emerald-600 border-emerald-100';
                }

                return (
                  <div
                    key={rule.id}
                    className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300 relative overflow-hidden group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-4">
                        <h3 className="font-bold text-xl text-slate-800 group-hover:text-primary transition-colors">
                          {rule.stage}
                        </h3>
                        <span className={`px-3 py-1 rounded-full border text-xs font-bold ${badgeStyle}`}>
                          Bảng {groupUpper}
                        </span>
                      </div>
                      <div
                        className="text-sm text-slate-500 line-clamp-3 leading-relaxed bg-slate-50/50 p-4 rounded-xl border border-slate-100/60"
                        dangerouslySetInnerHTML={{ __html: rule.html_content }}
                      />
                    </div>
                    
                    <div className="flex gap-3 mt-6 pt-4 border-t border-slate-100">
                      <Link href={`/admin/stage-rules/${rule.id}/edit`}>
                        <button className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-50 text-slate-700 hover:bg-primary hover:text-white border border-slate-200 hover:border-transparent rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer">
                          <Edit2 size={14} />
                          Sửa
                        </button>
                      </Link>
                      <button
                        onClick={() => handleDelete(rule.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border border-red-100 hover:border-transparent rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer"
                      >
                        <Trash2 size={14} />
                        Xóa
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
