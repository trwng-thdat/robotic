'use client';

import { AdminSidebar } from '../../../components/admin-sidebar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Plus, Trash2, Edit2 } from 'lucide-react';

const participants = [
  {
    id: 1,
    name: 'Nguyễn Văn A',
    email: 'nguyena@email.com',
    phone: '0912345678',
    team: 'Team A - Robotics Masters',
    category: 'Bảng A',
    status: 'Đã duyệt',
  },
  {
    id: 2,
    name: 'Trần Thị B',
    email: 'tranb@email.com',
    phone: '0987654321',
    team: 'Team B - Code Warriors',
    category: 'Bảng B',
    status: 'Chờ duyệt',
  },
  {
    id: 3,
    name: 'Lê Văn C',
    email: 'levanc@email.com',
    phone: '0901234567',
    team: 'Team A - Robotics Masters',
    category: 'Bảng A',
    status: 'Đã duyệt',
  },
  {
    id: 4,
    name: 'Hoàng Thị D',
    email: 'hoangd@email.com',
    phone: '0923456789',
    team: 'Team C - Tech Innovators',
    category: 'Bảng A',
    status: 'Đã duyệt',
  },
  {
    id: 5,
    name: 'Phạm Văn E',
    email: 'phame@email.com',
    phone: '0934567890',
    team: 'Team D - Future Tech',
    category: 'Bảng C',
    status: 'Chờ duyệt',
  },
];

export default function ParticipantsPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Quản Lý Thí Sinh</h1>
              <p className="text-muted-foreground">
                Quản lý thông tin và trạng thái các thí sinh
              </p>
            </div>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Thêm Thí Sinh
            </Button>
          </div>

          <Card className="p-6">
            <div className="flex gap-2 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Tìm theo tên, email hoặc số điện thoại..."
                  className="pl-10"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-border">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold">Tên</th>
                    <th className="text-left py-3 px-4 font-semibold">Email</th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Số Điện Thoại
                    </th>
                    <th className="text-left py-3 px-4 font-semibold">Đội</th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Bảng Đấu
                    </th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Trạng Thái
                    </th>
                    <th className="text-center py-3 px-4 font-semibold">
                      Hành Động
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {participants.map(participant => (
                    <tr
                      key={participant.id}
                      className="border-b border-border hover:bg-muted/50"
                    >
                      <td className="py-3 px-4 font-medium">
                        {participant.name}
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">
                        {participant.email}
                      </td>
                      <td className="py-3 px-4">{participant.phone}</td>
                      <td className="py-3 px-4">{participant.team}</td>
                      <td className="py-3 px-4">
                        <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                          {participant.category}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-3 py-1 text-xs font-medium rounded-full ${
                            participant.status === 'Đã duyệt'
                              ? 'bg-green-500/10 text-green-500'
                              : 'bg-yellow-500/10 text-yellow-500'
                          }`}
                        >
                          {participant.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <div className="flex justify-center gap-2">
                          <button className="p-1 hover:bg-muted rounded">
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button className="p-1 hover:bg-muted rounded text-red-500">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
