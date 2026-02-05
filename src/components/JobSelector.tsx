import { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Briefcase, FileText, ChevronDown, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Badge } from '@/components/ui/badge';
import { useAppStore } from '@/store/useAppStore';
import { COMPANIES, SAMPLE_JOB_DESCRIPTIONS } from '@/data/companies';
import type { Company } from '@/types';

export function JobSelector() {
  const { jobTarget, setCompany, setRoleName, setJobDescription } = useAppStore();
  const [showSamples, setShowSamples] = useState(false);

  const handleCompanyChange = (companyId: string) => {
    const company = COMPANIES.find(c => c.id === companyId) || null;
    setCompany(company);
  };

  const applySampleJD = (key: string) => {
    setJobDescription(SAMPLE_JOB_DESCRIPTIONS[key as keyof typeof SAMPLE_JOB_DESCRIPTIONS]);
    setRoleName(key.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '));
    setShowSamples(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Company Selection */}
      <div className="space-y-3">
        <Label className="flex items-center gap-2">
          <Building2 className="w-4 h-4 text-accent" />
          Target Company
        </Label>
        <Select
          value={jobTarget.company?.id || ''}
          onValueChange={handleCompanyChange}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select a company or type" />
          </SelectTrigger>
          <SelectContent>
            <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">
              FAANG
            </div>
            {COMPANIES.filter(c => c.type === 'faang').map(company => (
              <CompanyOption key={company.id} company={company} />
            ))}
            <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground mt-2">
              Startups
            </div>
            {COMPANIES.filter(c => c.type === 'startup').map(company => (
              <CompanyOption key={company.id} company={company} />
            ))}
            <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground mt-2">
              Enterprise & Consulting
            </div>
            {COMPANIES.filter(c => c.type === 'enterprise' || c.type === 'consulting' || c.type === 'product').map(company => (
              <CompanyOption key={company.id} company={company} />
            ))}
          </SelectContent>
        </Select>
        
        {jobTarget.company && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="flex flex-wrap gap-1.5"
          >
            {jobTarget.company.focusAreas.map((area, i) => (
              <Badge key={i} variant="outline" className="text-xs">
                {area}
              </Badge>
            ))}
          </motion.div>
        )}
      </div>

      {/* Role Name */}
      <div className="space-y-3">
        <Label className="flex items-center gap-2">
          <Briefcase className="w-4 h-4 text-accent" />
          Job Role / Title
        </Label>
        <Input
          placeholder="e.g., Senior Software Engineer"
          value={jobTarget.roleName}
          onChange={(e) => setRoleName(e.target.value)}
        />
      </div>

      {/* Job Description */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-accent" />
            Job Description
          </Label>
          <Collapsible open={showSamples} onOpenChange={setShowSamples}>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="sm" className="h-7 text-xs gap-1">
                <Sparkles className="w-3 h-3" />
                Use Sample
                <ChevronDown className={`w-3 h-3 transition-transform ${showSamples ? 'rotate-180' : ''}`} />
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="absolute z-10 mt-2 right-0 w-64 bg-popover border border-border rounded-lg shadow-lg p-2">
              <div className="space-y-1">
                {Object.keys(SAMPLE_JOB_DESCRIPTIONS).map((key) => (
                  <Button
                    key={key}
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-xs"
                    onClick={() => applySampleJD(key)}
                  >
                    {key.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                  </Button>
                ))}
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>
        <Textarea
          placeholder="Paste the full job description here for the most accurate analysis..."
          value={jobTarget.jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          className="min-h-[180px] resize-none"
        />
        <p className="text-xs text-muted-foreground">
          The more detailed the job description, the better the analysis
        </p>
      </div>
    </motion.div>
  );
}

function CompanyOption({ company }: { company: Company }) {
  return (
    <SelectItem value={company.id}>
      <div className="flex items-center gap-2">
        <span>{company.name}</span>
        <span className="text-xs text-muted-foreground">
          — {company.description}
        </span>
      </div>
    </SelectItem>
  );
}
