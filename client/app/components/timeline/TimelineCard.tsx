import { Card } from '@/components/ui/card';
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

export interface Timeline {
  id: string;
  title: string;
  date: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

interface TimelineCardProps {
  timeline: Timeline;
  onDelete?: (id: string) => void;
  isDeleting?: boolean;
}

const TimelineCard = ({
  timeline,
  onDelete,
  isDeleting = false,
}: TimelineCardProps) => {
  return (
    <Card className="p-4 md:p-6 hover:bg-muted/30 transition-colors">
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-lg md:text-xl font-semibold">
              {timeline.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              📅{' '}
              {new Date(timeline.date).toLocaleDateString('vi-VN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
        </div>

        {timeline.description && (
          <p className="text-sm text-muted-foreground line-clamp-3">
            {timeline.description}
          </p>
        )}

        <div className="text-xs text-muted-foreground font-medium border-t border-border pt-3">
          <div className="flex flex-wrap gap-4">
            <span>Tạo: {formatDate(timeline.created_at)}</span>
            <span>Cập Nhật: {formatDate(timeline.updated_at)}</span>
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <Link href={`/admin/timeline/edit/${timeline.id}`} className="flex-1">
            <Button
              variant="outline"
              className="w-full flex items-center gap-2 justify-center"
              disabled={isDeleting}
            >
              <Pencil className="w-4 h-4" />
              <span>Chỉnh Sửa</span>
            </Button>
          </Link>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="outline"
                className="flex-1 flex items-center gap-2 text-destructive hover:text-destructive hover:bg-destructive/10 justify-center"
                disabled={isDeleting}
              >
                <Trash2 className="w-4 h-4" />
                <span>Xóa</span>
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Xác nhận xóa mốc thời gian?</AlertDialogTitle>
                <AlertDialogDescription>
                  Hành động này không thể hoàn tác. Mốc thời gian "
                  {timeline.title}" sẽ bị xóa vĩnh viễn khỏi hệ thống.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel disabled={isDeleting}>Hủy</AlertDialogCancel>
                <AlertDialogAction
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  disabled={isDeleting}
                  onClick={() => onDelete?.(timeline.id)}
                >
                  {isDeleting ? 'Đang xóa...' : 'Xóa'}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </Card>
  );
};

export default TimelineCard;
