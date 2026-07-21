'use client';

import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Settings, Bell, Shield, Database } from 'lucide-react';
import { useState } from 'react';

export default function SettingsPage() {
  const [autoEvaluate, setAutoEvaluate] = useState(true);
  const [emailNotify, setEmailNotify] = useState(false);

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-6">
      <PageHeader title="设置" description="管理系统偏好与通知配置" />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10">
              <Settings className="h-4 w-4 text-primary" />
            </div>
            评估配置
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium">自动评估</Label>
              <p className="text-xs text-muted-foreground">上传简历后自动触发AI评估</p>
            </div>
            <Switch checked={autoEvaluate} onCheckedChange={setAutoEvaluate} />
          </div>
          <Separator />
          <div className="space-y-2">
            <Label className="text-sm font-medium">评估阈值</Label>
            <p className="text-xs text-muted-foreground">综合评分低于此值将标记为"暂不合适"</p>
            <Input type="number" defaultValue={50} className="max-w-[120px]" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10">
              <Bell className="h-4 w-4 text-primary" />
            </div>
            通知设置
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium">邮件通知</Label>
              <p className="text-xs text-muted-foreground">评估完成后发送邮件提醒</p>
            </div>
            <Switch checked={emailNotify} onCheckedChange={setEmailNotify} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10">
              <Shield className="h-4 w-4 text-primary" />
            </div>
            关于系统
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">系统名称</span>
              <span className="font-medium text-foreground">智筛 AI简历筛选系统</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">版本</span>
              <span className="font-medium text-foreground">v1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">评估引擎</span>
              <span className="font-medium text-foreground">模拟评估 v1.0</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button>保存设置</Button>
      </div>
    </div>
  );
}
