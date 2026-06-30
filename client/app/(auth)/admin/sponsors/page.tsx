'use client';

import Cropper from 'react-easy-crop';
import getCroppedImg from '@/lib/cropImage';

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
import { Handshake, ImagePlus, Loader2, Plus, Trash2, X } from 'lucide-react';
import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';

type SponsorTier = 'MAIN' | 'CO';

interface Sponsor {
  id: string;
  name: string;
  logo_url: string;
  description: string | null;
  tier: SponsorTier;
  website_url: string | null;
  display_order: number;
}

const allowedMimeTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];

const tierLabel: Record<SponsorTier, string> = {
  MAIN: 'Nhà tài trợ chính',
  CO: 'Đồng tài trợ',
};

const SponsorsPage = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [tier, setTier] = useState<SponsorTier>('CO');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [displayOrder, setDisplayOrder] = useState('0');
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  // Crop states
  const [cropModalOpen, setCropModalOpen] = useState(false);
  const [tempImageSrc, setTempImageSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);

  const getSponsors = async () => {
    const res = await fetch('/api/sponsors');
    const data = await res.json();

    if (!data.success) {
      throw new Error(data.message || 'Không thể tải danh sách nhà tài trợ');
    }

    setSponsors(data.data);
  };

  useEffect(() => {
    const fetchSponsors = async () => {
      try {
        setIsLoading(true);
        await getSponsors();
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Có lỗi khi tải dữ liệu';
        toast.error(message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSponsors();
  }, []);

  const handleLogoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!allowedMimeTypes.includes(file.type)) {
      toast.error('Vui lòng chọn file ảnh png, jpeg, jpg hoặc webp');
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setTempImageSrc(objectUrl);
    setCropModalOpen(true);
  };

  const onCropComplete = (croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  };

  const handleCropConfirm = async () => {
    if (!tempImageSrc || !croppedAreaPixels) return;

    try {
      const croppedBlob = await getCroppedImg(tempImageSrc, croppedAreaPixels);
      if (croppedBlob) {
        const file = new File([croppedBlob], 'cropped_logo.jpg', {
          type: 'image/jpeg',
        });
        setLogoFile(file);
        setLogoPreview(URL.createObjectURL(file));
      }
      setCropModalOpen(false);
      setTempImageSrc(null);
    } catch (e) {
      toast.error('Có lỗi khi cắt ảnh');
    }
  };

  const handleCropCancel = () => {
    setCropModalOpen(false);
    setTempImageSrc(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const resetForm = () => {
    setName('');
    setDescription('');
    setTier('CO');
    setWebsiteUrl('');
    setDisplayOrder('0');
    setLogoFile(null);
    setLogoPreview(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const handleSubmit = async () => {
    if (!name.trim()) {
      toast.error('Vui lòng nhập tên nhà tài trợ');
      return;
    }

    if (!logoFile) {
      toast.error('Vui lòng chọn logo');
      return;
    }

    const formData = new FormData();
    formData.append('logo', logoFile);
    formData.append('name', name.trim());
    formData.append('tier', tier);
    if (description.trim()) {
      formData.append('description', description.trim());
    }
    if (websiteUrl.trim()) {
      formData.append('website_url', websiteUrl.trim());
    }
    formData.append('display_order', String(Number(displayOrder) || 0));

    try {
      setIsSubmitting(true);
      const res = await fetch('/api/sponsors', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();

      if (!data.success) {
        throw new Error(data.message || 'Tạo nhà tài trợ thất bại');
      }

      setSponsors(prev => [...prev, data.data]);
      toast.success('Đã thêm nhà tài trợ');
      resetForm();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Có lỗi khi tạo nhà tài trợ';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setDeletingId(id);
      const res = await fetch(`/api/sponsors/${id}`, {
        method: 'DELETE',
      });
      const data = await res.json();

      if (!data.success) {
        throw new Error(data.message || 'Xóa nhà tài trợ thất bại');
      }

      setSponsors(prev => prev.filter(sponsor => sponsor.id !== id));
      toast.success('Đã xóa nhà tài trợ');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Có lỗi khi xóa nhà tài trợ';
      toast.error(message);
    } finally {
      setDeletingId(null);
    }
  };

  const renderSponsorCard = (sponsor: Sponsor) => (
    <Card key={sponsor.id} className="group relative p-5">
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <button
            type="button"
            aria-label="Xóa nhà tài trợ"
            disabled={deletingId === sponsor.id}
            className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-background/95 text-muted-foreground opacity-0 shadow transition-opacity hover:bg-destructive hover:text-white disabled:pointer-events-none group-hover:opacity-100"
          >
            {deletingId === sponsor.id ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <X className="h-4 w-4" />
            )}
          </button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xác nhận xóa nhà tài trợ?</AlertDialogTitle>
            <AlertDialogDescription>
              Hành động này không thể hoàn tác. Nhà tài trợ "{sponsor.name}" sẽ
              bị xóa vĩnh viễn khỏi hệ thống.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deletingId === sponsor.id}>
              Hủy
            </AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={deletingId === sponsor.id}
              onClick={event => {
                event.preventDefault();
                handleDelete(sponsor.id);
              }}
            >
              {deletingId === sponsor.id ? (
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
          src={sponsor.logo_url}
          alt={sponsor.name}
          className="h-full w-auto object-contain"
        />
      </div>
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-bold text-primary">{sponsor.name}</h3>
        <span className="text-xs text-muted-foreground shrink-0">
          #{sponsor.display_order}
        </span>
      </div>
      {sponsor.description && (
        <p className="text-sm text-muted-foreground mt-2 line-clamp-3">
          {sponsor.description}
        </p>
      )}
      {sponsor.website_url && (
        <a
          href={sponsor.website_url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-primary hover:underline mt-2 inline-block truncate max-w-full"
        >
          {sponsor.website_url}
        </a>
      )}
    </Card>
  );

  const mainSponsors = sponsors.filter(s => s.tier === 'MAIN');
  const coSponsors = sponsors.filter(s => s.tier === 'CO');

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Quản lý nhà tài trợ</h1>
          <p className="text-muted-foreground text-sm mt-3">
            Thêm và quản lý nhà tài trợ chính và đồng tài trợ hiển thị ở trang
            chủ.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[400px_1fr]">
          {/* Create form */}
          <Card className="p-6 h-fit">
            <h2 className="text-lg font-semibold mb-5 flex items-center gap-2">
              <Plus className="h-5 w-5 text-primary" />
              Thêm nhà tài trợ mới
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
                  Tên nhà tài trợ <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  disabled={isSubmitting}
                  placeholder="VD: Trung Tâm Đào Tạo Quốc Tế ITEC"
                  className="w-full border border-border rounded-md px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors disabled:opacity-50"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Loại tài trợ <span className="text-red-500">*</span>
                </label>
                <select
                  value={tier}
                  onChange={e => setTier(e.target.value as SponsorTier)}
                  disabled={isSubmitting}
                  className="w-full border border-border rounded-md px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors disabled:opacity-50"
                >
                  <option value="MAIN">Nhà tài trợ chính</option>
                  <option value="CO">Đồng tài trợ</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Mô tả</label>
                <textarea
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  disabled={isSubmitting}
                  placeholder="Mô tả ngắn về nhà tài trợ..."
                  rows={4}
                  className="w-full border border-border rounded-md px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none disabled:opacity-50"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Website
                </label>
                <input
                  type="url"
                  value={websiteUrl}
                  onChange={e => setWebsiteUrl(e.target.value)}
                  disabled={isSubmitting}
                  placeholder="https://..."
                  className="w-full border border-border rounded-md px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors disabled:opacity-50"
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
                  Số nhỏ hiển thị trước (trong cùng loại tài trợ).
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
                  'Thêm nhà tài trợ'
                )}
              </Button>
            </div>
          </Card>

          {/* List */}
          <div className="space-y-8">
            {isLoading ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-40 rounded-xl" />
                ))}
              </div>
            ) : sponsors.length ? (
              <>
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold">
                      {tierLabel.MAIN}
                    </h2>
                    <span className="text-sm text-muted-foreground">
                      {mainSponsors.length}
                    </span>
                  </div>
                  {mainSponsors.length ? (
                    <div className="grid gap-4 sm:grid-cols-2">
                      {mainSponsors.map(renderSponsorCard)}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      Chưa có nhà tài trợ chính.
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold">{tierLabel.CO}</h2>
                    <span className="text-sm text-muted-foreground">
                      {coSponsors.length}
                    </span>
                  </div>
                  {coSponsors.length ? (
                    <div className="grid gap-4 sm:grid-cols-2">
                      {coSponsors.map(renderSponsorCard)}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      Chưa có đồng tài trợ.
                    </p>
                  )}
                </div>
              </>
            ) : (
              <div className="flex min-h-40 flex-col items-center justify-center rounded-lg border bg-muted/30 text-center">
                <Handshake className="h-8 w-8 text-muted-foreground" />
                <p className="mt-3 text-sm text-muted-foreground">
                  Chưa có nhà tài trợ nào.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Crop Modal */}
      {cropModalOpen && tempImageSrc && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-background w-full max-w-2xl rounded-2xl overflow-hidden flex flex-col shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="p-4 border-b flex justify-between items-center">
              <h3 className="font-semibold text-lg">Cắt và điều chỉnh logo</h3>
              <Button variant="ghost" size="icon" onClick={handleCropCancel}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="relative h-[400px] w-full bg-slate-100">
              <Cropper
                image={tempImageSrc}
                crop={crop}
                zoom={zoom}
                aspect={undefined}
                onCropChange={setCrop}
                onCropComplete={onCropComplete}
                onZoomChange={setZoom}
              />
            </div>
            
            <div className="p-4 border-t flex flex-col sm:flex-row items-center gap-4 justify-between bg-muted/10">
              <div className="w-full sm:w-1/2 flex items-center gap-4">
                <span className="text-sm font-medium shrink-0">Thu phóng:</span>
                <input
                  type="range"
                  value={zoom}
                  min={1}
                  max={3}
                  step={0.1}
                  aria-labelledby="Zoom"
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>
              
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Button variant="outline" className="flex-1 sm:flex-none" onClick={handleCropCancel}>
                  Hủy
                </Button>
                <Button className="flex-1 sm:flex-none" onClick={handleCropConfirm}>
                  Xác nhận cắt
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SponsorsPage;
