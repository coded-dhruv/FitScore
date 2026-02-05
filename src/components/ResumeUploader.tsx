import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, X, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/useAppStore';
import { parseResumeFile } from '@/utils/resumeParser';
import { useToast } from '@/hooks/use-toast';

export function ResumeUploader() {
  const { resumeFile, parsedResume, analysisStatus, setResumeFile, setParsedResume, setAnalysisStatus, setAnalysisError } = useAppStore();
  const [isParsing, setIsParsing] = useState(false);
  const { toast } = useToast();

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setResumeFile(file);
    setIsParsing(true);
    setAnalysisStatus('parsing');
    setAnalysisError(null);

    try {
      const parsed = await parseResumeFile(file);
      setParsedResume(parsed);
      setAnalysisStatus('idle');
      toast({
        title: 'Resume parsed successfully',
        description: `Found ${parsed.skills.length} skills and ${parsed.experience.length} experience entries`,
      });
    } catch (error) {
      console.error('Parse error:', error);
      setAnalysisStatus('error');
      setAnalysisError(error instanceof Error ? error.message : 'Failed to parse resume');
      toast({
        title: 'Failed to parse resume',
        description: error instanceof Error ? error.message : 'Please try a different file',
        variant: 'destructive',
      });
    } finally {
      setIsParsing(false);
    }
  }, [setResumeFile, setParsedResume, setAnalysisStatus, setAnalysisError, toast]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/msword': ['.doc'],
    },
    maxFiles: 1,
    disabled: isParsing || analysisStatus === 'analyzing',
  });

  const removeFile = () => {
    setResumeFile(null);
    setParsedResume(null);
  };

  const isDisabled = isParsing || analysisStatus === 'analyzing';

  const rootProps = getRootProps();

  return (
    <div className="space-y-4">
      <AnimatePresence mode="wait">
        {!resumeFile ? (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div
              {...rootProps}
              className={`
                relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer
                transition-all duration-300 ease-out
                ${isDragActive 
                  ? 'border-accent bg-accent/5 scale-[1.02]' 
                  : 'border-border hover:border-accent/50 hover:bg-secondary/50'
                }
                ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}
              `}
          >
            <input {...getInputProps()} />
            <div className="flex flex-col items-center gap-4">
              <div className={`
                w-16 h-16 rounded-full flex items-center justify-center
                transition-colors duration-300
                ${isDragActive ? 'bg-accent text-accent-foreground' : 'bg-secondary text-muted-foreground'}
              `}>
                <Upload className="w-7 h-7" />
              </div>
              <div>
                <p className="font-semibold text-foreground mb-1">
                  {isDragActive ? 'Drop your resume here' : 'Upload your resume'}
                </p>
                <p className="text-sm text-muted-foreground">
                  Drag and drop or click to browse • PDF or DOCX
                </p>
              </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="file-info"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="relative border border-border rounded-xl p-4 bg-card"
          >
            <div className="flex items-center gap-4">
              <div className={`
                w-12 h-12 rounded-lg flex items-center justify-center
                ${isParsing ? 'bg-accent/10' : parsedResume ? 'bg-success/10' : 'bg-secondary'}
              `}>
                {isParsing ? (
                  <Loader2 className="w-6 h-6 text-accent animate-spin" />
                ) : parsedResume ? (
                  <CheckCircle className="w-6 h-6 text-success" />
                ) : (
                  <FileText className="w-6 h-6 text-muted-foreground" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">{resumeFile.name}</p>
                <p className="text-sm text-muted-foreground">
                  {isParsing ? (
                    'Parsing resume...'
                  ) : parsedResume ? (
                    `${parsedResume.skills.length} skills • ${parsedResume.experience.length} experiences`
                  ) : (
                    `${(resumeFile.size / 1024).toFixed(1)} KB`
                  )}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile();
                }}
                disabled={isDisabled}
                className="text-muted-foreground hover:text-destructive"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
