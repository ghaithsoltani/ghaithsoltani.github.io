import { ArrowRight } from 'lucide-react'
import { services } from '../data/services'
import { goToContact } from '../lib/utils'
import { Reveal, SectionHeader } from './ui/Section'

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section border-t border-line/60 bg-ink-900/40">
      <div className="container-page">
        <SectionHeader
          id="services-title"
          eyebrow="Freelance services"
          title="Engineering Solutions for Real Business Problems."
          description="Scoped, practical engagements for startups and small teams. I take on work I've already built in my own projects — and I'm upfront about scope before we start."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ id, title, icon: Icon, description, deliverables, tech, value }, i) => (
            <Reveal key={id} delay={i * 0.05}>
              <article className="card card-hover flex h-full flex-col p-6">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent-strong">
                  <Icon size={19} aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-fg">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>

                <ul className="mt-5 space-y-2">
                  {deliverables.map((d) => (
                    <li key={d} className="flex gap-2.5 text-sm text-slate-300">
                      <span className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                      {d}
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${title} technologies`}>
                  {tech.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex-1 rounded-lg border border-line bg-white/[0.02] p-3.5">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-subtle">Business value</p>
                  <p className="mt-1.5 text-sm text-slate-200">{value}</p>
                </div>

                <button
                  type="button"
                  onClick={() => goToContact('Freelance project')}
                  className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-medium text-accent-strong hover:text-sky-300"
                >
                  Discuss this service <ArrowRight size={15} aria-hidden />
                  <span className="sr-only">: {title}</span>
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
