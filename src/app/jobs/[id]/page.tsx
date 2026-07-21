'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  ArrowLeft,
  Briefcase,
  Building2,
  Calendar,
  FileText,
  Upload,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import {
  formatDate,
  formatDateTime,
  getScoreTextColor,
  getRecommendationLabel,
  getRecommendationColor,
} from '@/lib/mock-data';

export default function JobDetailPage() {
  const params = useParams();
  const { getJob, getJobResumes } = useApp();

  const jobId = params.id as string;
  const job = getJob(jobId);

  if (!job) {
    return (
      <div className="flex h-full flex-col items-center justify-center space-y-4 p-6">
        <p className="text-muted-foreground">岗位不存在或已被删除</p>
        <Button asChild>
          <Link href="/jobs">返回岗位列表</Link>
        </Button>
      </div>
    );
  }

  const jobResumes = getJobResumes(jobId);
  const evaluatedResumes = jobResumes.filter((r) => r.status === 'evaluated');
  const pendingResumes = jobResumes.filter((r) => r.status === 'pending');

  const weightItems = [
    { label: '专业/经验匹配', value: job.weights.experience },
    { label: '核心技能匹配', value: job.weights.skills },
    { label: '项目/成果质量', value: job.weights.projects },
    { label: '沟通与协作', value: job.weights.collaboration },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      <div>
        <Button variant="ghost" size="sm" asChild className="mb-2">
          <Link href="/jobs">
            <ArrowLeft className="mr-1 h-4 w-4" />
            返回岗位列表
          </Link>
        </Button>
        <PageHeader
          title={job.name}
          description={`${job.department} · 创建于 ${formatDate(job.createdAt)}`}
          actions={
            <Button asChild>
              <Link href={`/resumes/upload?jobId=${job.id}`}>
                <Upload className="mr-2 h-4 w-4" />
                上传简历
              </Link>
            </Button>
          }
        />
      </div>

      {/* 统计概览 */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">收到简历</p>
              <p className="text-2xl font-bold tabular-nums text-foreground">{jobResumes.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50">
              <CheckCircle2 className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">已评估</p>
              <p className="text-2xl font-bold tabular-nums text-foreground">{evaluatedResumes.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50">
              <Clock className="h-6 w-6 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">待处理</p>
              <p className="text-2xl font-bold tabular-nums text-foreground">{pendingResumes.length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* JD 信息 */}
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">岗位信息</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">岗位名称：</span>
                  <span className="text-sm font-medium text-foreground">{job.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">所属部门：</span>
                  <span className="text-sm font-medium text-foreground">{job.department}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">创建时间：</span>
                  <span className="text-sm font-medium text-foreground">{formatDate(job.createdAt)}</span>
                </div>
              </div>

              {job.responsibilities && (
                <>
                  <Separator />
                  <div>
                    <h4 className="mb-2 text-sm font-semibold text-foreground">岗位职责</h4>
                    <div className="whitespace-pre-line rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground">
                      {job.responsibilities}
                    </div>
                  </div>
                </>
              )}

              <Separator />

              <div>
                <h4 className="mb-2 text-sm font-semibold text-foreground">任职要求 - 必须项</h4>
                <ul className="space-y-2">
                  {job.requirementsMust.map((req, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>

              {job.requirementsPreferred.length > 0 && (
                <>
                  <Separator />
                  <div>
                    <h4 className="mb-2 text-sm font-semibold text-foreground">任职要求 - 优先项</h4>
                    <ul className="space-y-2">
                      {job.requirementsPreferred.map((req, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* 评分权重 */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="text-base">评分权重</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {weightItems.map((item) => (
              <div key={item.label}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className="font-semibold tabular-nums text-foreground">{item.value}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* 简历评估结果列表 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">候选人评估结果</CardTitle>
        </CardHeader>
        <CardContent>
          {jobResumes.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <FileText className="mb-3 h-10 w-10 text-muted-foreground/40" />
              <p className="mb-4 text-sm text-muted-foreground">暂无候选人简历</p>
              <Button asChild size="sm">
                <Link href={`/resumes/upload?jobId=${job.id}`}>
                  <Upload className="mr-2 h-4 w-4" />
                  上传简历
                </Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-2">
              {jobResumes.map((resume) => (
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
                        {resume.fileName} · {formatDateTime(resume.uploadTime)}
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
    </div>
  );
}
