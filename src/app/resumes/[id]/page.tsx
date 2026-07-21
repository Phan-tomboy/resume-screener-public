'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from 'recharts';
import { useApp } from '@/lib/app-context';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  ArrowLeft,
  FileText,
  Calendar,
  Briefcase,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Sparkles,
  Loader2,
  ThumbsUp,
  Lightbulb,
} from 'lucide-react';
import {
  formatDateTime,
  getScoreTextColor,
  getScoreBgColor,
  getRecommendationLabel,
  getRecommendationColor,
} from '@/lib/mock-data';

const dimensionLabels: { key: string; label: string }[] = [
  { key: 'experience', label: '专业/经验' },
  { key: 'skills', label: '核心技能' },
  { key: 'projects', label: '项目成果' },
  { key: 'collaboration', label: '沟通协作' },
];

export default function ResumeDetailPage() {
  const params = useParams();
  const { getResume, getJob, evaluateResume } = useApp();
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [animatedScores, setAnimatedScores] = useState(false);

  const resumeId = params.id as string;
  const resume = getResume(resumeId);

  const job = resume ? getJob(resume.jobId) : undefined;

  useEffect(() => {
    if (resume?.status === 'evaluated') {
      const timer = setTimeout(() => setAnimatedScores(true), 100);
      return () => clearTimeout(timer);
    }
  }, [resume?.status]);

  if (!resume) {
    return (
      <div className="flex h-full flex-col items-center justify-center space-y-4 p-6">
        <p className="text-muted-foreground">简历不存在或已被删除</p>
        <Button asChild>
          <Link href="/resumes">返回简历库</Link>
        </Button>
      </div>
    );
  }

  const handleEvaluate = async () => {
    setIsEvaluating(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    evaluateResume(resumeId);
    setIsEvaluating(false);
  };

  // 待评估状态
  if (resume.status === 'pending') {
    return (
      <div className="mx-auto max-w-4xl space-y-6 p-6">
        <div>
          <Button variant="ghost" size="sm" asChild className="mb-2">
            <Link href="/resumes">
              <ArrowLeft className="mr-1 h-4 w-4" />
              返回简历库
            </Link>
          </Button>
          <PageHeader title={resume.candidateName} description={resume.fileName} />
        </div>

        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              {isEvaluating ? (
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              ) : (
                <Sparkles className="h-8 w-8 text-primary" />
              )}
            </div>
            <h3 className="mb-2 text-lg font-semibold text-foreground">
              {isEvaluating ? 'AI 正在评估中...' : '该简历尚未评估'}
            </h3>
            <p className="mb-6 max-w-md text-sm text-muted-foreground">
              {isEvaluating
                ? 'AI 正在分析候选人简历与岗位要求的匹配度，请稍候...'
                : `点击下方按钮，AI 将根据「${job?.name ?? '岗位'}」的要求对候选人进行智能评估。`}
            </p>
            {!isEvaluating && (
              <Button onClick={handleEvaluate} size="lg">
                <Sparkles className="mr-2 h-4 w-4" />
                开始 AI 评估
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  const evaluation = resume.evaluation!;
  const radarData = dimensionLabels.map((dim) => ({
    dimension: dim.label,
    score: animatedScores ? evaluation.dimensions[dim.key as keyof typeof evaluation.dimensions] : 0,
  }));

  const dimensionItems = dimensionLabels.map((dim) => ({
    label: dim.label,
    value: evaluation.dimensions[dim.key as keyof typeof evaluation.dimensions],
  }));

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      {/* 顶部导航 */}
      <div>
        <Button variant="ghost" size="sm" asChild className="mb-2">
          <Link href="/resumes">
            <ArrowLeft className="mr-1 h-4 w-4" />
            返回简历库
          </Link>
        </Button>
      </div>

      {/* 候选人概览 + 综合评分 */}
      <Card className={`border-2 ${getScoreBgColor(evaluation.overallScore)}`}>
        <CardContent className="p-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-2xl font-bold text-primary shadow-sm">
                {resume.candidateName.charAt(0)}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">{resume.candidateName}</h1>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Briefcase className="h-3.5 w-3.5" />
                    {job?.name}
                  </span>
                  <span className="flex items-center gap-1">
                    <FileText className="h-3.5 w-3.5" />
                    {resume.fileName}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatDateTime(resume.uploadTime)}
                  </span>
                </div>
              </div>
            </div>

            {/* 综合评分 */}
            <div className="flex flex-col items-center rounded-2xl bg-white px-8 py-4 shadow-sm">
              <span className="text-xs text-muted-foreground">综合匹配度</span>
              <span className={`text-5xl font-extrabold tabular-nums ${getScoreTextColor(evaluation.overallScore)}`}>
                {evaluation.overallScore}
              </span>
              <span className="text-xs text-muted-foreground">分</span>
            </div>
          </div>

          {/* 评估摘要 */}
          <div className="mt-4 rounded-xl bg-white/60 p-4">
            <p className="text-sm leading-relaxed text-foreground">{evaluation.summary}</p>
          </div>
        </CardContent>
      </Card>

      {/* 评分明细 + 雷达图 */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* 雷达图 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">能力雷达图</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="75%">
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis
                  dataKey="dimension"
                  tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
                />
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 100]}
                  tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }}
                />
                <Radar
                  name="评分"
                  dataKey="score"
                  stroke="var(--primary)"
                  fill="var(--primary)"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 评分进度条 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">评分明细</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {dimensionItems.map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">{item.label}</span>
                  <span className={`text-lg font-bold tabular-nums ${getScoreTextColor(item.value)}`}>
                    {item.value}
                    <span className="text-xs font-normal text-muted-foreground"> / 100</span>
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ease-out ${
                      item.value >= 75
                        ? 'bg-emerald-500'
                        : item.value >= 50
                          ? 'bg-amber-500'
                          : 'bg-red-500'
                    }`}
                    style={{
                      width: animatedScores ? `${item.value}%` : '0%',
                      transitionDelay: '200ms',
                    }}
                  />
                </div>
              </div>
            ))}

            <Separator />

            {/* 筛选建议 */}
            <div>
              <p className="mb-2 text-sm font-medium text-foreground">筛选建议</p>
              <div
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 ${getRecommendationColor(evaluation.recommendation)}`}
              >
                {evaluation.recommendation === 'strong_recommend' && (
                  <ThumbsUp className="h-4 w-4" />
                )}
                {evaluation.recommendation === 'talent_pool' && (
                  <Lightbulb className="h-4 w-4" />
                )}
                {evaluation.recommendation === 'not_suitable' && (
                  <AlertTriangle className="h-4 w-4" />
                )}
                <span className="text-sm font-semibold">
                  {getRecommendationLabel(evaluation.recommendation)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 核心优势 & 主要风险 */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* 核心优势 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              </div>
              核心优势
            </CardTitle>
          </CardHeader>
          <CardContent>
            {evaluation.strengths.length > 0 ? (
              <div className="space-y-2">
                {evaluation.strengths.map((strength, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <p className="text-sm text-emerald-900">{strength}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">暂无明显优势</p>
            )}
          </CardContent>
        </Card>

        {/* 主要风险 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
              </div>
              主要风险/顾虑
            </CardTitle>
          </CardHeader>
          <CardContent>
            {evaluation.risks.length > 0 ? (
              <div className="space-y-2">
                {evaluation.risks.map((risk, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white">
                      !
                    </span>
                    <p className="text-sm text-amber-900">{risk}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">未发现明显风险</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* 面试建议 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10">
              <HelpCircle className="h-4 w-4 text-primary" />
            </div>
            面试建议 - 重点核实问题
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {evaluation.interviewQuestions.map((question, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-lg border border-border bg-muted/30 p-4"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  Q{i + 1}
                </span>
                <p className="pt-0.5 text-sm leading-relaxed text-foreground">{question}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 底部操作 */}
      <div className="flex items-center justify-between">
        <Button variant="outline" asChild>
          <Link href="/resumes">
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回列表
          </Link>
        </Button>
        <div className="flex gap-2">
          {job && (
            <Button variant="outline" asChild>
              <Link href={`/jobs/${job.id}`}>查看岗位详情</Link>
            </Button>
          )}
          <Button asChild>
            <Link href="/resumes/upload">
              <FileText className="mr-2 h-4 w-4" />
              上传更多简历
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
