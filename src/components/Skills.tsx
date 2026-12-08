import { skillCategories } from '../data/skills'
import { Reveal, SectionHeader } from './ui/Section'

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section border-t border-line/60 bg-ink-900/40">
      <div className="container-page">
        <SectionHeader
          id="skills-title"
          eyebrow="Technical expertise"
          title="The stack I build and operate with."
          description="Grouped by the layer of the system they belong to. Everything listed here has been used in a project on my GitHub — no proficiency bars, just tools I've actually shipped with."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map(({ id, title, icon: Icon, blurb, skills }, i) => (
            <Reveal key={id} delay={i * 0.05} className={i === 0 ? 'lg:col-span-1' : ''}>
              <article className="card card-hover h-full p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent-strong">
                    <Icon size={19} aria-hidden />
                  </span>
                  <h3 className="text-base font-semibold text-fg">{title}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">{blurb}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${title} technologies`}>
                  {skills.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}

          <Reveal delay={0.25}>
            <article className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-line-strong p-6">
              <div>
                <h3 className="text-base font-semibold text-fg">Also comfortable with</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Angular & TypeScript on the frontend, Node.js, Dart / Flutter, PyTorch & TensorFlow basics, Azure fundamentals.
                </p>
              </div>
              <p className="mt-6 font-mono text-xs text-subtle">Always learning: currently deepening Kubernetes & cloud architecture.</p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
