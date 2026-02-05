import * as pdfjsLib from 'pdfjs-dist';
import type { ParsedResume, ExperienceItem, EducationItem, ProjectItem } from '@/types';

pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`;

export async function parseResumeFile(file: File): Promise<ParsedResume> {
  const fileType = file.type;
  const fileName = file.name.toLowerCase();
  let rawText = '';

  if (fileType === 'application/pdf' || fileName.endsWith('.pdf')) {
    rawText = await parsePDF(file);
  } else if (
    fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    fileName.endsWith('.docx')
  ) {
    rawText = await parseDOCX(file);
  } else if (fileType === 'application/msword' || fileName.endsWith('.doc')) {
    rawText = await parseAsText(file);
  } else if (fileType === 'text/plain' || fileName.endsWith('.txt')) {
    rawText = await parseAsText(file);
  } else {
    throw new Error('Unsupported file format. Please upload a PDF, DOCX, or TXT file.');
  }

  if (!rawText || rawText.trim().length < 50) {
    throw new Error('Could not extract text from file. Please ensure the file contains readable text.');
  }

  const skills = extractSkills(rawText);
  const experience = extractExperience(rawText);
  const education = extractEducation(rawText);
  const projects = extractProjects(rawText);
  const summary = extractSummary(rawText);

  return {
    rawText,
    skills,
    experience,
    education,
    projects,
    summary,
  };
}

async function parsePDF(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  let fullText = '';

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    const pageText = textContent.items
      .map((item: any) => item.str)
      .join(' ');
    fullText += pageText + '\n';
  }

  return fullText.trim();
}

async function parseDOCX(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();

  try {
    const { unzipSync, strFromU8 } = await import('fflate');

    const data = new Uint8Array(arrayBuffer);
    const unzipped = unzipSync(data);

    const documentXml = unzipped['word/document.xml'];
    if (!documentXml) {
      throw new Error('Invalid DOCX file structure');
    }

    const xmlString = strFromU8(documentXml);

    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlString, 'text/xml');

    const textNodes = xmlDoc.getElementsByTagName('w:t');
    const texts: string[] = [];

    for (let i = 0; i < textNodes.length; i++) {
      const text = textNodes[i].textContent;
      if (text) texts.push(text);
    }

    return texts.join(' ').replace(/\s+/g, ' ').trim();
  } catch (error) {
    console.error('DOCX parsing error:', error);
    return parseAsText(file);
  }
}

async function parseAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const text = reader.result as string;
      resolve(text);
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}

function extractSkills(text: string): string[] {
  const skillsSection = text.match(/(?:skills|technologies|technical skills|core competencies)[:\s]*([\s\S]*?)(?=\n\n|\n[A-Z]|experience|education|projects|$)/i);

  if (skillsSection) {
    const skillText = skillsSection[1];
    const skills = skillText
      .split(/[,|•·\n]/)
      .map(s => s.trim())
      .filter(s => s.length > 1 && s.length < 50)
      .slice(0, 30);
    return skills;
  }

  const commonSkills = [
    'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'React', 'Angular', 'Vue',
    'Node.js', 'Express', 'Django', 'Flask', 'Spring', 'AWS', 'Azure', 'GCP',
    'Docker', 'Kubernetes', 'SQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Git',
    'CI/CD', 'Agile', 'Scrum', 'Machine Learning', 'TensorFlow', 'PyTorch',
    'REST', 'GraphQL', 'Microservices', 'Linux', 'HTML', 'CSS', 'Sass'
  ];

  const foundSkills = commonSkills.filter(skill =>
    text.toLowerCase().includes(skill.toLowerCase())
  );

  return foundSkills;
}

function extractExperience(text: string): ExperienceItem[] {
  const experiences: ExperienceItem[] = [];

  const expSection = text.match(/(?:experience|work history|employment)[:\s]*([\s\S]*?)(?=education|skills|projects|certifications|$)/i);

  if (expSection) {
    const expText = expSection[1];
    const entries = expText.split(/\n(?=[A-Z][a-z]+|[0-9]{4})/);

    for (const entry of entries.slice(0, 5)) {
      if (entry.trim().length > 20) {
        const lines = entry.split('\n').filter(l => l.trim());
        if (lines.length > 0) {
          experiences.push({
            title: lines[0]?.trim() || 'Position',
            company: lines[1]?.trim() || '',
            duration: extractDuration(entry) || '',
            description: lines.slice(2).map(l => l.trim()).filter(l => l),
          });
        }
      }
    }
  }

  return experiences.slice(0, 5);
}

function extractDuration(text: string): string {
  const datePattern = /(?:\d{1,2}\/)?(?:19|20)\d{2}\s*[-–]\s*(?:(?:\d{1,2}\/)?(?:19|20)\d{2}|present|current)/i;
  const match = text.match(datePattern);
  return match ? match[0] : '';
}

function extractEducation(text: string): EducationItem[] {
  const education: EducationItem[] = [];

  const eduSection = text.match(/education[:\s]*([\s\S]*?)(?=experience|skills|projects|certifications|$)/i);

  if (eduSection) {
    const eduText = eduSection[1];
    const entries = eduText.split(/\n(?=[A-Z])/);

    for (const entry of entries.slice(0, 3)) {
      if (entry.trim().length > 10) {
        const lines = entry.split('\n').filter(l => l.trim());
        const yearMatch = entry.match(/(?:19|20)\d{2}/);

        education.push({
          degree: lines[0]?.trim() || '',
          institution: lines[1]?.trim() || '',
          year: yearMatch ? yearMatch[0] : '',
        });
      }
    }
  }

  return education;
}

function extractProjects(text: string): ProjectItem[] {
  const projects: ProjectItem[] = [];

  const projSection = text.match(/projects?[:\s]*([\s\S]*?)(?=experience|education|skills|certifications|$)/i);

  if (projSection) {
    const projText = projSection[1];
    const entries = projText.split(/\n(?=[A-Z])/);

    for (const entry of entries.slice(0, 5)) {
      if (entry.trim().length > 20) {
        const lines = entry.split('\n').filter(l => l.trim());

        projects.push({
          name: lines[0]?.trim() || '',
          description: lines.slice(1).join(' ').trim(),
          technologies: extractTechnologies(entry),
        });
      }
    }
  }

  return projects;
}

function extractTechnologies(text: string): string[] {
  const techKeywords = [
    'React', 'Vue', 'Angular', 'Node.js', 'Python', 'Java', 'JavaScript',
    'TypeScript', 'AWS', 'Docker', 'Kubernetes', 'PostgreSQL', 'MongoDB',
    'Redis', 'GraphQL', 'REST', 'Machine Learning', 'TensorFlow'
  ];

  return techKeywords.filter(tech =>
    text.toLowerCase().includes(tech.toLowerCase())
  );
}

function extractSummary(text: string): string | undefined {
  const summarySection = text.match(/(?:summary|objective|profile|about)[:\s]*([\s\S]*?)(?=\n\n|experience|education|skills|$)/i);

  if (summarySection) {
    const summary = summarySection[1].trim();
    if (summary.length > 20 && summary.length < 1000) {
      return summary;
    }
  }

  return undefined;
}
