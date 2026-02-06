'use client';

import { AdminSidebar } from '../../components/admin-sidebar';
import { AdminStatCard } from '../../components/admin-stat-card';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import {
  Users,
  Trophy,
  Calendar,
  TrendingUp,
  Search,
  MoreVertical,
} from 'lucide-react';

const chartData = [
  { name: 'Tuần 1', 'Bảng A': 12, 'Bảng B': 8, 'Bảng C': 5 },
  { name: 'Tuần 2', 'Bảng A': 15, 'Bảng B': 10, 'Bảng C': 7 },
  { name: 'Tuần 3', 'Bảng A': 18, 'Bảng B': 13, 'Bảng C': 9 },
  { name: 'Tuần 4', 'Bảng A': 22, 'Bảng B': 16, 'Bảng C': 11 },
  { name: 'Tuần 5', 'Bảng A': 28, 'Bảng B': 19, 'Bảng C': 14 },
];

const recentTeams = [
  {
    id: 1,
    name: 'Team A - Robotics Masters',
    category: 'Bảng A',
    status: 'Đã duyệt',
    members: 5,
  },
  {
    id: 2,
    name: 'Team B - Code Warriors',
    category: 'Bảng B',
    status: 'Chờ duyệt',
    members: 4,
  },
  {
    id: 3,
    name: 'Team C - Tech Innovators',
    category: 'Bảng A',
    status: 'Đã duyệt',
    members: 6,
  },
  {
    id: 4,
    name: 'Team D - Future Tech',
    category: 'Bảng C',
    status: 'Đã duyệt',
    members: 3,
  },
];

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
            <p className="text-muted-foreground">
              Chào mừng bạn đến với bảng điều khiển quản lý TECHBOT 2026
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <AdminStatCard
              title="Tổng Thí Sinh"
              value="248"
              description="Đã đăng ký"
              icon={Users}
              trend={12}
            />
            <AdminStatCard
              title="Tổng Đội Thi"
              value="52"
              description="Đang hoạt động"
              icon={Trophy}
              trend={8}
            />
            <AdminStatCard
              title="Sự Kiện Sắp Tới"
              value="3"
              description="Trong tháng này"
              icon={Calendar}
              trend={0}
            />
            <AdminStatCard
              title="Tỷ Lệ Hoàn Thành"
              value="87%"
              description="Chuẩn bị tài liệu"
              icon={TrendingUp}
              trend={5}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <Card className="lg:col-span-2 p-6">
              <h2 className="text-xl font-bold mb-6">Đăng Ký Theo Bảng Đấu</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis stroke="var(--muted-foreground)" />
                  <YAxis stroke="var(--muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      border: `1px solid var(--border)`,
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="Bảng A" fill="var(--primary)" />
                  <Bar dataKey="Bảng B" fill="var(--secondary)" />
                  <Bar dataKey="Bảng C" fill="var(--accent)" />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-bold mb-6">Trạng Thái</h2>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Bảng A</span>
                    <span className="text-sm text-primary">28/30</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: '93%' }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Bảng B</span>
                    <span className="text-sm text-secondary">19/25</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-secondary h-2 rounded-full"
                      style={{ width: '76%' }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Bảng C</span>
                    <span className="text-sm text-accent">14/20</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-accent h-2 rounded-full"
                      style={{ width: '70%' }}
                    />
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <Card className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Đội Thi Gần Đây</h2>
              <Button variant="outline" size="sm">
                Xem Tất Cả
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex gap-2 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="Tìm kiếm đội..." className="pl-10" />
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
                        Trạng Thái
                      </th>
                      <th className="text-center py-3 px-4 font-semibold">
                        Hành Động
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentTeams.map(team => (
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
                          <button className="p-1 hover:bg-muted rounded">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
