'use client';

import { AdminSidebar } from '@/app/components/admin-sidebar';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { Building2, ImagePlus, Loader2, Plus, Trash2, X } from 'lucide-react';
import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';

interface Organizer {
  id: string;
  name: string;
  logo_url: string;
  description: string | null;
  display_order: number;
}

const allowedMimeTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];

const OrganizersPage = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [organizers, setOrganizers] = useState<Organizer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [displayOrder, setDisplayOrder] = useState('0');
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  const getOrganizers = async () => {
    const res = await fetch('/api/organizers');
    const data = await res.json();

    if (!data.success) {
      throw new Error(data.message || 'Không thể tải danh sách đơn vị tổ chức');
    }

    setOrganizers(data.data);
  };

  useEffect(() => {
    const fetchOrganizers = async () => {
      try {
        setIsLoading(true);
        await getOrganizers();
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Có lỗi khi tải dữ liệu';
        toast.error(message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrganizers();
  }, []);

  const handleLogoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!allowedMimeTypes.includes(file.type)) {
      toast.error('Vui lòng chọn file ảnh png, jpeg, jpg hoặc webp');
      return;
    }

    setLogoFile(file);
    setLogoPreview(URL.createObjectURL(file));
  };

  const resetForm = () => {
    setName('');
    setDescription('');
    setDisplayOrder('0');
    setLogoFile(null);
    setLogoPreview(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const handleSubmit = async () => {
    if (!name.trim()) {
      toast.error('Vui lòng nhập tên đơn vị tổ chức');
      return;
    }

    if (!logoFile) {
      toast.error('Vui lòng chọn logo');
      return;
    }

    const formData = new FormData();
    formData.append('logo', logoFile);
    formData.append('name', name.trim());
    if (description.trim()) {
      formData.append('description', description.trim());
    }
    formData.append('display_order', String(Number(displayOrder) || 0));

    try {
      setIsSubmitting(true);
      const res = await fetch('/api/organizers', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();

      if (!data.success) {
        throw new Error(data.message || 'Tạo đơn vị tổ chức thất bại');
      }

      setOrganizers(prev =>
        [...prev, data.data].sort((a, b) => a.display_order - b.display_order),
      );
      toast.success('Đã thêm đơn vị tổ chức');
      resetForm();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Có lỗi khi tạo đơn vị tổ chức';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setDeletingId(id);
      const res = await fetch(`/api/organizers/${id}`, {
        method: 'DELETE',
      });
      const data = await res.json();

      if (!data.success) {
        throw new Error(data.message || 'Xóa đơn vị tổ chức thất bại');
      }

      setOrganizers(prev => prev.filter(org => org.id !== id));
      toast.success('Đã xóa đơn vị tổ chức');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Có lỗi khi xóa đơn vị tổ chức';
      toast.error(message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Quản lý đơn vị tổ chức</h1>
          <p className="text-muted-foreground text-sm mt-3">
            Thêm và quản lý các đơn vị tổ chức hiển thị ở trang chủ.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[400px_1fr]">
          {/* Create form */}
          <Card className="p-6 h-fit">
            <h2 className="text-lg font-semibold mb-5 flex items-center gap-2">
              <Plus className="h-5 w-5 text-primary" />
              Thêm đơn vị mới
            </h2>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Logo <span className="text-red-500">*</span>
                </label>
                <input
                  ref={inputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/jpg,image/webp"
                  className="hidden"
                  onChange={handleLogoChange}
                />
                {logoPreview ? (
                  <div className="relative h-32 rounded-lg border bg-muted/30 flex items-center justify-center overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={logoPreview}
                      alt="Logo preview"
                      className="max-h-full max-w-full object-contain p-3"
                    />
                    <button
                      type="button"
                      aria-label="Xóa logo"
                      onClick={() => {
                        setLogoFile(null);
                        setLogoPreview(null);
                        if (inputRef.current) inputRef.current.value = '';
                      }}
                      className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-background/95 shadow hover:bg-destructive hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => inputRef.current?.click()}
                    onKeyDown={e => {
                      if (e.key === 'Enter' || e.key === ' ')
                        inputRef.current?.click();
                    }}
                    className={cn(
                      'flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed p-4 text-center transition-colors',
                      'border-muted-foreground/30 bg-muted/30 hover:border-primary/60 hover:bg-muted/50',
                    )}
                  >
                    <ImagePlus className="h-6 w-6 text-primary" />
                    <p className="text-sm text-muted-foreground">
                      Bấm để chọn logo
                    </p>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Tên đơn vị <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  disabled={isSubmitting}
                  placeholder="VD: CLB Robotics – IoT"
                  className="w-full border border-border rounded-md px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors disabled:opacity-50"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Mô tả</label>
                <textarea
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  disabled={isSubmitting}
                  placeholder="Mô tả ngắn về đơn vị..."
                  rows={4}
                  className="w-full border border-border rounded-md px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none disabled:opacity-50"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Thứ tự hiển thị
                </label>
                <input
                  type="number"
                  min={0}
                  value={displayOrder}
                  onChange={e => setDisplayOrder(e.target.value)}
                  disabled={isSubmitting}
                  className="w-full border border-border rounded-md px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors disabled:opacity-50"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Số nhỏ hiển thị trước.
                </p>
              </div>

              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="w-full gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Đang lưu...
                  </>
                ) : (
                  'Thêm đơn vị'
                )}
              </Button>
            </div>
          </Card>

          {/* List */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Danh sách đơn vị</h2>
              <span className="text-sm text-muted-foreground">
                {organizers.length} đơn vị
              </span>
            </div>

            {isLoading ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-40 rounded-xl" />
                ))}
              </div>
            ) : organizers.length ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {organizers.map(org => (
                  <Card key={org.id} className="group relative p-5">
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <button
                          type="button"
                          aria-label="Xóa đơn vị"
                          disabled={deletingId === org.id}
                          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-background/95 text-muted-foreground opacity-0 shadow transition-opacity hover:bg-destructive hover:text-white disabled:pointer-events-none group-hover:opacity-100"
                        >
                          {deletingId === org.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <X className="h-4 w-4" />
                          )}
                        </button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>
                            Xác nhận xóa đơn vị tổ chức?
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            Hành động này không thể hoàn tác. Đơn vị "{org.name}"
                            sẽ bị xóa vĩnh viễn khỏi hệ thống.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel disabled={deletingId === org.id}>
                            Hủy
                          </AlertDialogCancel>
                          <AlertDialogAction
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            disabled={deletingId === org.id}
                            onClick={event => {
                              event.preventDefault();
                              handleDelete(org.id);
                            }}
                          >
                            {deletingId === org.id ? (
                              <>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                Đang xóa...
                              </>
                            ) : (
                              <>
                                <Trash2 className="h-4 w-4" />
                                Xóa
                              </>
                            )}
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>

                    <div className="h-12 mb-4 flex items-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={org.logo_url}
                        alt={org.name}
                        className="h-full w-auto object-contain"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-bold text-primary">{org.name}</h3>
                      <span className="text-xs text-muted-foreground shrink-0">
                        #{org.display_order}
                      </span>
                    </div>
                    {org.description && (
                      <p className="text-sm text-muted-foreground mt-2 line-clamp-3">
                        {org.description}
                      </p>
                    )}
                  </Card>
                ))}
              </div>
            ) : (
              <div className="flex min-h-40 flex-col items-center justify-center rounded-lg border bg-muted/30 text-center">
                <Building2 className="h-8 w-8 text-muted-foreground" />
                <p className="mt-3 text-sm text-muted-foreground">
                  Chưa có đơn vị tổ chức nào.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default OrganizersPage;
