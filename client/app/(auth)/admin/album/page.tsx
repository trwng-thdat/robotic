'use client';

import { AdminSidebar } from '@/app/components/admin-sidebar';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { ImagePlus, Loader2, Trash2, Upload, X } from 'lucide-react';
import { ChangeEvent, DragEvent, useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';

interface Photo {
  id: string;
  url: string;
}

const allowedMimeTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];

const AlbumPage = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const getPhotos = async () => {
    const res = await fetch('/api/album');
    const data = await res.json();

    if (!data.success) {
      throw new Error(data.message || 'Không thể tải album');
    }

    setPhotos(data.data);
  };

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        setIsLoading(true);
        await getPhotos();
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Có lỗi khi tải album';
        toast.error(message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPhotos();
  }, []);

  const uploadFiles = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList).filter(file =>
      allowedMimeTypes.includes(file.type),
    );

    if (!files.length) {
      toast.error('Vui lòng chọn file ảnh png, jpeg, jpg hoặc webp');
      return;
    }

    const formData = new FormData();
    files.forEach(file => formData.append('images', file));

    try {
      setIsUploading(true);
      const res = await fetch('/api/album', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();

      if (!data.success) {
        throw new Error(data.message || 'Upload thất bại');
      }

      setPhotos(prev => [...data.data, ...prev]);
      toast.success(`Đã upload ${data.data.length} ảnh`);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Có lỗi khi upload ảnh';
      toast.error(message);
    } finally {
      setIsUploading(false);
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    }
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      uploadFiles(event.target.files);
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);

    if (event.dataTransfer.files.length) {
      uploadFiles(event.dataTransfer.files);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setDeletingId(id);
      const res = await fetch(`/api/album/${id}`, {
        method: 'DELETE',
      });
      const data = await res.json();

      if (!data.success) {
        throw new Error(data.message || 'Xóa ảnh thất bại');
      }

      setPhotos(prev => prev.filter(photo => photo.id !== id));
      toast.success('Đã xóa ảnh');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Có lỗi khi xóa ảnh';
      toast.error(message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Quản lý album</h1>
            <p className="text-muted-foreground text-sm mt-3">
              Upload và quản lý hình ảnh hiển thị trong album.
            </p>
          </div>
          <Button
            type="button"
            className="w-full sm:w-auto"
            disabled={isUploading}
            onClick={() => inputRef.current?.click()}
          >
            {isUploading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ImagePlus className="h-4 w-4" />
            )}
            Chọn ảnh
          </Button>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/jpg,image/webp"
          multiple
          className="hidden"
          onChange={handleInputChange}
        />

        <div
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onKeyDown={event => {
            if (event.key === 'Enter' || event.key === ' ') {
              inputRef.current?.click();
            }
          }}
          onDragEnter={event => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragOver={event => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={event => {
            event.preventDefault();
            setIsDragging(false);
          }}
          onDrop={handleDrop}
          className={cn(
            'mt-6 flex min-h-48 cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed p-6 text-center transition-colors',
            isDragging
              ? 'border-primary bg-primary/5'
              : 'border-muted-foreground/30 bg-muted/30 hover:border-primary/60 hover:bg-muted/50',
          )}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-md bg-background border">
            {isUploading ? (
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            ) : (
              <Upload className="h-6 w-6 text-primary" />
            )}
          </div>
          <div>
            <p className="font-medium">
              {isUploading ? 'Đang upload...' : 'Kéo thả ảnh vào đây'}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Hoặc bấm để chọn nhiều ảnh từ máy tính
            </p>
          </div>
        </div>

        <div className="mt-8">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Tất cả hình ảnh</h2>
            <span className="text-sm text-muted-foreground">
              {photos.length} ảnh
            </span>
          </div>

          {isLoading ? (
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {Array.from({ length: 10 }).map((_, index) => (
                <Skeleton key={index} className="aspect-square rounded-md" />
              ))}
            </div>
          ) : photos.length ? (
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {photos.map(photo => (
                <div
                  key={photo.id}
                  className="group relative aspect-square overflow-hidden rounded-md border bg-muted"
                >
                  <img
                    src={photo.url}
                    alt="Album photo"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20" />
                  <button
                    type="button"
                    aria-label="Xóa ảnh"
                    disabled={deletingId === photo.id}
                    onClick={() => handleDelete(photo.id)}
                    className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-background/95 text-foreground opacity-0 shadow transition-opacity hover:bg-destructive hover:text-white disabled:pointer-events-none disabled:opacity-70 group-hover:opacity-100"
                  >
                    {deletingId === photo.id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <X className="h-4 w-4" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-4 flex min-h-40 flex-col items-center justify-center rounded-lg border bg-muted/30 text-center">
              <Trash2 className="h-8 w-8 text-muted-foreground" />
              <p className="mt-3 text-sm text-muted-foreground">
                Chưa có ảnh nào trong album.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AlbumPage;
