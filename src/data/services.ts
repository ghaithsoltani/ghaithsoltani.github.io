import type { LucideIcon } from 'lucide-react'
import { CloudCog, GitBranch, Boxes, Server, Sparkles, Activity } from 'lucide-react'

export type Service = {
  id: string
  title: string
  icon: LucideIcon
  description: string
  deliverables: string[]
  tech: string[]
  value: string
}

export const services: Service[] = [
  {
    id: 'cloud',
    title: 'Cloud Infrastructure',
    icon: CloudCog,
    description: 'Deploy and manage cloud infrastructure on AWS, defined as code so it is reviewable and repeatable.',
    deliverables: ['VPC, EC2 & security groups with Terraform', 'Linux server setup & hardening', 'Reverse proxy (Nginx) configuration'],
    tech: ['AWS', 'Terraform', 'Linux', 'Nginx'],
    value: 'Environments you can recreate in minutes instead of rebuilding by hand.',
  },
  {
    id: 'devops',
    title: 'DevOps Automation',
    icon: GitBranch,
    description: 'Automated CI/CD pipelines that build, test and deploy your application on every change.',
    deliverables: ['GitHub Actions or Jenkins pipelines', 'Automated tests & quality gates', 'Versioning and release automation'],
    tech: ['GitHub Actions', 'Jenkins', 'Docker', 'Git'],
    value: 'Faster, safer releases with fewer manual steps and fewer production surprises.',
  },
  {
    id: 'containers',
    title: 'Docker & Kubernetes',
    icon: Boxes,
    description: 'Containerize applications and run them on Docker Compose or Kubernetes / K3s.',
    deliverables: ['Production Dockerfiles & Compose stacks', 'Kubernetes manifests & Helm charts', 'Ingress, config & secrets setup'],
    tech: ['Docker', 'Kubernetes', 'K3s', 'Helm'],
    value: 'Consistent environments from laptop to server, and a clear path to scale.',
  },
  {
    id: 'backend',
    title: 'Backend Development',
    icon: Server,
    description: 'REST APIs, backend services, authentication and database integrations.',
    deliverables: ['Spring Boot or Python APIs', 'JWT / OAuth2 authentication & RBAC', 'PostgreSQL & Redis data layers'],
    tech: ['Java', 'Spring Boot', 'Python', 'PostgreSQL', 'Redis'],
    value: 'Secure, tested backends that are ready to containerize and deploy.',
  },
  {
    id: 'ai',
    title: 'AI Integration',
    icon: Sparkles,
    description: 'Integrate LLMs, OCR and AI APIs into existing applications and workflows.',
    deliverables: ['LLM chat assistants & RAG', 'Document OCR pipelines (Tesseract)', 'AI-powered workflow automation'],
    tech: ['LangChain', 'LLaMA / Groq', 'Anthropic SDK', 'Tesseract'],
    value: 'Automate repetitive document and support work with AI where it actually helps.',
  },
  {
    id: 'monitoring',
    title: 'Monitoring & Security',
    icon: Activity,
    description: 'Monitoring, observability and infrastructure security practices for running systems.',
    deliverables: ['Prometheus & Grafana dashboards', 'Log aggregation with Loki', 'CIS-based Linux audit & hardening'],
    tech: ['Prometheus', 'Grafana', 'Loki', 'Linux'],
    value: 'Know when something breaks before your users do, and reduce your attack surface.',
  },
]

export const workflow = [
  { step: '01', title: 'Understand', text: 'Analyze the problem, requirements, and technical constraints.' },
  { step: '02', title: 'Architect', text: 'Design an appropriate architecture and select technologies.' },
  { step: '03', title: 'Build', text: 'Develop, automate, and integrate the required components.' },
  { step: '04', title: 'Deploy', text: 'Deploy applications and infrastructure using modern DevOps practices.' },
  { step: '05', title: 'Monitor', text: 'Measure reliability, performance, and system health.' },
  { step: '06', title: 'Improve', text: 'Optimize infrastructure and continuously improve the solution.' },
]
