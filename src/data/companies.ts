import type { Company } from '@/types';

export const COMPANIES: Company[] = [
  {
    id: 'google',
    name: 'Google',
    type: 'faang',
    description: 'Focus on scale, innovation, and technical depth',
    focusAreas: ['Scale', 'Impact metrics', 'System design', 'Innovation', 'Technical leadership'],
  },
  {
    id: 'amazon',
    name: 'Amazon',
    type: 'faang',
    description: 'Leadership principles, customer obsession, bias for action',
    focusAreas: ['Leadership Principles', 'Customer focus', 'Ownership', 'Deliver results', 'Operational excellence'],
  },
  {
    id: 'meta',
    name: 'Meta',
    type: 'faang',
    description: 'Move fast, bold vision, technical excellence',
    focusAreas: ['Move fast', 'Bold thinking', 'Open collaboration', 'Focus on impact', 'Build social value'],
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    type: 'faang',
    description: 'Growth mindset, inclusive culture, enterprise scale',
    focusAreas: ['Growth mindset', 'Enterprise solutions', 'Cloud expertise', 'Inclusive design', 'Security focus'],
  },
  {
    id: 'apple',
    name: 'Apple',
    type: 'faang',
    description: 'Excellence, attention to detail, user experience',
    focusAreas: ['Excellence', 'Attention to detail', 'User experience', 'Privacy', 'Hardware-software integration'],
  },
  {
    id: 'netflix',
    name: 'Netflix',
    type: 'faang',
    description: 'Freedom and responsibility, high performance culture',
    focusAreas: ['High performance', 'Freedom & responsibility', 'Context not control', 'Radical candor', 'Innovation'],
  },
  {
    id: 'startup-early',
    name: 'Early-Stage Startup',
    type: 'startup',
    description: 'Wear multiple hats, move fast, high ownership',
    focusAreas: ['Versatility', 'Speed', 'Ownership', 'Resourcefulness', 'Ambiguity tolerance'],
  },
  {
    id: 'startup-growth',
    name: 'Growth-Stage Startup',
    type: 'startup',
    description: 'Scale systems, build teams, maintain speed',
    focusAreas: ['Scaling systems', 'Team building', 'Process creation', 'Growth metrics', 'Technical debt management'],
  },
  {
    id: 'consulting',
    name: 'Consulting Firm',
    type: 'consulting',
    description: 'Client management, delivery excellence, methodology',
    focusAreas: ['Client relationships', 'Delivery excellence', 'Methodology', 'Communication', 'Problem structuring'],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Company',
    type: 'enterprise',
    description: 'Stability, process adherence, compliance',
    focusAreas: ['Process adherence', 'Compliance', 'Documentation', 'Risk management', 'Cross-team collaboration'],
  },
  {
    id: 'product-company',
    name: 'Product Company',
    type: 'product',
    description: 'User empathy, product thinking, cross-functional work',
    focusAreas: ['User empathy', 'Product thinking', 'UX awareness', 'Data-driven decisions', 'Iteration'],
  },
];

export const SAMPLE_JOB_DESCRIPTIONS = {
  'software-engineer': `Software Engineer - Full Stack

We're looking for a Software Engineer to join our team and help build scalable web applications.

Requirements:
- 3+ years of experience in software development
- Proficiency in JavaScript/TypeScript, React, and Node.js
- Experience with SQL and NoSQL databases
- Strong problem-solving skills
- Excellent communication skills

Nice to have:
- Experience with cloud platforms (AWS, GCP, Azure)
- Knowledge of containerization (Docker, Kubernetes)
- CI/CD pipeline experience`,

  'product-manager': `Product Manager

We're seeking a Product Manager to drive product strategy and execution.

Requirements:
- 3-5 years of product management experience
- Strong analytical and data-driven decision making
- Experience with Agile methodologies
- Excellent stakeholder management
- Technical background preferred

Responsibilities:
- Define product roadmap and priorities
- Work closely with engineering and design teams
- Conduct user research and competitive analysis
- Drive go-to-market strategy`,

  'data-scientist': `Data Scientist

Join our data team to build ML models and derive insights from data.

Requirements:
- MS/PhD in Computer Science, Statistics, or related field
- 2+ years of experience in data science or machine learning
- Proficiency in Python and SQL
- Experience with ML frameworks (TensorFlow, PyTorch, scikit-learn)
- Strong statistical analysis skills

Nice to have:
- Experience with big data technologies (Spark, Hadoop)
- Production ML deployment experience
- A/B testing experience`,
};
