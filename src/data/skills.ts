import type { LucideIcon } from 'lucide-react'
import { Cloud, Workflow, Server, BrainCircuit, ShieldCheck } from 'lucide-react'

export type SkillCategory = {
  id: string
  title: string
  icon: LucideIcon
  blurb: string
  skills: string[]
}

/** No proficiency percentages — just what I have actually used in projects. */
export const skillCategories: SkillCategory[] = [
  {
    id: 'cloud',
    title: 'Cloud & Infrastructure',
    icon: Cloud,
    blurb: 'Provisioning and operating infrastructure as code on AWS and Linux.',
    skills: ['AWS (EC2, VPC)', 'Terraform', 'Linux', 'Infrastructure as Code', 'Cloud Architecture', 'Server Administration', 'Bash', 'Nginx'],
  },
  {
    id: 'devops',
    title: 'DevOps & Platform',
    icon: Workflow,
    blurb: 'Containers, orchestration and pipelines that take code from commit to running service.',
    skills: ['Docker', 'Docker Compose', 'Kubernetes', 'K3s', 'Helm', 'Helmfile', 'Jenkins', 'GitHub Actions', 'GitOps', 'Ansible', 'CI/CD'],
  },
  {
    id: 'backend',
    title: 'Backend Engineering',
    icon: Server,
    blurb: 'APIs, authentication and data layers built to be secure and testable.',
    skills: ['Java', 'Spring Boot', 'Python', 'REST APIs', 'PostgreSQL', 'Redis', 'JWT', 'OAuth2'],
  },
  {
    id: 'ai',
    title: 'AI & Machine Learning',
    icon: BrainCircuit,
    blurb: 'Integrating LLMs, OCR and automation into real applications.',
    skills: ['LLM Integration', 'LangChain', 'LLaMA (Groq)', 'RAG', 'OCR', 'Tesseract', 'AI Automation', 'AI Model Deployment'],
  },
  {
    id: 'observability',
    title: 'Monitoring & Security',
    icon: ShieldCheck,
    blurb: 'Seeing what systems do in production, and reducing their attack surface.',
    skills: ['Prometheus', 'Grafana', 'Loki', 'Linux Hardening', 'CIS Benchmarks', 'Infrastructure Security', 'Observability', 'RBAC'],
  },
]
