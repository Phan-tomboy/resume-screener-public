'use client';

import { useState, useCallback, useRef, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/lib/app-context';
import { PageHeader } from '@/components/layout/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  ArrowLeft,
  Upload,
  FileText,
  X,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import {
  type Resume,
  getScoreTextColor,
  getRecommendationLabel,
  getRecommendationColor,
} from '@/lib/mock-data';

interface UploadedFile {
  file: File;
  candidateName: string;
  status: 'pending' | 'processing' | 'done';
  result?: Resume;
}

export default function UploadResumePage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-64 items-center justify-center">
          <div className="text-sm text-muted-foreground">加载中...</div>
        </div>
      }
    >
      <UploadResumeContent />
    </Suspense>
  );
}

function UploadResumeContent() {
  const searchParams = useSearchParams();
  const { jobs, addResumes, evaluateResume } = useApp();

  const [selectedJobId, setSelectedJobId] = useState<string>(searchParams.get('jobId') ?? '');
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-select first job if none selected
  useEffect(() => {
    if (!selectedJobId && jobs.length > 0) {
      setSelectedJobId(jobs[0].id);
    }
  }, [jobs, selectedJobId]);

  const extractCandidateName = (fileName: string): string => {
    // 去掉扩展名
    const nameWithoutExt = fileName.replace(/\.(pdf|docx?|PDF|DOCX?)$/, '');
    // 尝试提取姓名（取下划线、连字符或空格前的部分）
    const parts = nameWithoutExt.split(/[_\-_\s]/);
    const name = parts[0]?.trim();
    return name || nameWithoutExt;
  };

  const handleFiles = useCallback((newFiles: FileList | File[]) => {
    const validFiles = Array.from(newFiles).filter((file) => {
      const ext = file.name.toLowerCase().split('.').pop();
      return ext === 'pdf' || ext === 'doc' || ext === 'docx';
    });

    const uploadedFiles: UploadedFile[] = validFiles.map((file) => ({
      file,
      candidateName: extractCandidateName(file.name),
      status: 'pending' as const,
    }));

    setFiles((prev) => [...prev, ...uploadedFiles]);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      handleFiles(e.dataTransfer.files);
    },
    [handleFiles],
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
      e.target.value = '';
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const updateCandidateName = (index: number, name: string) => {
    setFiles((prev) =>
      prev.map((f, i) => (i === index ? { ...f, candidateName: name } : f)),
    );
  };

  const handleUpload = async () => {
    if (!selectedJobId || files.length === 0) return;
    setIsProcessing(true);

    // 模拟上传处理
    const fileData = files.map((f) => ({
      name: f.file.name,
      candidateName: f.candidateName,
    }));

    // 逐步处理每个文件
    for (let i = 0; i < files.length; i++) {
      // 标记为处理中
      setFiles((prev) =>
        prev.map((f, idx) => (idx === i ? { ...f, status: 'processing' } : f)),
      );
      // 模拟处理延迟
      await new Promise((resolve) => setTimeout(resolve, 600));
    }

    // 批量添加简历
    const newResumes = addResumes(fileData, selectedJobId);

    // 逐个评估
    for (let i = 0; i < newResumes.length; i++) {
      evaluateResume(newResumes[i].id);
      setFiles((prev) =>
        prev.map((f, idx) =>
          idx === i ? { ...f, status: 'done', result: newResumes[i] } : f,
        ),
      );
      await new Promise((resolve) => setTimeout(resolve, 400));
    }

    setIsProcessing(false);
  };

  const allDone = files.length > 0 && files.every((f) => f.status === 'done');

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      <div>
        <Button variant="ghost" size="sm" asChild className="mb-2">
          <Link href="/resumes">
            <ArrowLeft className="mr-1 h-4 w-4" />
            返回简历库
          </Link>
        </Button>
        <PageHeader title="上传简历" description="批量上传候选人简历，AI将自动进行评估" />
      </div>

      {/* 关联岗位选择 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">关联岗位</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label>选择评估岗位</Label>
            <Select value={selectedJobId} onValueChange={setSelectedJobId}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="请选择岗位" />
              </SelectTrigger>
              <SelectContent>
                {jobs.map((job) => (
                  <SelectItem key={job.id} value={job.id}>
                    {job.name} - {job.department}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {jobs.length === 0 && (
              <p className="flex items-center gap-1.5 text-xs text-amber-600">
                <AlertCircle className="h-3.5 w-3.5" />
                暂无岗位，请先
                <Link href="/jobs/new" className="font-medium text-primary underline">
                  创建岗位
                </Link>
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* 拖拽上传区域 */}
      <Card>
        <CardContent className="p-6">
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => fileInputRef.current?.click()}
            className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed py-12 transition-colors ${
              isDragOver
                ? 'border-primary bg-primary/5'
                : 'border-border hover:border-primary/50 hover:bg-muted/30'
            }`}
          >
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Upload className="h-8 w-8 text-primary" />
            </div>
            <p className="mb-1 text-sm font-medium text-foreground">
              拖拽文件到此处，或点击选择文件
            </p>
            <p className="text-xs text-muted-foreground">支持 PDF、Word 格式，可批量上传</p>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".pdf,.doc,.docx"
              onChange={handleFileInput}
              className="hidden"
            />
          </div>
        </CardContent>
      </Card>

      {/* 文件列表 */}
      {files.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">待上传文件 ({files.length})</CardTitle>
              {allDone && (
                <Button size="sm" asChild>
                  <Link href="/resumes">查看评估结果</Link>
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {files.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-lg border border-border p-3"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">{item.file.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {(item.file.size / 1024).toFixed(0)} KB
                      </span>
                    </div>
                    {item.status === 'done' ? (
                      <div className="flex items-center gap-3">
                        {item.result?.evaluation && (
                          <>
                            <span className={`text-sm font-bold tabular-nums ${getScoreTextColor(item.result.evaluation.overallScore)}`}>
                              综合评分：{item.result.evaluation.overallScore}
                            </span>
                            <span
                              className={`rounded border px-1.5 py-0.5 text-xs ${getRecommendationColor(item.result.evaluation.recommendation)}`}
                            >
                              {getRecommendationLabel(item.result.evaluation.recommendation)}
                            </span>
                          </>
                        )}
                      </div>
                    ) : (
                      <Input
                        value={item.candidateName}
                        onChange={(e) => updateCandidateName(index, e.target.value)}
                        placeholder="候选人姓名"
                        className="h-7 max-w-[200px] text-xs"
                        disabled={item.status !== 'pending'}
                      />
                    )}
                  </div>
                  <div className="shrink-0">
                    {item.status === 'pending' && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => removeFile(index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                    {item.status === 'processing' && (
                      <Loader2 className="h-5 w-5 animate-spin text-primary" />
                    )}
                    {item.status === 'done' && (
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    )}
                  </div>
                </div>
              ))}
            </div>

            {!allDone && (
              <div className="mt-4 flex items-center justify-end gap-3">
                <Button variant="outline" onClick={() => setFiles([])} disabled={isProcessing}>
                  清空
                </Button>
                <Button
                  onClick={handleUpload}
                  disabled={!selectedJobId || isProcessing || files.some((f) => !f.candidateName.trim())}
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      正在处理...
                    </>
                  ) : (
                    <>
                      <Upload className="mr-2 h-4 w-4" />
                      开始上传并评估
                    </>
                  )}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
