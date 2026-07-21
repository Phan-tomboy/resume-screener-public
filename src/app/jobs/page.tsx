'use client';

import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Briefcase, FileText, CheckCircle2, Calendar, ArrowRight } from 'lucide-react';
import { formatDate } from '@/lib/mock-data';

export default function JobsPage() {
  const { jobs, resumes } = useApp();

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      <PageHeader
        title="岗位管理"
        description={`共 ${jobs.length} 个岗位`}
        actions={
          <Button asChild>
            <Link href="/jobs/new">
              <Plus className="mr-2 h-4 w-4" />
              新建岗位
            </Link>
          </Button>
        }
      />

      {jobs.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-20 text-center">
            <Briefcase className="mb-4 h-12 w-12 text-muted-foreground/40" />
            <p className="mb-4 text-muted-foreground">暂无岗位，点击下方按钮创建第一个岗位</p>
            <Button asChild>
              <Link href="/jobs/new">
                <Plus className="mr-2 h-4 w-4" />
                新建岗位
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => {
            const jobResumes = resumes.filter((r) => r.jobId === job.id);
            const evaluatedCount = jobResumes.filter((r) => r.status === 'evaluated').length;
            return (
              <Card
                key={job.id}
                className="group cursor-pointer border-border transition-all hover:border-primary hover:shadow-md"
              >
                <Link href={`/jobs/${job.id}`} className="block">
                  <CardContent className="p-5">
                    {/* 头部 */}
                    <div className="mb-4 flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                          <Briefcase className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">{job.name}</h3>
                          <Badge variant="secondary" className="mt-1 text-xs">
                            {job.department}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    {/* 统计数据 */}
                    <div className="mb-4 grid grid-cols-2 gap-3">
                      <div className="rounded-lg bg-muted/50 p-3">
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <FileText className="h-3.5 w-3.5" />
                          收到简历
                        </div>
                        <p className="mt-1 text-xl font-bold tabular-nums text-foreground">
                          {jobResumes.length}
                        </p>
                      </div>
                      <div className="rounded-lg bg-muted/50 p-3">
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          已评估
                        </div>
                        <p className="mt-1 text-xl font-bold tabular-nums text-foreground">
                          {evaluatedCount}
                        </p>
                      </div>
                    </div>

                    {/* 要求预览 */}
                    <div className="mb-4">
                      <p className="mb-1.5 text-xs font-medium text-muted-foreground">必须要求</p>
                      <div className="flex flex-wrap gap-1.5">
                        {job.requirementsMust.slice(0, 3).map((req, i) => (
                          <span
                            key={i}
                            className="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                          >
                            {req.length > 12 ? req.slice(0, 12) + '...' : req}
                          </span>
                        ))}
                        {job.requirementsMust.length > 3 && (
                          <span className="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                            +{job.requirementsMust.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* 底部 */}
                    <div className="flex items-center justify-between border-t border-border pt-3">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatDate(job.createdAt)}
                      </div>
                      <span className="flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                        查看详情
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </CardContent>
                </Link>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
