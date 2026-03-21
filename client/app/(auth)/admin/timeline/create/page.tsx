'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function CreateTimelinePage() {
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    if (!title.trim()) {
      toast.error('Vui lòng nhập tiêu đề mốc thời gian');
      return false;
    }

    if (!date.trim()) {
      toast.error('Vui lòng chọn ngày tháng');
      return false;
    }

    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/timelines', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: title.trim(),
          date: date.trim(),
          description: description.trim() || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Tạo mốc thời gian thất bại');
      }

      toast.success('Tạo mốc thời gian thành công!');
      router.push('/admin/timeline');
      router.refresh();
    } catch (error) {
      console.error('Create timeline error:', error);
      const msg =
        error instanceof Error
          ? error.message
          : 'Có lỗi xảy ra khi tạo mốc thời gian';
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link
            href="/admin/timeline"
            className="text-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold italic">Tạo Mốc Thời Gian Mới</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Thêm một mốc thời gian mới vào dòng thời gian
            </p>
          </div>
        </div>

        <Card className="p-6 md:p-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-3">
                Tiêu Đề <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                disabled={isSubmitting}
                placeholder="Nhập tiêu đề mốc thời gian..."
                className="w-full border border-border rounded-md px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <p className="text-xs text-muted-foreground mt-2">
                Ví dụ: Khởi động dự án, Hoàn thành giai đoạn 1, v.v.
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-3">
                Thời Gian <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                disabled={isSubmitting}
                className="w-full border border-border rounded-md px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <p className="text-xs text-muted-foreground mt-2">
                Chọn ngày tháng của mốc này
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-3">
                Mô Tả (Tùy chọn)
              </label>
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                disabled={isSubmitting}
                placeholder="Nhập mô tả chi tiết cho mốc thời gian này..."
                rows={5}
                className="w-full border border-border rounded-md px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <p className="text-xs text-muted-foreground mt-2">
                Thêm thông tin chi tiết về mốc thời gian này
              </p>
            </div>

            <div className="flex gap-3 pt-6 border-t border-border">
              <Link href="/admin/timeline">
                <Button
                  variant="outline"
                  disabled={isSubmitting}
                  className="min-w-[120px]"
                >
                  Hủy
                </Button>
              </Link>
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="min-w-[120px] gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Đang lưu...
                  </>
                ) : (
                  'Lưu'
                )}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
