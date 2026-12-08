/**
 * Engineering case studies.
 * Sources: project READMEs on github.com/ghaithsoltani and the CV.
 * Rule: no invented numbers. A metric only renders when `verified: true`
 * (i.e. documented in the repository itself).
 */

export type ProjectKind = 'Internship project' | 'Personal project' | 'Lab' | 'SaaS project'

export type DiagramLayer = { title: string; nodes: string[] }

export type Metric = {
  value: string
  label: string
  /** Only verified metrics are displayed. */
  verified: boolean
  note?: string
}

export type Project = {
  id: string
  name: string
  kind: ProjectKind
  period: string
  headline: string
  problem: string
  architecture: {
    summary: string
    layers: DiagramLayer[]
    pipeline?: string[]
  }
  stack: string[]
  contribution: string[]
  challenges: string[]
  outcomes: string[]
  metrics?: Metric[]
  repos: { label: string; url: string }[]
  demo?: string
}

const gh = (repo: string) => `https://github.com/ghaithsoltani/${repo}`

export const projects: Project[] = [
  {
    id: 'dgi',
    name: 'DGI Immatriculation Platform',
    kind: 'Internship project',
    period: '2025 – 2026 · Arabsoft',
    headline: 'Taxpayer registration & identity verification platform — full-stack application plus its complete DevOps toolchain.',
    problem:
      'Registering as a taxpayer with the Direction Générale des Impôts meant paper dossiers, manual document checks and no visibility on status. The goal was a digital platform where citizens register and upload documents, DGI agents review dossiers, and identity documents are read and verified automatically.',
    architecture: {
      summary:
        'Angular SPA served by Nginx, proxying /api to a Spring Boot 3 backend (JWT, Flyway) that hosts OCR, face verification and an LLM chat service on top of PostgreSQL 16. Everything is containerized, built by Jenkins and deployed to Kubernetes, with Prometheus & Grafana for monitoring.',
      layers: [
        { title: 'Client', nodes: ['Angular 17 SPA', 'Nginx'] },
        { title: 'Backend', nodes: ['Spring Boot 3 / Java 21', 'Spring Security (JWT)', 'Tesseract OCR', 'OpenCV face verify', 'Groq LLaMA 3.1 chat'] },
        { title: 'Data', nodes: ['PostgreSQL 16', 'Flyway migrations'] },
        { title: 'Platform', nodes: ['Kubernetes (Minikube)', 'Prometheus', 'Grafana'] },
      ],
      pipeline: ['git push', 'GitHub webhook', 'Jenkins', 'Build JAR', 'Docker images', 'Docker Hub', 'Deploy'],
    },
    stack: ['Spring Boot 3', 'Java 21', 'Angular 17', 'PostgreSQL 16', 'Tesseract', 'OpenCV', 'LLaMA 3.1 (Groq)', 'Docker', 'Jenkins', 'Kubernetes', 'Prometheus', 'Grafana'],
    contribution: [
      'Developed the registration flow: taxpayer & activity information, document upload (national ID card, passport), status tracking.',
      'Integrated Tesseract OCR (Arabic + French) for automatic document reading and OpenCV-based face verification.',
      'Added an LLM assistant (LLaMA 3.1 70B via Groq) answering user questions.',
      'Built the DevOps side end-to-end: Dockerfiles & Compose, declarative Jenkins pipeline, Kubernetes manifests, Prometheus & Grafana monitoring.',
    ],
    challenges: [
      'OCR on bilingual (Arabic / French) identity documents with varying scan quality.',
      'Role-based access for three audiences — citizens, DGI agents and administrators — on a single API.',
      'Keeping a heavy stack (OCR, CV, LLM, DB) reproducible locally and on Kubernetes.',
    ],
    outcomes: [
      'Three role-based portals (citizen, agent, admin) on one secured API.',
      'Automated build → image → registry → deploy pipeline triggered by GitHub webhooks.',
      'Source code and documentation delivered on GitHub.',
    ],
    repos: [{ label: 'Repository', url: gh('Direction_G-n-rale_des_imp-ts') }],
  },
  {
    id: 'k8s-lab',
    name: 'Kubernetes Infrastructure Lab',
    kind: 'Lab',
    period: '2025 – 2026',
    headline: 'A 2-node K3s cluster on local Multipass VMs, built phase by phase from cluster bootstrap to Helmfile-managed microservices.',
    problem:
      'Managed Kubernetes hides most of what makes a cluster work. This lab builds one from scratch on local Ubuntu VMs — no cloud provider — to practice networking, storage, access control and release management the way they are done in production.',
    architecture: {
      summary:
        'Two Multipass VMs (control plane + worker) running K3s with Traefik ingress and the local-path StorageClass. Workloads are organized by namespace and deployed both as raw YAML and as a Helm chart, with Helmfile orchestrating releases.',
      layers: [
        { title: 'Host', nodes: ['Multipass', 'Ubuntu VMs'] },
        { title: 'Cluster', nodes: ['K3s control plane', 'K3s worker', 'Traefik Ingress'] },
        { title: 'Workloads', nodes: ['Microservices', 'MongoDB StatefulSet', 'Mongo Express'] },
        { title: 'Ops', nodes: ['Helm chart', 'Helmfile', 'RBAC', 'PVC / ConfigMap / Secret'] },
      ],
      pipeline: ['setup-cluster.sh', 'kubeconfig', 'helmfile apply', 'Ingress (frontend.local, api.local)'],
    },
    stack: ['Kubernetes', 'K3s', 'Multipass', 'Helm', 'Helmfile', 'Traefik', 'RBAC', 'StatefulSets', 'MongoDB'],
    contribution: [
      'Scripted cluster creation (control plane + worker) and kubeconfig setup.',
      'Deployed the same microservices app twice: raw manifests, then a Helm chart managed by Helmfile.',
      'Configured hostname-based Ingress routing, Roles/ClusterRoles/ServiceAccounts, and a StatefulSet with per-pod PVCs.',
    ],
    challenges: [
      'Persistent storage on a local cluster (local-path provisioner, ordered StatefulSet startup).',
      'Least-privilege RBAC without breaking workloads.',
      'Managing multiple releases across namespaces reproducibly.',
    ],
    outcomes: [
      'Six documented phases: foundation, core, networking, storage/config, advanced tools, production.',
      'Whole stack reproducible with one script + `helmfile apply`.',
    ],
    repos: [{ label: 'Repository', url: gh('k8s-multipass-lab') }],
  },
  {
    id: 'terraform-aws',
    name: 'AWS Infrastructure with Terraform',
    kind: 'Personal project',
    period: '2025 – 2026',
    headline: 'A custom VPC and three Dockerized Nginx EC2 instances in eu-west-3, provisioned entirely as code.',
    problem:
      'Click-ops in the AWS console is slow, error-prone and impossible to review. The goal: describe network, security and compute in Terraform so the environment can be created, reviewed and destroyed in a repeatable way.',
    architecture: {
      summary:
        'A VPC with a public subnet, Internet Gateway and route table; a security group allowing SSH only from the operator IP and HTTP 8080 publicly; three Amazon Linux 2 EC2 instances bootstrapped by a user-data script that installs Docker and runs Nginx.',
      layers: [
        { title: 'Network', nodes: ['VPC (eu-west-3)', 'Subnet', 'Internet Gateway', 'Route table'] },
        { title: 'Security', nodes: ['Security group', 'SSH 22 ← my IP', 'HTTP 8080 public'] },
        { title: 'Compute', nodes: ['3 × EC2 Amazon Linux 2', 'user-data bootstrap'] },
        { title: 'Runtime', nodes: ['Docker', 'Nginx :8080'] },
      ],
      pipeline: ['terraform init', 'plan', 'apply', 'outputs (AMI, IPs)', 'destroy'],
    },
    stack: ['Terraform', 'AWS', 'EC2', 'VPC', 'Security Groups', 'Docker', 'Nginx', 'Bash'],
    contribution: [
      'Wrote the Terraform configuration (variables, data sources for the latest AMI, outputs).',
      'Designed the network and security group rules with least exposure.',
      'Wrote the EC2 bootstrap script installing Docker and starting Nginx.',
    ],
    challenges: [
      'Restricting SSH to a single source IP while keeping the app public.',
      'Making instances usable at boot with no manual SSH steps.',
    ],
    outcomes: ['Full environment created with no manual console steps.', 'Infrastructure reviewable in Git and destroyable in one command.'],
    repos: [
      { label: 'Repository', url: gh('Terraform-AWS-Nginx-Cluster') },
      { label: 'LocalStack lab', url: gh('terraform-localstack-lab') },
    ],
  },
  {
    id: 'jenkins',
    name: 'Jenkins CI/CD Automation',
    kind: 'Personal project',
    period: '2025 – 2026',
    headline: 'Multi-stage Jenkins pipeline with automatic semantic versioning, a PR gate, and a reusable shared library.',
    problem:
      'Copy-pasted Jenkinsfiles drift between projects, versions get bumped by hand, and unreviewed code can reach production. This project standardizes the pipeline and protects the main branch.',
    architecture: {
      summary:
        'A declarative multi-stage Jenkinsfile triggered from GitHub. Common steps (build, test, version bump, Docker build & push) live in a Jenkins shared library so every project uses the same, versioned logic.',
      layers: [
        { title: 'Source', nodes: ['GitHub repo', 'Pull request gate'] },
        { title: 'CI', nodes: ['Jenkins declarative pipeline', 'Shared library (Groovy)'] },
        { title: 'Artifacts', nodes: ['Semantic version bump', 'Docker image', 'Registry push'] },
        { title: 'Deploy', nodes: ['Deployment stage'] },
      ],
      pipeline: ['load script.groovy', 'increment version', 'build JAR (Maven)', 'build image', 'deploy', 'commit version bump'],
    },
    stack: ['Jenkins', 'Groovy', 'Docker', 'GitHub', 'Maven', 'CI/CD'],
    contribution: [
      'Wrote the multi-stage Jenkinsfile with automatic semantic version bumping.',
      'Built a reusable Jenkins shared library for consistent pipeline steps across projects.',
      'Added a GitHub PR gate so only reviewed changes reach production.',
    ],
    challenges: ['Avoiding CI loops when the pipeline commits the version bump back to Git.', 'Designing library steps generic enough to reuse across projects.'],
    outcomes: ['One pipeline definition shared across projects.', 'Versioning removed from manual release work.'],
    repos: [
      { label: 'Pipeline', url: gh('Manage-Jenkins') },
      { label: 'Shared library', url: gh('jenkins-shared-library') },
    ],
  },
  {
    id: 'linux-hardening',
    name: 'Linux Server Audit & Hardening Tool',
    kind: 'Personal project',
    period: '2025 – 2026',
    headline: 'A zero-dependency Bash tool that audits a server against CIS Benchmark controls, hardens it, and re-audits.',
    problem:
      'Freshly provisioned Linux servers ship with permissive defaults. Commercial scanners are heavy or unavailable on locked-down hosts. The tool needed to run anywhere with only Bash — even without package-manager access.',
    architecture: {
      summary:
        'Two entry points (audit.sh, harden.sh) built on modular libraries for users, network, services, system and security checks, plus backup and logging. Reports are generated as text, JSON and HTML; audits can be scheduled with cron. Shell code is linted with ShellCheck in GitHub Actions.',
      layers: [
        { title: 'Entry points', nodes: ['audit.sh', 'harden.sh (--dry-run)'] },
        { title: 'Check modules', nodes: ['users', 'network', 'services', 'system', 'security'] },
        { title: 'Safety', nodes: ['backup.sh', 'logger.sh'] },
        { title: 'Output', nodes: ['Text / JSON / HTML reports', 'cron scheduling'] },
      ],
      pipeline: ['audit', 'report', 'harden (backup first)', 're-audit'],
    },
    stack: ['Bash', 'Linux', 'CIS Benchmarks', 'ShellCheck', 'GitHub Actions', 'cron'],
    contribution: [
      'Designed the modular Bash architecture and every audit / hardening module.',
      'Implemented a dry-run mode and configuration backups before any change.',
      'Added multi-format reporting and a ShellCheck CI workflow.',
    ],
    challenges: ['Making hardening idempotent and reversible.', 'Zero external dependencies so it runs on minimal servers.'],
    outcomes: ['Audit → harden → re-audit in a single run.', 'Reports in text, JSON and HTML for humans and tooling.'],
    metrics: [
      {
        value: '36 → 84',
        label: 'CIS score /100',
        // Stated in the CV but not yet documented in the repository.
        // Add the before/after reports to the repo, then set verified: true.
        verified: false,
        note: 'Add audit reports to the repository to display this metric.',
      },
    ],
    repos: [{ label: 'Repository', url: gh('Linux-Server-Audit-Hardening-Tool') }],
  },
  {
    id: 'observability',
    name: 'GitOps Pipeline & Observability Stack',
    kind: 'Personal project',
    period: '2025 – 2026',
    headline: 'Infrastructure managed through Git: CI quality gates, automatic deployment, health checks with rollback, and Prometheus / Grafana / Loki monitoring.',
    problem:
      'Manual container deployments are slow and leave no audit trail, and without metrics or logs nobody knows when a service degrades. The goal: every change goes through Git, is verified automatically, and is observable once running.',
    architecture: {
      summary:
        'Local Git hooks catch issues before push; GitHub Actions CI runs ShellCheck, Gitleaks secret scanning and a Docker build on every PR. Merging to main triggers CD to the server, followed by health checks and automatic rollback. Prometheus scrapes metrics, Loki aggregates logs, Grafana visualizes both.',
      layers: [
        { title: 'Quality gates', nodes: ['Git hooks', 'ShellCheck', 'Gitleaks'] },
        { title: 'Delivery', nodes: ['GitHub Actions CI', 'GitHub Actions CD', 'Health check + rollback'] },
        { title: 'Runtime', nodes: ['Docker Compose', 'Nginx'] },
        { title: 'Observability', nodes: ['Prometheus', 'Loki', 'Grafana'] },
      ],
      pipeline: ['feature branch', 'hooks', 'CI', 'pull request', 'merge', 'CD', 'health check', 'auto-rollback'],
    },
    stack: ['GitHub Actions', 'GitOps', 'Docker Compose', 'Prometheus', 'Grafana', 'Loki', 'Gitleaks', 'ShellCheck', 'Nginx'],
    contribution: [
      'Designed the end-to-end flow from local hooks to production deployment.',
      'Wrote CI and CD workflows including secret scanning and post-deploy verification.',
      'Provisioned the metrics and log stack and dashboards.',
    ],
    challenges: ['Safe automatic rollback when a deployment fails its health check.', 'Preventing secrets from ever reaching the repository.'],
    outcomes: ['No manual container deployments — merge to main is the deploy.', 'Metrics and logs for running services in one Grafana.'],
    repos: [
      { label: 'Repository', url: gh('linux-audit-gitops') },
      { label: 'IDP GitOps', url: gh('idp-gitops') },
    ],
  },
]

/** Smaller projects shown as compact cards. */
export const moreProjects = [
  {
    name: 'NEXORA — AI Order Verification SaaS',
    kind: 'SaaS project' as ProjectKind,
    description:
      'Multi-tenant B2B SaaS that verifies cash-on-delivery orders before dispatch (AI voice calls, WhatsApp, SMS fallback). Tenant isolation, 5-role RBAC, HMAC-signed webhooks, order state machine, Docker + GitHub Actions + Vercel.',
    stack: ['Dart', 'Flutter Web', 'Serverpod', 'PostgreSQL', 'Redis', 'Docker', 'GitHub Actions'],
    links: [{ label: 'Live demo', url: 'https://e-commerce-order-eight.vercel.app' }],
    note: 'Private repository',
  },
  {
    name: 'Secure REST API Platform',
    kind: 'Personal project' as ProjectKind,
    description: 'Spring Boot API foundation: JWT RS256 with refresh-token rotation, Google OAuth2, RBAC, BCrypt, Nginx rate limiting, Testcontainers integration tests.',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'JWT', 'OAuth2', 'Nginx', 'Testcontainers'],
    links: [{ label: 'Repository', url: gh('Secure-REST-API-Platform') }],
  },
  {
    name: 'Distributed TinyURL System',
    kind: 'Personal project' as ProjectKind,
    description: 'URL shortener with Base62 encoding, Redis caching, PostgreSQL sharding via a shard router, Micrometer/Prometheus metrics, Docker Compose deployment.',
    stack: ['Java 21', 'Spring Boot', 'Redis', 'PostgreSQL', 'Prometheus', 'Docker'],
    links: [{ label: 'Repository', url: gh('tinyurl-system') }],
  },
  {
    name: 'Resume Screener with LLM',
    kind: 'Personal project' as ProjectKind,
    description: 'Ranks candidate PDFs against a job description using LangChain and the Anthropic SDK, with a Streamlit leaderboard UI.',
    stack: ['Python', 'LangChain', 'Anthropic SDK', 'Streamlit'],
    links: [{ label: 'Repository', url: gh('Resume_Screener_with_LLM') }],
  },
  {
    name: 'Kubernetes Microservices Task App',
    kind: 'Personal project' as ProjectKind,
    description: 'Node.js/Express microservices and a React frontend, containerized with Docker and deployed on Kubernetes.',
    stack: ['Node.js', 'React', 'Docker', 'Kubernetes'],
    links: [{ label: 'Repository', url: gh('k8s-microservices-task-app') }],
  },
]
