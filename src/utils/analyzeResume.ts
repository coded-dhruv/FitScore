import { supabase } from '@/integrations/supabase/client';
import type { AnalysisResult, ParsedResume, JobTarget } from '@/types';

export async function analyzeResume(
  parsedResume: ParsedResume,
  jobTarget: JobTarget
): Promise<AnalysisResult> {
  const { data, error } = await supabase.functions.invoke('analyze-resume', {
    body: {
      resumeText: parsedResume.rawText,
      companyType: jobTarget.company?.type || 'general',
      companyName: jobTarget.company?.name || '',
      roleName: jobTarget.roleName,
      jobDescription: jobTarget.jobDescription,
    },
  });

  if (error) {
    console.error('Analysis error:', error);
    throw new Error(error.message || 'Failed to analyze resume');
  }

  if (!data?.analysis) {
    throw new Error('Invalid response from analysis service');
  }

  return data.analysis as AnalysisResult;
}
