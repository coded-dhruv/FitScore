import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, RotateCcw, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ResumeUploader } from '@/components/ResumeUploader';
import { ResumePreview } from '@/components/ResumePreview';
import { JobSelector } from '@/components/JobSelector';
import { AnalysisDashboard } from '@/components/AnalysisDashboard';
import { AnalysisLoader } from '@/components/AnalysisLoader';
import { useAppStore } from '@/store/useAppStore';
import { analyzeResume } from '@/utils/analyzeResume';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const {
    parsedResume,
    jobTarget,
    analysisResult,
    analysisStatus,
    analysisError,
    setAnalysisResult,
    setAnalysisStatus,
    setAnalysisError,
    resetAnalysis,
    resetAll,
  } = useAppStore();
  const { toast } = useToast();

  const canAnalyze = parsedResume && (jobTarget.company || jobTarget.jobDescription);
  const isAnalyzing = analysisStatus === 'analyzing';
  const isParsing = analysisStatus === 'parsing';

  const handleAnalyze = async () => {
    if (!parsedResume) return;

    setAnalysisStatus('analyzing');
    setAnalysisError(null);

    try {
      const result = await analyzeResume(parsedResume, jobTarget);
      setAnalysisResult(result);
      setAnalysisStatus('complete');
      toast({
        title: 'Analysis complete!',
        description: `Your resume scored ${result.overallScore}/100 for this role`,
      });
    } catch (error) {
      console.error('Analysis error:', error);
      setAnalysisStatus('error');
      setAnalysisError(error instanceof Error ? error.message : 'Analysis failed');
      toast({
        title: 'Analysis failed',
        description: error instanceof Error ? error.message : 'Please try again',
        variant: 'destructive',
      });
    }
  };

  const handleStartOver = () => {
    resetAll();
  };

  const handleReanalyze = () => {
    resetAnalysis();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-accent/60 flex items-center justify-center shadow-glow">
              <Sparkles className="w-5 h-5 text-accent-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold">FitScore</h1>
              <p className="text-xs text-muted-foreground">Company-Specific Resume Analyzer</p>
            </div>
          </div>
          {(parsedResume || analysisResult) && (
            <Button variant="ghost" size="sm" onClick={handleStartOver} className="gap-2">
              <RotateCcw className="w-4 h-4" />
              Start Over
            </Button>
          )}
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Loading State */}
        {(isParsing || isAnalyzing) && (
          <AnalysisLoader status={isParsing ? 'parsing' : 'analyzing'} />
        )}

        {/* Error State */}
        {analysisError && analysisStatus === 'error' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-xl mx-auto mb-8"
          >
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{analysisError}</AlertDescription>
            </Alert>
          </motion.div>
        )}

        {/* Main Content */}
        {!isParsing && !isAnalyzing && (
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Panel - Input */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Resume Upload */}
              <Card className="p-6">
                <div className="mb-4">
                  <h2 className="text-lg font-semibold mb-1">Your Resume</h2>
                  <p className="text-sm text-muted-foreground">
                    Upload your resume to get started
                  </p>
                </div>
                <ResumeUploader />
              </Card>

              {/* Resume Preview */}
              {parsedResume && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Card className="p-6">
                    <div className="mb-4">
                      <h2 className="text-lg font-semibold mb-1">Resume Preview</h2>
                      <p className="text-sm text-muted-foreground">
                        Extracted content from your resume
                      </p>
                    </div>
                    <div className="h-[300px]">
                      <ResumePreview />
                    </div>
                  </Card>
                </motion.div>
              )}

              {/* Job Target */}
              {parsedResume && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <Card className="p-6">
                    <div className="mb-4">
                      <h2 className="text-lg font-semibold mb-1">Target Position</h2>
                      <p className="text-sm text-muted-foreground">
                        Select a company and role for tailored analysis
                      </p>
                    </div>
                    <JobSelector />
                  </Card>
                </motion.div>
              )}

              {/* Analyze Button */}
              {parsedResume && !analysisResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Button
                    size="lg"
                    className="w-full gap-2 h-14 text-lg bg-accent hover:bg-accent/90 text-accent-foreground"
                    onClick={handleAnalyze}
                    disabled={!canAnalyze || isAnalyzing}
                  >
                    <Sparkles className="w-5 h-5" />
                    Analyze Resume Fit
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                  {!canAnalyze && parsedResume && (
                    <p className="text-xs text-muted-foreground text-center mt-2">
                      Select a company or paste a job description to enable analysis
                    </p>
                  )}
                </motion.div>
              )}

              {/* Reanalyze Button */}
              {analysisResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full gap-2"
                    onClick={handleReanalyze}
                  >
                    <RotateCcw className="w-4 h-4" />
                    Modify & Reanalyze
                  </Button>
                </motion.div>
              )}
            </motion.div>

            {/* Right Panel - Results */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:sticky lg:top-24 lg:self-start"
            >
              {analysisResult ? (
                <div className="h-[calc(100vh-8rem)]">
                  <AnalysisDashboard />
                </div>
              ) : (
                <Card className="p-8 h-[500px] flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center mx-auto mb-4">
                      <Sparkles className="w-8 h-8 text-muted-foreground/50" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">Analysis Results</h3>
                    <p className="text-sm text-muted-foreground max-w-sm">
                      Upload your resume and select a target company to see detailed
                      fit analysis and personalized recommendations
                    </p>
                  </div>
                </Card>
              )}
            </motion.div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>FitScore — Company-Specific Resume Analyzer</p>
          <p className="mt-1">Get actionable feedback to improve your resume for your dream job</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
