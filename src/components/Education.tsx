import { Award, Briefcase, GraduationCap } from 'lucide-react'
import { timeline, training } from '../data/profile'
import { Reveal, SectionHeader } from './ui/Section'

export default function Education() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section border-t border-line/60 bg-ink-900/40">
      <div className="container-page">
        <SectionHeader id="experience-title" eyebrow="Experience & education" title="Where I've been building." />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_380px]">
          <ol className="relative space-y-8 border-l border-line pl-8">
            {timeline.map((item, i) => {
              const Icon = item.kind === 'education' ? GraduationCap : Briefcase
              return (
                <Reveal as="li" key={item.title} delay={i * 0.06} className="relative">
                  <span className="absolute -left-[49px] top-0 grid h-9 w-9 place-items-center rounded-full border border-line-strong bg-ink-850 text-accent-strong">
                    <Icon size={16} aria-hidden />
                  </span>
                  <div className="card p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
                        {item.kind === 'education' ? 'Education' : 'Experience'}
                      </p>
                      <p className="font-mono text-xs text-muted">{item.period}</p>
                    </div>
                    <h3 className="mt-2 text-lg font-semibold text-fg">{item.title}</h3>
                    <p className="text-sm text-muted">
                      {item.org}
                      {item.location ? ` · ${item.location}` : ''}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {item.points.map((p) => (
                        <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
                          <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )
            })}
          </ol>

          <Reveal delay={0.1}>
            <aside className="card p-6" aria-labelledby="training-title">
              <div className="flex items-center gap-2.5">
                <Award size={17} className="text-accent-strong" aria-hidden />
                <h3 id="training-title" className="text-base font-semibold text-fg">
                  Training & courses
                </h3>
              </div>
              <ul className="mt-5 divide-y divide-line">
                {training.map((t) => (
                  <li key={t.name} className="py-3 first:pt-0 last:pb-0">
                    <p className="text-sm text-slate-200">{t.name}</p>
                    <p className="mt-0.5 text-xs text-subtle">
                      {t.issuer} · {t.date}
                    </p>
                  </li>
                ))}
              </ul>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
