import { motion } from 'framer-motion';
import { Loader2, FileSearch, Brain } from 'lucide-react';

interface AnalysisLoaderProps {
  status: 'parsing' | 'analyzing';
}

export function AnalysisLoader({ status }: AnalysisLoaderProps) {
  const stages = [
    { id: 'parsing', icon: FileSearch, label: 'Parsing resume content' },
    { id: 'analyzing', icon: Brain, label: 'AI analyzing fit & generating insights' },
  ];

  const currentIndex = stages.findIndex(s => s.id === status);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center py-16"
    >
      <div className="relative mb-8">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute inset-0 rounded-full bg-accent/20 blur-xl"
        />
        <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-accent to-accent/60 flex items-center justify-center shadow-glow">
          <img src="/logo.png" alt="Loading" className="w-10 h-10 object-contain" />
        </div>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-accent" />
        </motion.div>
      </div>

      <div className="space-y-4 text-center">
        <h3 className="text-xl font-semibold">Analyzing Your Resume</h3>
        <p className="text-sm text-muted-foreground max-w-md">
          Our AI is carefully reviewing your resume against the job requirements
          and company culture...
        </p>

        <div className="flex flex-col items-center gap-3 mt-8">
          {stages.map((stage, index) => {
            const Icon = stage.icon;
            const isActive = stage.id === status;
            const isComplete = index < currentIndex;

            return (
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                className={`
                  flex items-center gap-3 px-4 py-2 rounded-lg
                  ${isActive ? 'bg-accent/10 text-accent' : isComplete ? 'text-success' : 'text-muted-foreground'}
                `}
              >
                {isActive ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Icon className="w-4 h-4" />
                )}
                <span className="text-sm font-medium">{stage.label}</span>
                {isComplete && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-success"
                  >
                    ✓
                  </motion.span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
