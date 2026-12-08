import { useEffect, useState } from 'react'
import { ArrowUpRight, Clock, FolderGit2, Star } from 'lucide-react'
import { contributionChartUrl, featuredRepos, githubFallback, githubUser } from '../data/github'
import { socials } from '../data/profile'
import { GitHubIcon } from './ui/BrandIcons'
import { Reveal, SectionHeader } from './ui/Section'

type ApiRepo = {
  name: string
  html_url: string
  description: string | null
  language: string | null
  stargazers_count: number
  pushed_at: string
  fork: boolean
}

type GitHubData = {
  publicRepos: number
  languages: { name: string; count: number }[]
  recent: { name: string; url: string; pushedAt: string; language: string | null }[]
  stars: Record<string, number>
  live: boolean
}

const CACHE_KEY = 'gh-activity-v1'
const CACHE_TTL = 1000 * 60 * 30

const langColor: Record<string, string> = {
  Java: '#b07219',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  HCL: '#844FBA',
  Groovy: '#4298b8',
  Shell: '#89e051',
  HTML: '#e34c26',
  Kubernetes: '#326ce5',
  'Jupyter Notebook': '#DA5B0B',
  Dart: '#00B4AB',
}

const fallback: GitHubData = { ...githubFallback, recent: [], stars: {}, live: false }

function useGitHubData() {
  const [data, setData] = useState<GitHubData>(fallback)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const cached = sessionStorage.getItem(CACHE_KEY)
    if (cached) {
      try {
        const { at, value } = JSON.parse(cached) as { at: number; value: GitHubData }
        if (Date.now() - at < CACHE_TTL) {
          setData(value)
          setLoading(false)
          return
        }
      } catch {
        /* ignore corrupt cache */
      }
    }

    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 8000)
    fetch(`https://api.github.com/users/${githubUser}/repos?per_page=100&sort=pushed`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((r) => (r.ok ? (r.json() as Promise<ApiRepo[]>) : Promise.reject(new Error(String(r.status)))))
      .then((repos) => {
        const own = repos.filter((r) => !r.fork)
        const counts = new Map<string, number>()
        own.forEach((r) => r.language && counts.set(r.language, (counts.get(r.language) ?? 0) + 1))
        const value: GitHubData = {
          publicRepos: repos.length,
          languages: [...counts.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count).slice(0, 7),
          recent: own
            .sort((a, b) => +new Date(b.pushed_at) - +new Date(a.pushed_at))
            .slice(0, 5)
            .map((r) => ({ name: r.name, url: r.html_url, pushedAt: r.pushed_at, language: r.language })),
          stars: Object.fromEntries(repos.map((r) => [r.name, r.stargazers_count])),
          live: true,
        }
        setData(value)
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), value }))
      })
      .catch(() => setData(fallback)) // keep static data — never break the page
      .finally(() => {
        window.clearTimeout(timeout)
        setLoading(false)
      })
    return () => {
      controller.abort()
      window.clearTimeout(timeout)
    }
  }, [])

  return { data, loading }
}

const relative = (iso: string) => {
  const days = Math.max(0, Math.round((Date.now() - +new Date(iso)) / 86_400_000))
  if (days === 0) return 'today'
  if (days === 1) return 'yesterday'
  if (days < 30) return `${days} days ago`
  const months = Math.round(days / 30)
  return months === 1 ? '1 month ago' : `${months} months ago`
}

export default function GitHubActivity() {
  const { data, loading } = useGitHubData()
  const [chartOk, setChartOk] = useState(Boolean(contributionChartUrl))
  const totalLang = data.languages.reduce((s, l) => s + l.count, 0) || 1

  return (
    <section id="github" aria-labelledby="github-title" className="section">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            id="github-title"
            eyebrow="Engineering activity"
            title="Building in public on GitHub."
            description="Most of my learning happens in code. Labs, pipelines and full projects — all public."
          />
          <Reveal>
            <a href={socials.github} target="_blank" rel="noopener noreferrer" className="btn-secondary shrink-0">
              <GitHubIcon size={16} /> @{githubUser}
              <ArrowUpRight size={15} aria-hidden />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {/* Stats + languages */}
          <Reveal className="lg:col-span-1">
            <div className="card h-full p-6">
              <div className="flex items-center gap-3">
                <FolderGit2 size={18} className="text-accent-strong" aria-hidden />
                <p className="text-sm text-muted">
                  <span className="text-2xl font-semibold text-fg">{data.publicRepos}</span> public repositories
                </p>
              </div>
              <h3 className="mt-7 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">Languages (by repository)</h3>
              <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-ink-700" role="img" aria-label="Language distribution bar">
                {data.languages.map((l) => (
                  <span key={l.name} style={{ width: `${(l.count / totalLang) * 100}%`, background: langColor[l.name] ?? '#64748b' }} />
                ))}
              </div>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
                {data.languages.map((l) => (
                  <li key={l.name} className="flex items-center gap-2 text-sm text-slate-300">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: langColor[l.name] ?? '#64748b' }} aria-hidden />
                    {l.name}
                    <span className="ml-auto font-mono text-xs text-subtle">{l.count}</span>
                  </li>
                ))}
              </ul>

              {data.recent.length > 0 && (
                <>
                  <h3 className="mt-7 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">Recently pushed</h3>
                  <ul className="mt-3 space-y-2">
                    {data.recent.map((r) => (
                      <li key={r.name}>
                        <a href={r.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 text-sm">
                          <span className="truncate text-slate-300 group-hover:text-fg">{r.name}</span>
                          <span className="ml-auto inline-flex shrink-0 items-center gap-1 text-xs text-subtle">
                            <Clock size={11} aria-hidden /> {relative(r.pushedAt)}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <p className="mt-6 text-[11px] text-subtle">{loading ? 'Loading live data…' : data.live ? 'Live from the GitHub API' : 'Snapshot (GitHub API unavailable)'}</p>
            </div>
          </Reveal>

          {/* Featured repos */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {featuredRepos.map((r, i) => (
              <Reveal key={r.name} delay={i * 0.04}>
                <a
                  href={`https://github.com/${githubUser}/${r.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card-hover group flex h-full flex-col p-5"
                >
                  <div className="flex items-center gap-2">
                    <FolderGit2 size={15} className="shrink-0 text-subtle" aria-hidden />
                    <span className="truncate font-mono text-[13px] font-medium text-accent-strong group-hover:text-sky-300">{r.name}</span>
                    <ArrowUpRight size={14} className="ml-auto shrink-0 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </div>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">{r.description}</p>
                  <div className="mt-4 flex items-center gap-4 text-xs text-subtle">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: langColor[r.language] ?? '#64748b' }} aria-hidden />
                      {r.language}
                    </span>
                    {data.stars[r.name] > 0 && (
                      <span className="inline-flex items-center gap-1">
                        <Star size={12} aria-hidden /> {data.stars[r.name]}
                      </span>
                    )}
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        {chartOk && (
          <Reveal className="mt-4">
            <figure className="card overflow-x-auto p-5 sm:p-6">
              <figcaption className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">Contribution activity — last 12 months</figcaption>
              <img
                src={contributionChartUrl}
                alt={`GitHub contribution graph for ${githubUser} over the last year`}
                loading="lazy"
                decoding="async"
                width={720}
                height={112}
                className="min-w-[640px] w-full opacity-90 [filter:invert(0.92)_hue-rotate(180deg)_saturate(1.4)]"
                onError={() => setChartOk(false)}
              />
            </figure>
          </Reveal>
        )}
      </div>
    </section>
  )
}
