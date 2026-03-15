'use client';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import { toast } from 'sonner';
import { New } from '../page';
import { ArrowLeft, Eye, ImageIcon, Loader2, Upload, X } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import dynamic from 'next/dynamic';

const Editor = dynamic(
  () => import('@tinymce/tinymce-react').then(mod => mod.Editor),
  {
    ssr: false,
    loading: () => (
      <div className="h-[400px] w-full border border-border rounded-md flex items-center justify-center bg-muted/30">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    ),
  }
);

const page = () => {
  const { id } = useParams();
  const router = useRouter();
  const editorRef = useRef<any>(null);

  const [newsItem, setNewsItem] = useState<New | null>(null);
  const [uploading, setUploading] = useState(false);
  const [title, setTitle] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [summary, setSummary] = useState('');
  const [isPublished, setIsPublished] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setUploading(true);
      const file = event.target.files?.[0];
      if (!file) throw new Error('No file selected');

      const formData = new FormData();
      formData.append('image', file);

      const res = await fetch('/api/thumbnail/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Upload failed');
      }

      setThumbnailUrl(data.url);
      toast.success('Tải ảnh lên thành công!');
    } catch (error) {
      console.error(error);
      const msg =
        error instanceof Error
          ? error.message
          : 'Có lỗi xảy ra khi tải ảnh lên';
      toast.error(msg);
    } finally {
      setUploading(false);
    }
  };

  const fetchNew = async () => {
    const res = await fetch(`/api/news/${id}`);
    const data = await res.json();

    if (!data.success) {
      toast.error(data.message || 'Lỗi xảy ra khi tải tin tức');
      return;
    }

    setNewsItem(data.data);
    setTitle(data.data.title);
    setThumbnailUrl(data.data.thumbnail_url);
    setSummary(data.data.description);
    setIsPublished(data.data.is_published);
  };

  useEffect(() => {
    if (id) {
      fetchNew();
    }
  }, [id]);

  const handleSubmit = async () => {
    if (!title.trim()) {
      toast.error('Vui lòng nhập tiêu đề bài viết');
      return;
    }

    const htmlContent = editorRef.current ? editorRef.current.getContent() : '';

    if (!htmlContent.trim()) {
      toast.error('Vui lòng nhập nội dung bài viết');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch(`/api/news/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title,
          thumbnail_url: thumbnailUrl || undefined,
          description: summary || undefined,
          html_content: htmlContent,
          is_published: isPublished,
        }),
      });

      let data: any = {};
      const text = await res.text();
      if (text) {
        try {
          data = JSON.parse(text);
        } catch (e) {
          console.error('Error parsing response JSON:', e);
        }
      }

      if (!res.ok || (Object.keys(data).length > 0 && !data.success)) {
        throw new Error(data.message || 'Cập nhật bài viết thất bại');
      }

      toast.success('Cập nhật bài viết thành công!');
      router.push('/admin/news');
    } catch (error) {
      console.error(error);
      const msg =
        error instanceof Error
          ? error.message
          : 'Có lỗi xảy ra khi cập nhật bài viết';
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link
              href="/admin/news"
              className="text-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </Link>
            <div>
              <h1 className="text-3xl font-bold italic">Tạo Tin Tức Mới</h1>
              <p className="text-muted-foreground text-sm mt-1">
                Thêm một bài viết tin tức mới vào hệ thống
              </p>
            </div>
          </div>

          <Button variant="outline" className="gap-2">
            <Eye className="w-4 h-4" />
            Xem Trước
          </Button>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column - Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tiêu đề */}
            <Card className="p-6">
              <label className="block text-sm font-semibold mb-3">
                Tiêu Đề <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Nhập tiêu đề bài viết..."
                className="w-full border border-border rounded-md px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
              />
              <p className="text-xs text-muted-foreground mt-2">
                Tiêu đề nên ngắn gọn và hấp dẫn
              </p>
            </Card>

            {/* Upload Thumbnail */}
            <Card className="p-6">
              <label className="block text-sm font-semibold mb-3">
                Ảnh Bìa <span className="text-red-500">*</span>
              </label>

              {!thumbnailUrl ? (
                <label
                  className={`relative flex flex-col items-center justify-center w-full h-52 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-200 ${
                    uploading
                      ? 'border-primary/50 bg-primary/5'
                      : 'border-border hover:border-primary/60 hover:bg-muted/50'
                  }`}
                >
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleUpload}
                    disabled={uploading}
                    className="hidden"
                  />
                  {uploading ? (
                    <div className="flex flex-col items-center gap-3">
                      <Loader2 className="w-10 h-10 text-primary animate-spin" />
                      <p className="text-sm text-primary font-medium">
                        Đang tải ảnh lên...
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center">
                        <Upload className="w-6 h-6 text-muted-foreground" />
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-medium">
                          Nhấn để chọn ảnh bìa
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          PNG, JPG, WEBP (tối đa 5MB)
                        </p>
                      </div>
                    </div>
                  )}
                </label>
              ) : (
                <div className="relative group rounded-xl overflow-hidden border border-border bg-muted/30">
                  <img
                    src={thumbnailUrl}
                    alt="Thumbnail preview"
                    className="w-full h-52 object-contain"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-200 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => setThumbnailUrl('')}
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-red-500 hover:bg-red-600 text-white rounded-full p-2 shadow-lg"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                    <div className="flex items-center gap-2 text-white">
                      <ImageIcon className="w-4 h-4" />
                      <span className="text-xs truncate">
                        Ảnh bìa đã tải lên
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </Card>

            {/* Tóm tắt */}
            <Card className="p-6">
              <label className="block text-sm font-semibold mb-3">
                Tóm Tắt <span className="text-red-500">*</span>
              </label>
              <textarea
                value={summary}
                onChange={e => setSummary(e.target.value)}
                placeholder="Nhập tóm tắt ngắn gọn cho bài viết..."
                rows={3}
                className="w-full border border-border rounded-md px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none"
              />
              <p className="text-xs text-muted-foreground mt-2">
                Tóm tắt xuất hiện trong danh sách bài viết (100-200 ký tự)
              </p>
            </Card>

            {/* Nội dung - TinyMCE */}
            <Card className="p-6">
              <label className="block text-sm font-semibold mb-3">
                Nội Dung <span className="text-red-500">*</span>
              </label>
              {newsItem ? (
                <Editor
                  initialValue={(newsItem as any).html_content || ''}
                  onInit={(_evt, editor) => (editorRef.current = editor)}
                  tinymceScriptSrc="/tinymce/tinymce.min.js"
                  licenseKey="gpl"
                  init={{
                    height: 400,
                    menubar: true,
                    plugins: [
                      'advlist',
                      'autolink',
                      'lists',
                      'link',
                      'image',
                      'charmap',
                      'preview',
                      'anchor',
                      'searchreplace',
                      'visualblocks',
                      'code',
                      'fullscreen',
                      'insertdatetime',
                      'media',
                      'table',
                      'help',
                      'wordcount',
                    ],
                    toolbar:
                      'undo redo | blocks | ' +
                      'bold italic forecolor | alignleft aligncenter ' +
                      'alignright alignjustify | bullist numlist outdent indent | ' +
                      'image link | removeformat | help',
                    automatic_uploads: true,
                    file_picker_types: 'image',
                    images_upload_handler: async (blobInfo: any) => {
                      const formData = new FormData();
                      formData.append(
                        'image',
                        blobInfo.blob(),
                        blobInfo.filename()
                      );

                      const res = await fetch('/api/thumbnail/upload', {
                        method: 'POST',
                        body: formData,
                      });

                      const data = await res.json();

                      if (!res.ok || !data.success) {
                        throw new Error(data.message || 'Upload failed');
                      }

                      return data.url;
                    },
                    image_dimensions: false, // Tắt ô nhập Width/Height
                    image_class_list: [
                      {
                        title: 'Responsive',
                        value:
                          'w-full h-auto object-contain rounded-lg max-h-[600px] my-4',
                      },
                    ],
                    // Ghi đè HTML mặc định của thẻ img khi chèn vào
                    setup: function (editor) {
                      editor.on('NodeChange', function (e) {
                        if (e.element.nodeName === 'IMG') {
                          // Tự động thêm các class tailwind để ảnh lun responsive và đẹp
                          e.element.setAttribute(
                            'class',
                            'w-full h-auto object-contain rounded-lg max-h-[600px] my-4'
                          );
                          e.element.removeAttribute('width');
                          e.element.removeAttribute('height');
                        }
                      });
                    },
                    content_style:
                      'body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; font-size: 14px; } ' +
                      'img { max-width: 100%; height: auto; border-radius: 8px; max-height: 600px; object-fit: contain; margin: 16px 0; }',
                  }}
                />
              ) : (
                <div className="h-[400px] w-full border border-border rounded-md flex items-center justify-center bg-muted/30">
                  <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
                </div>
              )}
            </Card>
          </div>

          {/* Right column - Status & Guidelines */}
          <div className="space-y-6">
            {/* Trạng thái */}
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Trạng Thái</h3>
              <div className="space-y-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="status"
                    checked={!isPublished}
                    onChange={() => setIsPublished(false)}
                    className="mt-1 w-4 h-4 accent-primary"
                  />
                  <div>
                    <span className="font-medium text-sm">Bản Nháp</span>
                    <p className="text-xs text-muted-foreground">
                      Lưu nhưng không xuất bản
                    </p>
                  </div>
                </label>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="status"
                    checked={isPublished}
                    onChange={() => setIsPublished(true)}
                    className="mt-1 w-4 h-4 accent-primary"
                  />
                  <div>
                    <span className="font-medium text-sm">Xuất Bản</span>
                    <p className="text-xs text-muted-foreground">
                      Xuất bản ngay lập tức
                    </p>
                  </div>
                </label>
              </div>
            </Card>

            {/* Hướng dẫn */}
            <Card className="p-6 border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800">
              <h3 className="font-semibold mb-3 text-amber-800 dark:text-amber-300">
                Hướng Dẫn
              </h3>
              <ul className="space-y-2 text-sm text-amber-700 dark:text-amber-400">
                <li>• Tiêu đề là bắt buộc</li>
                <li>• Thumbnail phải là URL hợp lệ</li>
                <li>• Tóm tắt giúp người dùng hiểu nội dung nhanh</li>
                <li>• Nội dung có thể chứa hình ảnh, liên kết, vv.</li>
              </ul>
            </Card>
          </div>
        </div>

        {/* Bottom actions */}
        <div className="flex justify-end gap-3 mt-8">
          <Button
            variant="outline"
            onClick={() => router.push('/admin/news')}
            disabled={isSubmitting}
          >
            Hủy
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="bg-red-600 hover:bg-red-700 text-white"
          >
            {isSubmitting ? 'Đang lưu...' : 'Lưu Bài Viết'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default page;
