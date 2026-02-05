import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface ScoreCardProps {
  title: string;
  score: number;
  subtitle?: string;
  size?: 'sm' | 'md' | 'lg';
  showTrend?: boolean;
}

export function ScoreCard({ title, score, subtitle, size = 'md', showTrend = false }: ScoreCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'score-excellent';
    if (score >= 60) return 'score-good';
    if (score >= 40) return 'score-fair';
    return 'score-poor';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Needs Work';
  };

  const getTrendIcon = (score: number) => {
    if (score >= 70) return <TrendingUp className="w-4 h-4" />;
    if (score >= 40) return <Minus className="w-4 h-4" />;
    return <TrendingDown className="w-4 h-4" />;
  };

  const sizeClasses = {
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
  };

  const scoreSizes = {
    sm: 'text-2xl',
    md: 'text-3xl',
    lg: 'text-5xl',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`
        relative overflow-hidden rounded-xl border border-border bg-card
        ${sizeClasses[size]}
      `}
    >
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          {showTrend && (
            <div className={`
              p-1 rounded-md
              ${score >= 70 ? 'bg-success/10 text-success' : score >= 40 ? 'bg-warning/10 text-warning' : 'bg-danger/10 text-danger'}
            `}>
              {getTrendIcon(score)}
            </div>
          )}
        </div>
        
        <div className="flex items-end gap-2">
          <span className={`font-bold ${scoreSizes[size]}`}>{score}</span>
          <span className="text-muted-foreground text-sm mb-1">/100</span>
        </div>

        {subtitle && (
          <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
        )}

        <div className="mt-3">
          <div className="flex items-center justify-between mb-1">
            <span className={`
              text-xs font-medium px-2 py-0.5 rounded-full
              ${getScoreColor(score)}
            `}>
              {getScoreLabel(score)}
            </span>
          </div>
          <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${score}%` }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
              className={`h-full rounded-full ${getScoreColor(score)}`}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
