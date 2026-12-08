import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, ExternalLink, Lock } from 'lucide-react'
import { moreProjects, projects, type Project } from '../data/projects'
import { GitHubIcon } from './ui/BrandIcons'
import ArchitectureDiagram from './ui/ArchitectureDiagram'
import { Reveal, SectionHeader } from './ui/Section'

const kindStyle: Record<string, string> = {
  'Internship project': 'border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-300',
  'SaaS project': 'border-violet-400/25 bg-violet-400/[0.07] text-violet-300',
  'Personal project': 'border-accent/25 bg-accent/[0.07] text-sky-300',
  Lab: 'border-amber-400/25 bg-amber-400/[0.07] text-amber-300',
}

function KindBadge({ kind }: { kind: string }) {
  return <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${kindStyle[kind] ?? ''}`}>{kind}</span>
}

function DetailBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">{title}</h4>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

function CaseStudy({ project, index, defaultOpen }: { project: Project; index: number; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  const panelId = `case-${project.id}`
  const metrics = project.metrics?.filter((m) => m.verified) ?? []

  return (
    <Reveal>
      <article className="card overflow-hidden" aria-labelledby={`${panelId}-title`}>
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-subtle">{String(index + 1).padStart(2, '0')}</span>
            <KindBadge kind={project.kind} />
            <span className="text-xs text-subtle">{project.period}</span>
          </div>

          <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-3xl">
              <h3 id={`${panelId}-title`} className="text-xl font-semibold tracking-tight text-fg sm:text-2xl">
                {project.name}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted text-pretty">{project.headline}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              {project.repos.map((r) => (
                <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" className="btn-secondary !px-3 !py-2 !text-[13px]">
                  <GitHubIcon size={15} /> {r.label}
                  <span className="sr-only"> for {project.name} (opens GitHub)</span>
                </a>
              ))}
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-secondary !px-3 !py-2 !text-[13px]">
                  <ExternalLink size={15} aria-hidden /> Live demo
                </a>
              )}
            </div>
          </div>

          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
            {project.stack.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>

          {metrics.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-3">
              {metrics.map((m) => (
                <div key={m.label} className="rounded-lg border border-emerald-400/20 bg-emerald-400/[0.05] px-3.5 py-2">
                  <p className="font-mono text-lg font-semibold text-emerald-300">{m.value}</p>
                  <p className="text-xs text-muted">{m.label}</p>
                </div>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={panelId}
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent-strong transition-colors hover:text-sky-300"
          >
            {open ? 'Hide case study' : 'Read case study'}
            <ChevronDown size={16} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} aria-hidden />
          </button>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="overflow-hidden"
            >
              <div className="space-y-8 border-t border-line bg-ink-900/50 p-6 sm:p-8">
                <div className="grid gap-8 lg:grid-cols-2">
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">The problem</h4>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.problem}</p>
                  </div>
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">Architecture</h4>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.architecture.summary}</p>
                  </div>
                </div>

                <ArchitectureDiagram architecture={project.architecture} name={project.name} />

                <div className="grid gap-8 md:grid-cols-3">
                  <DetailBlock title="My contribution" items={project.contribution} />
                  <DetailBlock title="Engineering challenges" items={project.challenges} />
                  <DetailBlock title="Results" items={project.outcomes} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </article>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="container-page">
        <SectionHeader
          id="projects-title"
          eyebrow="Featured engineering projects"
          title="Case studies, not screenshots."
          description="Each project lists the problem, the architecture, what I built and what was hard. Labels are honest: internship work, personal projects and learning labs are marked as such."
        />

        <div className="mt-14 space-y-5">
          {projects.map((p, i) => (
            <CaseStudy key={p.id} project={p} index={i} defaultOpen={i === 0} />
          ))}
        </div>

        <Reveal className="mt-20">
          <h3 className="text-lg font-semibold text-fg">More projects</h3>
          <p className="mt-1 text-sm text-muted">Backend, SaaS and AI work beyond infrastructure.</p>
        </Reveal>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {moreProjects.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.04}>
              <article className="card card-hover flex h-full flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <KindBadge kind={p.kind} />
                  {p.note && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-subtle">
                      <Lock size={11} aria-hidden /> {p.note}
                    </span>
                  )}
                </div>
                <h4 className="mt-4 text-[15px] font-semibold text-fg">{p.name}</h4>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
                  {p.stack.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-4 border-t border-line pt-4">
                  {p.links.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-accent-strong hover:text-sky-300"
                    >
                      {l.label} <ArrowUpRight size={14} aria-hidden />
                      <span className="sr-only"> — {p.name}</span>
                    </a>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
