'use client';

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import {
  type Job,
  type Resume,
  type ScoreWeights,
  type Evaluation,
  initialJobs,
  initialResumes,
  generateEvaluation,
} from './mock-data';

interface AppContextValue {
  jobs: Job[];
  resumes: Resume[];
  addJob: (job: Omit<Job, 'id' | 'createdAt'>) => Job;
  getJob: (id: string) => Job | undefined;
  addResumes: (files: { name: string; candidateName: string }[], jobId: string) => Resume[];
  getResume: (id: string) => Resume | undefined;
  evaluateResume: (id: string) => void;
  getJobResumes: (jobId: string) => Resume[];
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [resumes, setResumes] = useState<Resume[]>(initialResumes);

  const addJob = useCallback((job: Omit<Job, 'id' | 'createdAt'>): Job => {
    const newJob: Job = {
      ...job,
      id: `job-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setJobs((prev) => [newJob, ...prev]);
    return newJob;
  }, []);

  const getJob = useCallback(
    (id: string) => jobs.find((j) => j.id === id),
    [jobs],
  );

  const addResumes = useCallback(
    (files: { name: string; candidateName: string }[], jobId: string): Resume[] => {
      const newResumes: Resume[] = files.map((file, index) => {
        const id = `resume-${Date.now()}-${index}`;
        return {
          id,
          candidateName: file.candidateName,
          jobId,
          fileName: file.name,
          uploadTime: new Date().toISOString(),
          status: 'pending' as const,
        };
      });
      setResumes((prev) => [...newResumes, ...prev]);
      return newResumes;
    },
    [],
  );

  const evaluateResume = useCallback(
    (id: string) => {
      setResumes((prev) =>
        prev.map((r) => {
          if (r.id !== id || r.status === 'evaluated') return r;
          const job = jobs.find((j) => j.id === r.jobId);
          if (!job) return r;
          const evaluation: Evaluation = generateEvaluation(
            r.candidateName,
            r.jobId,
            job.weights,
          );
          return { ...r, status: 'evaluated' as const, evaluation };
        }),
      );
    },
    [jobs],
  );

  const getResume = useCallback(
    (id: string) => resumes.find((r) => r.id === id),
    [resumes],
  );

  const getJobResumes = useCallback(
    (jobId: string) => resumes.filter((r) => r.jobId === jobId),
    [resumes],
  );

  return (
    <AppContext.Provider
      value={{ jobs, resumes, addJob, getJob, addResumes, getResume, evaluateResume, getJobResumes }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

export type { Job, Resume, ScoreWeights, Evaluation };
