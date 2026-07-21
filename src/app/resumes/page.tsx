'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/app-context';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Upload,
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  FileText,
  Users,
} from 'lucide-react';
import {
  formatDateTime,
  getScoreTextColor,
  getRecommendationLabel,
  getRecommendationColor,
} from '@/lib/mock-data';

type SortOrder = 'asc' | 'desc' | 'none';

export default function ResumesPage() {
  const router = useRouter();
  const { resumes, jobs } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [jobFilter, setJobFilter] = useState<string>('all');
  const [recFilter, setRecFilter] = useState<string>('all');
  const [scoreSort, setScoreSort] = useState<SortOrder>('none');

  const getJobName = (jobId: string) => jobs.find((j) => j.id === jobId)?.name ?? '未知岗位';

  const filteredResumes = useMemo(() => {
    let result = resumes;

    // 搜索
    if (searchQuery.trim()) {
      result = result.filter((r) =>
        r.candidateName.toLowerCase().includes(searchQuery.toLowerCase().trim()),
      );
    }

    // 岗位筛选
    if (jobFilter !== 'all') {
      result = result.filter((r) => r.jobId === jobFilter);
    }

    // 推荐筛选
    if (recFilter !== 'all') {
      result = result.filter((r) => r.evaluation?.recommendation === recFilter);
    }

    // 排序
    if (scoreSort !== 'none') {
      result = [...result].sort((a, b) => {
        const scoreA = a.evaluation?.overallScore ?? -1;
        const scoreB = b.evaluation?.overallScore ?? -1;
        return scoreSort === 'asc' ? scoreA - scoreB : scoreB - scoreA;
      });
    }

    return result;
  }, [resumes, searchQuery, jobFilter, recFilter, scoreSort]);

  const toggleScoreSort = () => {
    setScoreSort((prev) => {
      if (prev === 'none') return 'desc';
      if (prev === 'desc') return 'asc';
      return 'none';
    });
  };

  const stats = {
    total: resumes.length,
    evaluated: resumes.filter((r) => r.status === 'evaluated').length,
    recommended: resumes.filter(
      (r) => r.evaluation?.recommendation === 'strong_recommend',
    ).length,
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      <PageHeader
        title="简历库"
        description={`共 ${stats.total} 份简历 · 已评估 ${stats.evaluated} 份 · 推荐 ${stats.recommended} 份`}
        actions={
          <Button asChild>
            <Link href="/resumes/upload">
              <Upload className="mr-2 h-4 w-4" />
              上传简历
            </Link>
          </Button>
        }
      />

      {/* 筛选栏 */}
      <Card>
        <CardContent className="flex flex-wrap items-center gap-3 p-4">
          <div className="relative min-w-[200px] flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="搜索候选人姓名..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={jobFilter} onValueChange={setJobFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="按岗位筛选" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部岗位</SelectItem>
              {jobs.map((job) => (
                <SelectItem key={job.id} value={job.id}>
                  {job.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={recFilter} onValueChange={setRecFilter}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="按建议筛选" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部建议</SelectItem>
              <SelectItem value="strong_recommend">强烈推荐面试</SelectItem>
              <SelectItem value="talent_pool">进入人才库</SelectItem>
              <SelectItem value="not_suitable">暂不合适</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* 简历表格 */}
      <Card>
        <CardContent className="p-0">
          {filteredResumes.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              {resumes.length === 0 ? (
                <>
                  <FileText className="mb-4 h-12 w-12 text-muted-foreground/40" />
                  <p className="mb-4 text-muted-foreground">暂无简历数据</p>
                  <Button asChild>
                    <Link href="/resumes/upload">
                      <Upload className="mr-2 h-4 w-4" />
                      上传简历
                    </Link>
                  </Button>
                </>
              ) : (
                <>
                  <Users className="mb-4 h-12 w-12 text-muted-foreground/40" />
                  <p className="text-muted-foreground">未找到匹配的简历</p>
                </>
              )}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[120px]">候选人</TableHead>
                  <TableHead>应聘岗位</TableHead>
                  <TableHead className="w-[100px]">
                    <button
                      onClick={toggleScoreSort}
                      className="flex items-center gap-1 font-medium hover:text-primary"
                    >
                      匹配度
                      {scoreSort === 'none' && <ArrowUpDown className="h-3.5 w-3.5" />}
                      {scoreSort === 'asc' && <ArrowUp className="h-3.5 w-3.5 text-primary" />}
                      {scoreSort === 'desc' && <ArrowDown className="h-3.5 w-3.5 text-primary" />}
                    </button>
                  </TableHead>
                  <TableHead className="w-[130px]">筛选建议</TableHead>
                  <TableHead className="w-[160px]">上传时间</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredResumes.map((resume) => (
                  <TableRow
                    key={resume.id}
                    className="cursor-pointer"
                    onClick={() => router.push(`/resumes/${resume.id}`)}
                  >
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
                          {resume.candidateName.charAt(0)}
                        </div>
                        <span className="font-medium text-foreground">{resume.candidateName}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-muted-foreground">{getJobName(resume.jobId)}</span>
                    </TableCell>
                    <TableCell>
                      {resume.status === 'evaluated' && resume.evaluation ? (
                        <span className={`text-base font-bold tabular-nums ${getScoreTextColor(resume.evaluation.overallScore)}`}>
                          {resume.evaluation.overallScore}
                        </span>
                      ) : (
                        <Badge variant="outline" className="text-amber-600 bg-amber-50 border-amber-200">
                          待评估
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      {resume.status === 'evaluated' && resume.evaluation ? (
                        <Badge variant="outline" className={getRecommendationColor(resume.evaluation.recommendation)}>
                          {getRecommendationLabel(resume.evaluation.recommendation)}
                        </Badge>
                      ) : (
                        <span className="text-xs text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <span className="text-xs text-muted-foreground">
                        {formatDateTime(resume.uploadTime)}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
