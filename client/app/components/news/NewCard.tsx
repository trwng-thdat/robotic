import type { New } from '@/app/(auth)/admin/news/page';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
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
import { Trash2, Pencil } from 'lucide-react';
import { formatDate } from '@/lib/format';
import Link from 'next/link';

interface NewCardProps {
  news: New;
  onDelete?: (id: string) => void;
}

const NewCard = ({ news, onDelete }: NewCardProps) => {
  return (
    <Card className="flex flex-col sm:flex-row items-center gap-4 p-4 hover:bg-muted/30 transition-colors">
      {/* Thumbnail */}
      <div className="w-full sm:w-48 h-32 flex-shrink-0 rounded-md overflow-hidden bg-muted">
        {news.thumbnail_url ? (
          <img
            src={news.thumbnail_url}
            alt={news.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">
            No image
          </div>
        )}
      </div>

      {/* Content & Info */}
      <div className="flex-1 flex flex-col justify-between h-full py-1">
        <div>
          <div className="flex items-start gap-3 mb-2">
            <h2 className="text-xl font-bold line-clamp-1">{news.title}</h2>
            {news.is_published ? (
              <Badge
                variant="default"
                className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-none font-medium whitespace-nowrap"
              >
                Đã Xuất Bản
              </Badge>
            ) : (
              <Badge variant="secondary" className="whitespace-nowrap">
                Bản Nháp
              </Badge>
            )}
          </div>
          <p className="text-muted-foreground text-sm line-clamp-2 mb-4 truncate-one-line">
            {news.description || 'Không có tóm tắt...'}
          </p>
        </div>

        {/* Meta info */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground font-medium">
          <span>Tạo: {formatDate(news.created_at)}</span>
          <span>Cập Nhật: {formatDate(news.updated_at)}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex sm:flex-col gap-2 shrink-0 sm:ml-4 self-end sm:self-center w-full sm:w-auto mt-4 sm:mt-0">
        <Link href={`/admin/news/${news.id}`} className="w-full sm:w-auto">
          <Button
            variant="outline"
            className="w-full flex items-center gap-2 justify-center"
          >
            <Pencil className="w-4 h-4" />
            <span>Chỉnh Sửa</span>
          </Button>
        </Link>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="outline"
              className="w-full flex items-center gap-2 text-destructive hover:text-destructive hover:bg-destructive/10 justify-center"
            >
              <Trash2 className="w-4 h-4" />
              <span>Xóa</span>
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Xác nhận xóa bài viết?</AlertDialogTitle>
              <AlertDialogDescription>
                Hành động này không thể hoàn tác. Bài viết sẽ bị xóa vĩnh viễn khỏi hệ thống.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Hủy</AlertDialogCancel>
              <AlertDialogAction
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                onClick={() => onDelete?.(news.id)}
              >
                Xóa
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </Card>
  );
};

export default NewCard;
