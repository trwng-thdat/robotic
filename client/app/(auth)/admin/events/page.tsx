'use client';

import { AdminSidebar } from '../../../components/admin-sidebar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Plus, Trash2, Edit2, Clock } from 'lucide-react';

const events = [
  {
    id: 1,
    name: 'Khởi động ROBOCUS 2026',
    date: '01/02/2026',
    time: '14:00',
    location: 'Sảnh chính',
    category: 'Khởi động',
    attendees: 150,
    status: 'Sắp diễn ra',
  },
  {
    id: 2,
    name: 'Mở cổng đăng ký',
    date: '02/02/2026',
    time: '08:00',
    location: 'Online',
    category: 'Đăng ký',
    attendees: 500,
    status: 'Sắp diễn ra',
  },
  {
    id: 3,
    name: 'Buổi hướng dẫn Bảng A',
    date: '16/02/2026',
    time: '15:00',
    location: 'Phòng 101',
    category: 'Hướng dẫn',
    attendees: 80,
    status: 'Sắp diễn ra',
  },
  {
    id: 4,
    name: 'Thi đấu chính thức',
    date: '06/04/2026',
    time: '08:00',
    location: 'Sân vận động',
    category: 'Thi đấu',
    attendees: 300,
    status: 'Sắp diễn ra',
  },
];

export default function EventsPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Quản Lý Sự Kiện</h1>
              <p className="text-muted-foreground">
                Quản lý lịch trình và thông tin các sự kiện của cuộc thi
              </p>
            </div>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Thêm Sự Kiện
            </Button>
          </div>

          <Card className="p-6">
            <div className="flex gap-2 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Tìm kiếm sự kiện..." className="pl-10" />
              </div>
            </div>

            <div className="space-y-4">
              {events.map(event => (
                <div
                  key={event.id}
                  className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-semibold">{event.name}</h3>
                        <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                          {event.category}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>
                            {event.date} lúc {event.time}
                          </span>
                        </div>
                        <div>
                          <span>📍 {event.location}</span>
                        </div>
                        <div>
                          <span>👥 {event.attendees} người</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span
                        className={`px-3 py-1 text-xs font-medium rounded-full ${
                          event.status === 'Sắp diễn ra'
                            ? 'bg-blue-500/10 text-blue-500'
                            : 'bg-green-500/10 text-green-500'
                        }`}
                      >
                        {event.status}
                      </span>
                      <div className="flex gap-2">
                        <button className="p-2 hover:bg-muted rounded">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-muted rounded text-red-500">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
