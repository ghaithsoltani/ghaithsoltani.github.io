import { socials } from './profile'

/**
 * Static GitHub snapshot — used as fallback when the GitHub API is unavailable (rate limits, offline).
 * Snapshot taken Dec 2026 from api.github.com/users/ghaithsoltani/repos.
 */
export const githubFallback = {
  publicRepos: 54,
  languages: [
    { name: 'Java', count: 12 },
    { name: 'JavaScript', count: 10 },
    { name: 'Python', count: 4 },
    { name: 'HCL', count: 3 },
    { name: 'TypeScript', count: 2 },
    { name: 'Groovy', count: 2 },
    { name: 'Shell', count: 2 },
  ],
}

/** Repositories pinned in the GitHub section (order preserved). */
export const featuredRepos: { name: string; description: string; language: string }[] = [
  { name: 'Direction_G-n-rale_des_imp-ts', description: 'DGI Immatriculation — full-stack tax registration platform with a complete DevOps pipeline.', language: 'Java' },
  { name: 'k8s-multipass-lab', description: '2-node K3s cluster on Multipass VMs — Ingress, RBAC, StatefulSets, Helm & Helmfile.', language: 'Kubernetes' },
  { name: 'Terraform-AWS-Nginx-Cluster', description: 'VPC + 3 EC2 instances running Dockerized Nginx in eu-west-3, all in Terraform.', language: 'HCL' },
  { name: 'linux-audit-gitops', description: 'GitOps pipeline with CI gates, automatic CD, rollback, Prometheus, Grafana and Loki.', language: 'Shell' },
  { name: 'Linux-Server-Audit-Hardening-Tool', description: 'Zero-dependency Bash CIS audit & hardening tool with text / JSON / HTML reports.', language: 'Shell' },
  { name: 'Secure-REST-API-Platform', description: 'Spring Boot API with JWT RS256, refresh rotation, OAuth2, RBAC and rate limiting.', language: 'Java' },
]

export const githubUser = socials.githubUser

/** Contribution chart image (third-party renderer of the public contribution graph). Set to '' to hide. */
export const contributionChartUrl = `https://ghchart.rshah.org/3d8bff/${socials.githubUser}`
