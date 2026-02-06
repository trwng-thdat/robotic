'use client';

import { AdminSidebar } from '../../../components/admin-sidebar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Plus, Trash2, Edit2 } from 'lucide-react';

const teams = [
  {
    id: 1,
    name: 'Team A - Robotics Masters',
    category: 'Bảng A',
    members: 5,
    leader: 'Nguyễn Văn A',
    school: 'Trường THPT A',
    status: 'Đã duyệt',
    joinDate: '2026-01-15',
  },
  {
    id: 2,
    name: 'Team B - Code Warriors',
    category: 'Bảng B',
    members: 4,
    leader: 'Trần Thị B',
    school: 'Trường THPT B',
    status: 'Chờ duyệt',
    joinDate: '2026-01-18',
  },
  {
    id: 3,
    name: 'Team C - Tech Innovators',
    category: 'Bảng A',
    members: 6,
    leader: 'Lê Văn C',
    school: 'Trường THPT C',
    status: 'Đã duyệt',
    joinDate: '2026-01-16',
  },
  {
    id: 4,
    name: 'Team D - Future Tech',
    category: 'Bảng C',
    members: 3,
    leader: 'Hoàng Thị D',
    school: 'Trường THPT D',
    status: 'Đã duyệt',
    joinDate: '2026-01-20',
  },
];

export default function TeamsPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Quản Lý Đội Thi</h1>
              <p className="text-muted-foreground">
                Quản lý danh sách đội thi và thông tin của các đội
              </p>
            </div>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Thêm Đội Thi
            </Button>
          </div>

          <Card className="p-6">
            <div className="flex gap-2 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Tìm kiếm đội theo tên..."
                  className="pl-10"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-border">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold">
                      Tên Đội
                    </th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Bảng Đấu
                    </th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Thành Viên
                    </th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Đội Trưởng
                    </th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Trường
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
                  {teams.map(team => (
                    <tr
                      key={team.id}
                      className="border-b border-border hover:bg-muted/50"
                    >
                      <td className="py-3 px-4 font-medium">{team.name}</td>
                      <td className="py-3 px-4">
                        <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                          {team.category}
                        </span>
                      </td>
                      <td className="py-3 px-4">{team.members}</td>
                      <td className="py-3 px-4">{team.leader}</td>
                      <td className="py-3 px-4 text-muted-foreground">
                        {team.school}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-3 py-1 text-xs font-medium rounded-full ${
                            team.status === 'Đã duyệt'
                              ? 'bg-green-500/10 text-green-500'
                              : 'bg-yellow-500/10 text-yellow-500'
                          }`}
                        >
                          {team.status}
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
