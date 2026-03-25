'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import TinyMCE from '@/app/components/news/TinyMCE';
import Link from 'next/link';

interface StageRule {
  id: string;
  stage: string;
  group: string;
  html_content: string;
}

export default function EditStageRulePage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [rule, setRule] = useState<StageRule | null>(null);
  const [stage, setStage] = useState('');
  const [group, setGroup] = useState('A');
  const [htmlContent, setHtmlContent] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchRule = async () => {
      try {
        const res = await fetch(`/api/stage-rules/${id}`);
        const data = await res.json();
        setRule(data);
        setStage(data.stage);
        setGroup(data.group || 'A');
        setHtmlContent(data.html_content);
      } catch (error) {
        toast.error('Lỗi khi tải luật lệ');
      } finally {
        setIsLoading(false);
      }
    };
    fetchRule();
  }, [id]);

  const handleSubmit = async () => {
    if (!stage.trim() || !htmlContent.trim()) {
      toast.error('Vui lòng điền đầy đủ thông tin');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/stage-rules/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stage, group, html_content: htmlContent }),
      });

      if (!res.ok) throw new Error('Cập nhật thất bại');

      toast.success('Cập nhật thành công!');
      router.push('/admin/stage-rules');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Lỗi');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <div className="p-8">Đang tải...</div>;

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
          <h1 className="text-3xl font-bold">Chỉnh Sửa Luật Lệ</h1>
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

          <TinyMCE
            newsItem={
              rule
                ? {
                    ...rule,
                    title: '',
                    thumbnail_url: '',
                    description: '',
                    is_published: false,
                    created_at: '',
                    updated_at: '',
                  }
                : null
            }
            onChange={setHtmlContent}
          />

          <div className="flex gap-3 mt-6">
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="bg-primary text-white"
            >
              {isSubmitting && (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              )}
              Cập Nhật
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
