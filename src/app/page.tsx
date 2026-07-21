'use client';

import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  FileText,
  Clock,
  CheckCircle2,
  Plus,
  Upload,
  ArrowRight,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  formatDateTime,
  getScoreTextColor,
  getRecommendationLabel,
  getRecommendationColor,
} from '@/lib/mock-data';

export default function DashboardPage() {
  const { jobs, resumes } = useApp();

  // 计算统计数据
  const today = new Date().toDateString();
  const todayNew = resumes.filter((r) => new Date(r.uploadTime).toDateString() === today).length;
  const pendingCount = resumes.filter((r) => r.status === 'pending').length;
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const weekEvaluated = resumes.filter(
    (r) => r.status === 'evaluated' && new Date(r.uploadTime) >= weekAgo,
  ).length;

  const stats = [
    {
      label: '今日新增简历',
      value: todayNew,
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      label: '待处理简历',
      value: pendingCount,
      icon: Clock,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
    },
    {
      label: '本周已评估',
      value: weekEvaluated,
      icon: CheckCircle2,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
    },
  ];

  // 最近简历
  const recentResumes = [...resumes]
    .sort((a, b) => new Date(b.uploadTime).getTime() - new Date(a.uploadTime).getTime())
    .slice(0, 5);

  const getJobName = (jobId: string) => jobs.find((j) => j.id === jobId)?.name ?? '未知岗位';

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      <PageHeader
        title="工作台"
        description="欢迎回来，这里是您的简历筛选概览"
        actions={
          <>
            <Button variant="outline" asChild>
              <Link href="/resumes/upload">
                <Upload className="mr-2 h-4 w-4" />
                上传简历
              </Link>
            </Button>
            <Button asChild>
              <Link href="/jobs/new">
                <Plus className="mr-2 h-4 w-4" />
                新建岗位
              </Link>
            </Button>
          </>
        }
      />

      {/* 数据概览卡片 */}
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="border-border">
              <CardContent className="flex items-center gap-4 p-5">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bgColor}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold tabular-nums text-foreground">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* 快捷操作入口 */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="group cursor-pointer border-border transition-all hover:border-primary hover:shadow-md">
          <Link href="/jobs/new" className="block">
            <CardContent className="flex items-center justify-between p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Plus className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">新建岗位</p>
                  <p className="text-sm text-muted-foreground">创建招聘需求并配置评分权重</p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
            </CardContent>
          </Link>
        </Card>
        <Card className="group cursor-pointer border-border transition-all hover:border-primary hover:shadow-md">
          <Link href="/resumes/upload" className="block">
            <CardContent className="flex items-center justify-between p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Upload className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">上传简历</p>
                  <p className="text-sm text-muted-foreground">批量上传简历进行AI评估</p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
            </CardContent>
          </Link>
        </Card>
      </div>

      {/* 最近简历 & 岗位概览 */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* 最近简历 */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle className="text-base">最近上传的简历</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/resumes">
                查看全部
                <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentResumes.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <FileText className="mb-3 h-10 w-10 text-muted-foreground/40" />
                <p className="text-sm text-muted-foreground">暂无简历数据</p>
              </div>
            ) : (
              <div className="space-y-2">
                {recentResumes.map((resume) => (
                  <Link
                    key={resume.id}
                    href={`/resumes/${resume.id}`}
                    className="flex items-center justify-between rounded-lg border border-border px-4 py-3 transition-colors hover:bg-muted/50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                        {resume.candidateName.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{resume.candidateName}</p>
                        <p className="text-xs text-muted-foreground">
                          {getJobName(resume.jobId)} · {formatDateTime(resume.uploadTime)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {resume.status === 'evaluated' && resume.evaluation ? (
                        <>
                          <span className={`text-lg font-bold tabular-nums ${getScoreTextColor(resume.evaluation.overallScore)}`}>
                            {resume.evaluation.overallScore}
                          </span>
                          <Badge variant="outline" className={getRecommendationColor(resume.evaluation.recommendation)}>
                            {getRecommendationLabel(resume.evaluation.recommendation)}
                          </Badge>
                        </>
                      ) : (
                        <Badge variant="outline" className="text-amber-600 bg-amber-50 border-amber-200">
                          待评估
                        </Badge>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* 岗位概览 */}
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle className="text-base">岗位概览</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/jobs">
                查看全部
                <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {jobs.slice(0, 4).map((job) => {
                const jobResumes = resumes.filter((r) => r.jobId === job.id);
                const evaluated = jobResumes.filter((r) => r.status === 'evaluated').length;
                return (
                  <Link
                    key={job.id}
                    href={`/jobs/${job.id}`}
                    className="block rounded-lg border border-border p-3 transition-colors hover:bg-muted/50"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium text-foreground">{job.name}</span>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {job.department}
                      </Badge>
                    </div>
                    <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
                      <span>收到 {jobResumes.length} 份</span>
                      <span>已评估 {evaluated} 份</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 趋势提示 */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="flex items-center gap-4 p-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <TrendingUp className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">本周评估效率</p>
            <p className="text-sm text-muted-foreground">
              已评估 {weekEvaluated} 份简历，待处理 {pendingCount} 份，建议尽快处理待评估简历以提升招聘效率。
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
