import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { BulletRewrite } from '@/types';

interface SuggestionsPanelProps {
  bulletRewrites: BulletRewrite[];
  recommendations: string[];
}

export function SuggestionsPanel({ bulletRewrites, recommendations }: SuggestionsPanelProps) {
  return (
    <div className="space-y-6">
      {/* Bullet Rewrites */}
      {bulletRewrites.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <span className="text-accent">✨</span>
              Suggested Bullet Rewrites
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {bulletRewrites.map((rewrite, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="space-y-2"
              >
                <div className="flex gap-3 items-start">
                  <div className="flex-1 space-y-2">
                    <div className="bg-danger/5 border border-danger/20 rounded-lg p-3">
                      <p className="text-xs font-medium text-danger mb-1">Before</p>
                      <p className="text-sm text-foreground/80">{rewrite.original}</p>
                    </div>
                    <div className="flex justify-center">
                      <ArrowRight className="w-4 h-4 text-muted-foreground rotate-90" />
                    </div>
                    <div className="bg-success/5 border border-success/20 rounded-lg p-3">
                      <p className="text-xs font-medium text-success mb-1">After</p>
                      <p className="text-sm text-foreground">{rewrite.improved}</p>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground italic pl-1">
                  💡 {rewrite.reason}
                </p>
                {index < bulletRewrites.length - 1 && (
                  <div className="border-b border-border pt-2" />
                )}
              </motion.div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Top Recommendations */}
      {recommendations.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <span className="text-accent">🎯</span>
              Top Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {recommendations.map((rec, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex gap-3 items-start"
                >
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/10 text-accent text-xs font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                  <p className="text-sm text-foreground/90">{rec}</p>
                </motion.li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
