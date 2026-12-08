import { Check, Globe2, GraduationCap, Languages, MapPin } from 'lucide-react'
import { about, profile } from '../data/profile'
import portrait from '../assets/images/ghaith-soltani.webp'
import { Reveal, SectionHeader } from './ui/Section'

export default function About() {
  const facts = [
    { icon: MapPin, label: 'Based in', value: profile.location },
    { icon: Globe2, label: 'Works', value: 'Remote · international teams' },
    { icon: GraduationCap, label: 'Studying', value: 'B.Sc. Software Engineering (ISIK)' },
    { icon: Languages, label: 'Languages', value: profile.languages.map((l) => l.name).join(' · ') },
  ]

  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-page">
        <SectionHeader id="about-title" eyebrow="About" title={about.title} />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_340px] lg:gap-16">
          <div className="space-y-5">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className="text-base leading-relaxed text-slate-300 text-pretty sm:text-[17px]">{p}</p>
              </Reveal>
            ))}

            <Reveal delay={0.15}>
              <h3 className="mt-10 font-mono text-xs uppercase tracking-[0.16em] text-subtle">What I focus on</h3>
              <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {about.focusAreas.map((area) => (
                  <li key={area} className="flex items-center gap-2.5 text-sm text-slate-300">
                    <Check size={15} className="shrink-0 text-accent" aria-hidden />
                    {area}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <aside className="card overflow-hidden">
              <div className="flex items-center gap-4 border-b border-line p-5">
                <img
                  src={portrait}
                  alt="Portrait of Ghaith Soltani"
                  width={72}
                  height={72}
                  loading="lazy"
                  decoding="async"
                  className="h-[72px] w-[72px] rounded-xl object-cover ring-1 ring-line-strong"
                />
                <div>
                  <p className="font-semibold text-fg">{profile.name}</p>
                  <p className="text-sm text-muted">{profile.role}</p>
                </div>
              </div>
              <dl className="divide-y divide-line">
                {facts.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3 px-5 py-3.5">
                    <Icon size={16} className="mt-0.5 shrink-0 text-subtle" aria-hidden />
                    <div className="min-w-0">
                      <dt className="text-xs text-subtle">{label}</dt>
                      <dd className="text-sm text-slate-200">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
