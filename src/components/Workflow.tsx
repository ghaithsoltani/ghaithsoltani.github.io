import { workflow } from '../data/services'
import { Reveal, SectionHeader } from './ui/Section'

export default function Workflow() {
  return (
    <section id="workflow" aria-labelledby="workflow-title" className="section">
      <div className="container-page">
        <SectionHeader id="workflow-title" eyebrow="Process" title="How I Approach Engineering Problems." />

        <ol className="relative mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {workflow.map(({ step, title, text }, i) => (
            <Reveal as="li" key={step} delay={i * 0.05} className="group relative bg-ink-950 p-6 transition-colors hover:bg-ink-900 sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm text-accent">{step}</span>
                  <span className="h-px flex-1 bg-gradient-to-r from-accent/40 to-transparent" aria-hidden />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-fg">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
