'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { ArrowLeft, Save } from 'lucide-react';
import type { ScoreWeights } from '@/lib/mock-data';

export default function NewJobPage() {
  const router = useRouter();
  const { addJob } = useApp();

  const [name, setName] = useState('');
  const [department, setDepartment] = useState('');
  const [responsibilities, setResponsibilities] = useState('');
  const [requirementsMust, setRequirementsMust] = useState('');
  const [requirementsPreferred, setRequirementsPreferred] = useState('');
  const [weights, setWeights] = useState<ScoreWeights>({
    experience: 30,
    skills: 30,
    projects: 20,
    collaboration: 20,
  });

  const totalWeight = weights.experience + weights.skills + weights.projects + weights.collaboration;

  const handleWeightChange = (key: keyof ScoreWeights, value: number) => {
    setWeights((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const mustArray = requirementsMust
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    const preferredArray = requirementsPreferred
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    const newJob = addJob({
      name,
      department,
      responsibilities,
      requirementsMust: mustArray,
      requirementsPreferred: preferredArray,
      weights,
    });

    router.push(`/jobs/${newJob.id}`);
  };

  const weightItems: { key: keyof ScoreWeights; label: string; desc: string }[] = [
    { key: 'experience', label: '专业/经验匹配', desc: '行业经验与岗位匹配度' },
    { key: 'skills', label: '核心技能匹配', desc: '技术栈与能力要求匹配度' },
    { key: 'projects', label: '项目/成果质量', desc: '项目经历与产出质量' },
    { key: 'collaboration', label: '沟通与协作', desc: '团队协作与沟通能力' },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      <div>
        <Button variant="ghost" size="sm" asChild className="mb-2">
          <Link href="/jobs">
            <ArrowLeft className="mr-1 h-4 w-4" />
            返回岗位列表
          </Link>
        </Button>
        <PageHeader title="新建岗位" description="创建招聘岗位并配置AI评估评分权重" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 基本信息 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">基本信息</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">
                  岗位名称 <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="name"
                  placeholder="如：高级前端工程师"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">
                  所属部门 <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="department"
                  placeholder="如：技术部"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="responsibilities">岗位职责</Label>
              <Textarea
                id="responsibilities"
                placeholder="请输入岗位职责，每行一条"
                rows={5}
                value={responsibilities}
                onChange={(e) => setResponsibilities(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">每行一条职责描述</p>
            </div>
          </CardContent>
        </Card>

        {/* 任职要求 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">任职要求</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="requirementsMust">
                必须项 <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="requirementsMust"
                placeholder="请输入必须满足的要求，每行一条&#10;如：5年以上前端开发经验"
                rows={5}
                value={requirementsMust}
                onChange={(e) => setRequirementsMust(e.target.value)}
                required
              />
              <p className="text-xs text-muted-foreground">每行一条要求，候选人必须满足</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="requirementsPreferred">优先项</Label>
              <Textarea
                id="requirementsPreferred"
                placeholder="请输入优先满足的要求，每行一条&#10;如：有开源项目贡献"
                rows={4}
                value={requirementsPreferred}
                onChange={(e) => setRequirementsPreferred(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">每行一条要求，候选人满足则加分</p>
            </div>
          </CardContent>
        </Card>

        {/* 评分权重 */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">评分权重配置</CardTitle>
              <span
                className={`text-sm font-medium tabular-nums ${
                  totalWeight === 100 ? 'text-emerald-600' : 'text-amber-600'
                }`}
              >
                总计：{totalWeight}%
              </span>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {weightItems.map((item) => (
              <div key={item.key} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">{item.label}</Label>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                  <span className="text-sm font-bold tabular-nums text-primary">
                    {weights[item.key]}%
                  </span>
                </div>
                <Slider
                  value={[weights[item.key]]}
                  onValueChange={(value) => handleWeightChange(item.key, value[0])}
                  max={100}
                  min={0}
                  step={5}
                  className="w-full"
                />
              </div>
            ))}
            {totalWeight !== 100 && (
              <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-600">
                建议权重总和为 100%，当前为 {totalWeight}%。权重将影响候选人综合评分的计算。
              </p>
            )}
          </CardContent>
        </Card>

        {/* 提交按钮 */}
        <div className="flex items-center justify-end gap-3">
          <Button variant="outline" asChild>
            <Link href="/jobs">取消</Link>
          </Button>
          <Button type="submit">
            <Save className="mr-2 h-4 w-4" />
            创建岗位
          </Button>
        </div>
      </form>
    </div>
  );
}
