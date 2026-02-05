export interface ParsedResume {
  rawText: string;
  skills: string[];
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: ProjectItem[];
  summary?: string;
}

export interface ExperienceItem {
  title: string;
  company: string;
  duration: string;
  description: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
}

export interface ProjectItem {
  name: string;
  description: string;
  technologies: string[];
}

export interface Company {
  id: string;
  name: string;
  type: CompanyType;
  description: string;
  focusAreas: string[];
}

export type CompanyType = 'faang' | 'startup' | 'enterprise' | 'product' | 'consulting';

export interface AnalysisResult {
  overallScore: number;
  atsPassProbability: number;
  summary: string;
  skillMatch: {
    score: number;
    matchedSkills: string[];
    missingCriticalSkills: string[];
    overusedIrrelevantSkills: string[];
  };
  experienceRelevance: {
    score: number;
    strengths: string[];
    weaknesses: string[];
    quantificationScore: number;
    impactClarityScore: number;
  };
  companyFit: {
    score: number;
    culturalAlignment: string[];
    domainRelevance: string[];
    concerns: string[];
  };
  atsOptimization: {
    score: number;
    keywordAlignment: string[];
    missingKeywords: string[];
    structureIssues: string[];
    redFlags: string[];
  };
  bulletRewrites: BulletRewrite[];
  topRecommendations: string[];
}

export interface BulletRewrite {
  original: string;
  improved: string;
  reason: string;
}

export interface JobTarget {
  company: Company | null;
  roleName: string;
  jobDescription: string;
}

export type AnalysisStatus = 'idle' | 'parsing' | 'analyzing' | 'complete' | 'error';
