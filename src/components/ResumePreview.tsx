import { motion } from 'framer-motion';
import { FileText, Briefcase, GraduationCap, Code, User } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';

export function ResumePreview() {
  const { parsedResume } = useAppStore();

  if (!parsedResume) {
    return (
      <div className="h-full flex items-center justify-center text-muted-foreground">
        <div className="text-center">
          <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Upload a resume to see the preview</p>
        </div>
      </div>
    );
  }

  return (
    <ScrollArea className="h-full pr-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-6 pb-6"
      >
        {/* Summary */}
        {parsedResume.summary && (
          <Section icon={User} title="Summary">
            <p className="text-sm text-muted-foreground leading-relaxed">
              {parsedResume.summary}
            </p>
          </Section>
        )}

        {/* Skills */}
        {parsedResume.skills.length > 0 && (
          <Section icon={Code} title="Skills">
            <div className="flex flex-wrap gap-2">
              {parsedResume.skills.map((skill, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {skill}
                </Badge>
              ))}
            </div>
          </Section>
        )}

        {/* Experience */}
        {parsedResume.experience.length > 0 && (
          <Section icon={Briefcase} title="Experience">
            <div className="space-y-4">
              {parsedResume.experience.map((exp, index) => (
                <div key={index} className="border-l-2 border-border pl-4">
                  <p className="font-medium text-sm">{exp.title}</p>
                  {exp.company && (
                    <p className="text-sm text-muted-foreground">{exp.company}</p>
                  )}
                  {exp.duration && (
                    <p className="text-xs text-muted-foreground">{exp.duration}</p>
                  )}
                  {exp.description.length > 0 && (
                    <ul className="mt-2 space-y-1">
                      {exp.description.slice(0, 3).map((desc, i) => (
                        <li key={i} className="text-xs text-muted-foreground">
                          • {desc}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Education */}
        {parsedResume.education.length > 0 && (
          <Section icon={GraduationCap} title="Education">
            <div className="space-y-3">
              {parsedResume.education.map((edu, index) => (
                <div key={index}>
                  <p className="font-medium text-sm">{edu.degree}</p>
                  {edu.institution && (
                    <p className="text-sm text-muted-foreground">{edu.institution}</p>
                  )}
                  {edu.year && (
                    <p className="text-xs text-muted-foreground">{edu.year}</p>
                  )}
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Projects */}
        {parsedResume.projects.length > 0 && (
          <Section icon={Code} title="Projects">
            <div className="space-y-4">
              {parsedResume.projects.map((project, index) => (
                <div key={index}>
                  <p className="font-medium text-sm">{project.name}</p>
                  {project.description && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {project.description.slice(0, 150)}
                      {project.description.length > 150 ? '...' : ''}
                    </p>
                  )}
                  {project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {project.technologies.map((tech, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Raw Text Preview */}
        <Section icon={FileText} title="Raw Text Preview">
          <div className="bg-secondary/50 rounded-lg p-3 max-h-48 overflow-hidden relative">
            <p className="text-xs text-muted-foreground font-mono whitespace-pre-wrap">
              {parsedResume.rawText.slice(0, 800)}
              {parsedResume.rawText.length > 800 ? '...' : ''}
            </p>
            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-secondary/50 to-transparent" />
          </div>
        </Section>
      </motion.div>
    </ScrollArea>
  );
}

function Section({ 
  icon: Icon, 
  title, 
  children 
}: { 
  icon: React.ElementType; 
  title: string; 
  children: React.ReactNode 
}) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Icon className="w-4 h-4 text-accent" />
        <h3 className="font-semibold text-sm">{title}</h3>
      </div>
      {children}
    </div>
  );
}
