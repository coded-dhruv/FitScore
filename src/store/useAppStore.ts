import { create } from 'zustand';
import type { ParsedResume, JobTarget, AnalysisResult, AnalysisStatus, Company } from '@/types';

interface AppState {
  // Resume
  resumeFile: File | null;
  parsedResume: ParsedResume | null;
  
  // Job Target
  jobTarget: JobTarget;
  
  // Analysis
  analysisResult: AnalysisResult | null;
  analysisStatus: AnalysisStatus;
  analysisError: string | null;
  
  // Actions
  setResumeFile: (file: File | null) => void;
  setParsedResume: (resume: ParsedResume | null) => void;
  setCompany: (company: Company | null) => void;
  setRoleName: (name: string) => void;
  setJobDescription: (description: string) => void;
  setAnalysisResult: (result: AnalysisResult | null) => void;
  setAnalysisStatus: (status: AnalysisStatus) => void;
  setAnalysisError: (error: string | null) => void;
  resetAnalysis: () => void;
  resetAll: () => void;
}

const initialJobTarget: JobTarget = {
  company: null,
  roleName: '',
  jobDescription: '',
};

export const useAppStore = create<AppState>((set) => ({
  // Initial state
  resumeFile: null,
  parsedResume: null,
  jobTarget: initialJobTarget,
  analysisResult: null,
  analysisStatus: 'idle',
  analysisError: null,

  // Actions
  setResumeFile: (file) => set({ resumeFile: file }),
  
  setParsedResume: (resume) => set({ parsedResume: resume }),
  
  setCompany: (company) => set((state) => ({
    jobTarget: { ...state.jobTarget, company }
  })),
  
  setRoleName: (name) => set((state) => ({
    jobTarget: { ...state.jobTarget, roleName: name }
  })),
  
  setJobDescription: (description) => set((state) => ({
    jobTarget: { ...state.jobTarget, jobDescription: description }
  })),
  
  setAnalysisResult: (result) => set({ analysisResult: result }),
  
  setAnalysisStatus: (status) => set({ analysisStatus: status }),
  
  setAnalysisError: (error) => set({ analysisError: error }),
  
  resetAnalysis: () => set({
    analysisResult: null,
    analysisStatus: 'idle',
    analysisError: null,
  }),
  
  resetAll: () => set({
    resumeFile: null,
    parsedResume: null,
    jobTarget: initialJobTarget,
    analysisResult: null,
    analysisStatus: 'idle',
    analysisError: null,
  }),
}));
