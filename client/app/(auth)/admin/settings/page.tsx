'use client';

import { AdminSidebar } from '../../../components/admin-sidebar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useState } from 'react';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    registrationOpen: true,
    emailNotifications: true,
    maintenanceMode: false,
    autoApprove: false,
  });

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Cài Đặt</h1>
            <p className="text-muted-foreground">
              Quản lý các cài đặt hệ thống của TECHBOT 2026
            </p>
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <h2 className="text-xl font-bold mb-6">Cài Đặt Cuộc Thi</h2>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base font-semibold">
                      Mở cổng đăng ký
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      Cho phép các đội mới đăng ký tham gia cuộc thi
                    </p>
                  </div>
                  <Switch
                    checked={settings.registrationOpen}
                    onCheckedChange={checked =>
                      setSettings({
                        ...settings,
                        registrationOpen: checked,
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base font-semibold">
                      Tự động duyệt đơn
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      Tự động duyệt các đơn đăng ký mà không cần kiểm duyệt
                    </p>
                  </div>
                  <Switch
                    checked={settings.autoApprove}
                    onCheckedChange={checked =>
                      setSettings({
                        ...settings,
                        autoApprove: checked,
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base font-semibold">
                      Chế độ bảo trì
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      Bật chế độ bảo trì để hạn chế truy cập trang web
                    </p>
                  </div>
                  <Switch
                    checked={settings.maintenanceMode}
                    onCheckedChange={checked =>
                      setSettings({
                        ...settings,
                        maintenanceMode: checked,
                      })
                    }
                  />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-bold mb-6">Cài Đặt Thông Báo</h2>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base font-semibold">
                      Thông báo qua email
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      Gửi email thông báo cho các đội khi có cập nhật
                    </p>
                  </div>
                  <Switch
                    checked={settings.emailNotifications}
                    onCheckedChange={checked =>
                      setSettings({
                        ...settings,
                        emailNotifications: checked,
                      })
                    }
                  />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-bold mb-6">Thông Tin Cuộc Thi</h2>
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-semibold">Tên cuộc thi</Label>
                  <Input
                    defaultValue="TECHBOT 2026"
                    className="mt-2"
                    readOnly
                  />
                </div>
                <div>
                  <Label className="text-sm font-semibold">Năm tổ chức</Label>
                  <Input defaultValue="2026" className="mt-2" readOnly />
                </div>
                <div>
                  <Label className="text-sm font-semibold">
                    Hạn cuối đăng ký
                  </Label>
                  <Input
                    type="date"
                    defaultValue="2026-02-15"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label className="text-sm font-semibold">Ngày thi đấu</Label>
                  <Input
                    type="date"
                    defaultValue="2026-04-06"
                    className="mt-2"
                  />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-xl font-bold mb-6">Liên Hệ Quản Trị</h2>
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-semibold">Email liên hệ</Label>
                  <Input
                    type="email"
                    defaultValue="admin@techbot.com"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label className="text-sm font-semibold">Số điện thoại</Label>
                  <Input
                    type="tel"
                    defaultValue="0912345678"
                    className="mt-2"
                  />
                </div>
              </div>
            </Card>

            <div className="flex gap-4">
              <Button>Lưu Cài Đặt</Button>
              <Button variant="outline">Hủy</Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
