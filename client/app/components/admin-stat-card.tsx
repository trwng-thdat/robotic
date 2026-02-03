import { Card } from '@/components/ui/card';
import { type LucideIcon } from 'lucide-react';

interface AdminStatCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  trend?: number;
}

export function AdminStatCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
}: AdminStatCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
        <div className="p-3 bg-primary/10 rounded-lg">
          <Icon className="w-6 h-6 text-primary" />
        </div>
      </div>
      {description && (
        <p className="text-xs text-muted-foreground">{description}</p>
      )}
      {trend !== undefined && (
        <div className="mt-4 pt-4 border-t border-border">
          <p
            className={`text-sm font-medium ${trend > 0 ? 'text-green-500' : 'text-red-500'}`}
          >
            {trend > 0 ? '+' : ''}
            {trend}% từ tháng trước
          </p>
        </div>
      )}
    </Card>
  );
}
