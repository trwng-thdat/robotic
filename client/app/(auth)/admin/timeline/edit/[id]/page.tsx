'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function EditTimelinePage() {
  const router = useRouter();
  const params = useParams();
  const timelineId = params.id as string;

  // Form state
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Tải dữ liệu timeline khi component mount
   */
  useEffect(() => {
    const fetchTimeline = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(`/api/timelines/${timelineId}`);
        const data = await res.json();

        if (data.success && data.data) {
          const timeline = data.data;
          setTitle(timeline.title);
          setDate(timeline.date);
          setDescription(timeline.description || '');
        } else {
          toast.error('Không thể tải thông tin mốc thời gian');
          router.push('/admin/timeline');
        }
      } catch (error) {
        console.error('Error fetching timeline:', error);
        toast.error('Có lỗi xảy ra khi tải thông tin');
        router.push('/admin/timeline');
      } finally {
        setIsLoading(false);
      }
    };

    fetchTimeline();
  }, [timelineId, router]);

  /**
   * Xác thực form input
   */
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

  /**
   * Xử lý submit form
   * Gọi PATCH /api/timelines/[id] và điều hướng về trang danh sách
   */
  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch(`/api/timelines/${timelineId}`, {
        method: 'PATCH',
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
        throw new Error(data.message || 'Cập nhật mốc thời gian thất bại');
      }

      toast.success('Cập nhật mốc thời gian thành công!');
      router.push('/admin/timeline');
      router.refresh();
    } catch (error) {
      console.error('Update timeline error:', error);
      const msg =
        error instanceof Error
          ? error.message
          : 'Có lỗi xảy ra khi cập nhật mốc thời gian';
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Đang tải thông tin...</p>
        </div>
      </div>
    );
  }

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
            <h1 className="text-3xl font-bold italic">
              Chỉnh Sửa Mốc Thời Gian
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Cập nhật thông tin mốc thời gian
            </p>
          </div>
        </div>

        {/* Form Card */}
        <Card className="p-6 md:p-8">
          <div className="space-y-6">
            {/* Tiêu đề / Tên mốc */}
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

            {/* Thời gian (Date Input) */}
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

            {/* Mô tả (Textarea) */}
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

            {/* Action buttons */}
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
