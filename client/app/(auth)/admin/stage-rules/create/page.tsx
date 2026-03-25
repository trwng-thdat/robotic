'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import TinyMCE from '@/app/components/news/TinyMCE';

export default function CreateStageRulePage() {
  const router = useRouter();
  const [stage, setStage] = useState('');
  const [group, setGroup] = useState('A');
  const [htmlContent, setHtmlContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!stage.trim()) {
      toast.error('Vui lòng nhập tên vòng');
      return;
    }
    if (!group) {
      toast.error('Vui lòng chọn bảng');
      return;
    }
    if (!htmlContent.trim()) {
      toast.error('Vui lòng nhập nội dung luật lệ');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/stage-rules', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stage, group, html_content: htmlContent }),
      });

      const data = await res.json();
      if (!res.ok || !data.id) throw new Error(data.message || 'Tạo thất bại');

      toast.success('Tạo luật lệ thành công!');
      router.push('/admin/stage-rules');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Lỗi');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link
            href="/admin/stage-rules"
            className="text-foreground hover:text-primary"
          >
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-3xl font-bold">Tạo Luật Lệ Giai Đoạn Mới</h1>
        </div>

        <div className="max-w-2xl">
          <Card className="p-6 mb-6">
            <label className="block text-sm font-semibold mb-3">
              Tên Vòng <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={stage}
              onChange={e => setStage(e.target.value)}
              placeholder="Vd: Vòng Loại, Bán Kết, Chung Kết..."
              className="w-full border border-border rounded-md px-4 py-2.5 bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </Card>

          <Card className="p-6 mb-6">
            <label className="block text-sm font-semibold mb-3">
              Bảng <span className="text-red-500">*</span>
            </label>
            <select
              value={group}
              onChange={e => setGroup(e.target.value)}
              className="w-full border border-border rounded-md px-4 py-2.5 bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              <option value="A">Bảng A</option>
              <option value="B">Bảng B</option>
              <option value="C">Bảng C</option>
            </select>
          </Card>

          <TinyMCE newsItem={null} onChange={setHtmlContent} />

          <div className="flex gap-3 mt-6">
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="bg-primary text-white"
            >
              {isSubmitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Tạo Luật Lệ
            </Button>
            <Link href="/admin/stage-rules">
              <Button variant="outline">Hủy</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
