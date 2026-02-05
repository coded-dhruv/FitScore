import { motion } from 'framer-motion';
import { CheckCircle, XCircle, AlertTriangle, Target, Brain, Building2, FileSearch } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ScoreCard } from './ScoreCard';
import { SuggestionsPanel } from './SuggestionsPanel';
import { useAppStore } from '@/store/useAppStore';

export function AnalysisDashboard() {
  const { analysisResult } = useAppStore();

  if (!analysisResult) {
    return null;
  }

  const {
    overallScore,
    atsPassProbability,
    summary,
    skillMatch,
    experienceRelevance,
    companyFit,
    atsOptimization,
    bulletRewrites,
    topRecommendations,
  } = analysisResult;

  return (
    <ScrollArea className="h-full">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-6 pr-4 pb-8"
      >
        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20"
        >
          <p className="text-sm text-foreground/90 leading-relaxed">{summary}</p>
        </motion.div>

        {/* Main Scores */}
        <div className="grid grid-cols-2 gap-4">
          <ScoreCard
            title="Overall Fit Score"
            score={overallScore}
            size="lg"
            showTrend
          />
          <ScoreCard
            title="ATS Pass Probability"
            score={atsPassProbability}
            subtitle="Likelihood to pass automated screening"
            size="lg"
            showTrend
          />
        </div>

        {/* Detailed Scores */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <ScoreCard title="Skill Match" score={skillMatch.score} size="sm" />
          <ScoreCard title="Experience Relevance" score={experienceRelevance.score} size="sm" />
          <ScoreCard title="Company Fit" score={companyFit.score} size="sm" />
          <ScoreCard title="ATS Optimization" score={atsOptimization.score} size="sm" />
        </div>

        {/* Skill Match Details */}
        <AnalysisSection
          icon={Target}
          title="Skill Match Analysis"
          score={skillMatch.score}
        >
          <div className="space-y-4">
            <BadgeList
              title="Matched Skills"
              items={skillMatch.matchedSkills}
              variant="success"
              icon={CheckCircle}
            />
            <BadgeList
              title="Missing Critical Skills"
              items={skillMatch.missingCriticalSkills}
              variant="danger"
              icon={XCircle}
            />
            {skillMatch.overusedIrrelevantSkills.length > 0 && (
              <BadgeList
                title="Consider Removing"
                items={skillMatch.overusedIrrelevantSkills}
                variant="warning"
                icon={AlertTriangle}
              />
            )}
          </div>
        </AnalysisSection>

        {/* Experience Relevance */}
        <AnalysisSection
          icon={Brain}
          title="Experience Relevance"
          score={experienceRelevance.score}
        >
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="text-center p-3 rounded-lg bg-secondary/50">
              <p className="text-2xl font-bold">{experienceRelevance.quantificationScore}</p>
              <p className="text-xs text-muted-foreground">Quantification</p>
            </div>
            <div className="text-center p-3 rounded-lg bg-secondary/50">
              <p className="text-2xl font-bold">{experienceRelevance.impactClarityScore}</p>
              <p className="text-xs text-muted-foreground">Impact Clarity</p>
            </div>
          </div>
          <div className="space-y-4">
            <DetailList title="Strengths" items={experienceRelevance.strengths} variant="success" />
            <DetailList title="Areas to Improve" items={experienceRelevance.weaknesses} variant="warning" />
          </div>
        </AnalysisSection>

        {/* Company Fit */}
        <AnalysisSection
          icon={Building2}
          title="Company Fit"
          score={companyFit.score}
        >
          <div className="space-y-4">
            <DetailList title="Cultural Alignment" items={companyFit.culturalAlignment} variant="success" />
            <DetailList title="Domain Relevance" items={companyFit.domainRelevance} variant="neutral" />
            {companyFit.concerns.length > 0 && (
              <DetailList title="Concerns" items={companyFit.concerns} variant="warning" />
            )}
          </div>
        </AnalysisSection>

        {/* ATS Optimization */}
        <AnalysisSection
          icon={FileSearch}
          title="ATS Optimization"
          score={atsOptimization.score}
        >
          <div className="space-y-4">
            <BadgeList
              title="Keyword Alignment"
              items={atsOptimization.keywordAlignment}
              variant="success"
              icon={CheckCircle}
            />
            <BadgeList
              title="Missing Keywords"
              items={atsOptimization.missingKeywords}
              variant="danger"
              icon={XCircle}
            />
            {atsOptimization.structureIssues.length > 0 && (
              <DetailList title="Structure Issues" items={atsOptimization.structureIssues} variant="warning" />
            )}
            {atsOptimization.redFlags.length > 0 && (
              <DetailList title="Red Flags" items={atsOptimization.redFlags} variant="danger" />
            )}
          </div>
        </AnalysisSection>

        {/* Suggestions */}
        <SuggestionsPanel
          bulletRewrites={bulletRewrites}
          recommendations={topRecommendations}
        />
      </motion.div>
    </ScrollArea>
  );
}

function AnalysisSection({
  icon: Icon,
  title,
  score,
  children,
}: {
  icon: React.ElementType;
  title: string;
  score: number;
  children: React.ReactNode;
}) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-accent';
    if (score >= 40) return 'text-warning';
    return 'text-danger';
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Icon className="w-5 h-5 text-accent" />
            {title}
          </span>
          <span className={`text-2xl font-bold ${getScoreColor(score)}`}>
            {score}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

function BadgeList({
  title,
  items,
  variant,
  icon: Icon,
}: {
  title: string;
  items: string[];
  variant: 'success' | 'warning' | 'danger';
  icon: React.ElementType;
}) {
  if (items.length === 0) return null;

  const variantClasses = {
    success: 'bg-success/10 text-success border-success/20',
    warning: 'bg-warning/10 text-warning border-warning/20',
    danger: 'bg-danger/10 text-danger border-danger/20',
  };

  return (
    <div>
      <p className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1">
        <Icon className="w-3 h-3" />
        {title}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {items.map((item, index) => (
          <Badge
            key={index}
            variant="outline"
            className={`text-xs ${variantClasses[variant]}`}
          >
            {item}
          </Badge>
        ))}
      </div>
    </div>
  );
}

function DetailList({
  title,
  items,
  variant,
}: {
  title: string;
  items: string[];
  variant: 'success' | 'warning' | 'danger' | 'neutral';
}) {
  if (items.length === 0) return null;

  const iconClasses = {
    success: 'bg-success text-success-foreground',
    warning: 'bg-warning text-warning-foreground',
    danger: 'bg-danger text-danger-foreground',
    neutral: 'bg-muted text-muted-foreground',
  };

  return (
    <div>
      <p className="text-xs font-medium text-muted-foreground mb-2">{title}</p>
      <ul className="space-y-1.5">
        {items.map((item, index) => (
          <li key={index} className="flex gap-2 items-start text-sm">
            <span className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${iconClasses[variant]}`} />
            <span className="text-foreground/90">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
