/**
 * Central personal configuration.
 * Every value here comes from the CV (CV_Ghaith_Soltani_EN.pdf) or the public GitHub profile.
 * Values marked `TODO(verify)` must be confirmed by Ghaith before publishing.
 */

export const site = {
  // Final public URL (used for canonical / Open Graph). Update if you use a custom domain.
  url: 'https://ghaithsoltani.github.io/',
  title: 'Ghaith Soltani — Cloud & AI Infrastructure Engineer',
  description:
    'Ghaith Soltani — Cloud & AI Infrastructure Engineer from Tunisia. DevOps, Kubernetes, Terraform, CI/CD, backend (Java/Spring Boot, Python) and AI integrations. Open to remote roles and freelance projects.',
}

export const profile = {
  name: 'Ghaith Soltani',
  role: 'Cloud & AI Infrastructure Engineer',
  focus: ['DevOps', 'Platform Engineering', 'Backend Development'],
  tagline: 'Building reliable infrastructure, automating systems, and engineering intelligent applications.',
  summary:
    'I work across Cloud Engineering, DevOps, Backend Development, and AI Infrastructure — transforming technical ideas into reliable, deployable solutions.',
  location: 'Tunis, Tunisia',
  timezone: 'CET (UTC+1)',
  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'Professional' },
    { name: 'French', level: 'Professional' },
  ],
  availability: {
    open: true,
    label: 'Available for remote roles & freelance',
  },
  email: 'ghaithsoltani36@gmail.com',
  cvPath: 'cv.pdf', // served from /public (relative to the Vite base path)
  cvFileName: 'Ghaith_Soltani_CV.pdf',
}

export const socials = {
  github: 'https://github.com/ghaithsoltani',
  githubUser: 'ghaithsoltani',
  linkedin: 'https://www.linkedin.com/in/ghaith-soltani-191808344/',
  x: 'https://x.com/ghaith_sol65408',
}

export const contact = {
  /**
   * Formspree form ID (https://formspree.io → New form → copy the ID after /f/).
   * Leave empty and the form falls back to opening the visitor's email client (no fake "sent" state).
   */
  formspreeId: (import.meta.env.VITE_FORMSPREE_ID as string | undefined) ?? '',
  opportunityTypes: [
    'Freelance project',
    'Full-time remote role',
    'Contract / part-time role',
    'Internship',
    'Collaboration / other',
  ],
}

export const about = {
  title: 'Engineering Systems, Not Just Applications.',
  paragraphs: [
    'I am a Software Engineering student focused on Cloud Infrastructure, DevOps, Backend Engineering, and AI Infrastructure. I enjoy building reliable systems, automating infrastructure, developing backend services, and deploying applications using modern cloud-native technologies.',
    'I like understanding how systems work internally — from Linux servers, processes and networking, to container runtimes, Kubernetes scheduling and the cloud resources underneath. That curiosity is why my projects usually go beyond the application code: they ship with a Dockerfile, a pipeline, infrastructure definitions and a way to observe them in production.',
    'My interests include Kubernetes, Infrastructure as Code, CI/CD, Linux, distributed systems, observability, and AI model deployment. I focus on practical engineering, automation, reliability, and scalable architectures.',
  ],
  focusAreas: [
    'Linux & system administration',
    'Cloud infrastructure (AWS)',
    'Containerization & Kubernetes',
    'Infrastructure automation',
    'Backend architecture',
    'Distributed systems',
    'AI / LLM integrations',
    'Monitoring & reliability',
  ],
}

export type TimelineItem = {
  kind: 'education' | 'experience' | 'training'
  title: string
  org: string
  location?: string
  period: string
  points: string[]
  link?: string
}

/** Experience & education — taken verbatim from the CV. */
export const timeline: TimelineItem[] = [
  {
    kind: 'experience',
    title: 'Software Engineering Intern — DGI Immatriculation',
    org: 'Arabsoft',
    location: 'Tunis, Tunisia',
    period: '2025 – 2026',
    points: [
      'Developed the DGI Immatriculation web application: online taxpayer registration and upload of supporting documents (national ID card, passport).',
      'Implemented facial recognition for taxpayer verification, Tesseract OCR for automatic document reading, and a LLaMA 3.1 chatbot answering user questions.',
      'Built the DevOps infrastructure: Docker & Docker Compose, Jenkins CI/CD (build, tests, Docker Hub push), Kubernetes (Minikube), Prometheus & Grafana monitoring.',
    ],
  },
  {
    kind: 'education',
    title: 'Bachelor in Software Engineering for Computer Systems',
    org: "Institut Supérieur d'Informatique du Kef (ISIK)",
    location: 'Tunisia',
    // TODO(verify): confirm current academic status / expected graduation before publishing.
    period: '2025 – 2027 · in progress',
    points: ['Specialization: DevOps, Cloud Infrastructure, Linux Systems Security.'],
  },
]

/** Training & certificates — from the CV. Training badges/learning paths, not professional certifications. */
export const training = [
  { name: 'Introduction to Kubernetes (LFS158)', issuer: 'The Linux Foundation', date: 'Jun 2026' },
  { name: 'Linux Kernel Development (LFD103)', issuer: 'The Linux Foundation', date: 'May 2026' },
  { name: 'AWS Academy Graduate — Machine Learning Foundations', issuer: 'AWS Academy', date: 'Oct 2026' },
  { name: 'AZ-104: Prerequisites for Azure administrators', issuer: 'Microsoft Learn', date: 'Oct 2026' },
  { name: 'Introduction to Cloud Infrastructure: cloud concepts', issuer: 'Microsoft Learn', date: 'Sep 2026' },
]

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
] as const
