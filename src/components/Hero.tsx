import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Cloud, Download, Mail, MapPin, Server, Workflow } from 'lucide-react'
import { profile, socials } from '../data/profile'
import { asset, goToContact } from '../lib/utils'
import { GitHubIcon, LinkedInIcon, XIcon } from './ui/BrandIcons'
import NetworkBackground from './ui/NetworkBackground'

const indicators = [
  { icon: Cloud, title: 'Cloud & Infrastructure', detail: 'AWS · Terraform · Linux' },
  { icon: Workflow, title: 'DevOps & Automation', detail: 'Docker · Kubernetes · CI/CD' },
  { icon: Server, title: 'Backend & AI Engineering', detail: 'Spring Boot · Python · LLMs' },
]

export default function Hero() {
  const reduce = useReducedMotion()
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] as const },
        }

  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16">
      {/* Background: grid + network + glow, masked so content stays readable */}
      <div className="absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />
        <div className="absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_80%_70%_at_70%_40%,black,transparent)]">
          <NetworkBackground />
        </div>
        <div className="absolute left-1/2 top-[-10%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-950" />
      </div>

      <div className="container-page">
        <div className="max-w-3xl">
          <motion.div {...fade(0)} className="flex flex-wrap items-center gap-3">
            {profile.availability.open && (
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.07] px-3 py-1 text-xs font-medium text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-emerald-400" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {profile.availability.label}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 text-xs text-muted">
              <MapPin size={13} aria-hidden /> {profile.location} · {profile.timezone}
            </span>
          </motion.div>

          <motion.p {...fade(0.05)} className="mt-8 font-mono text-sm tracking-[0.25em] text-muted">
            GHAITH SOLTANI
          </motion.p>

          <motion.h1
            {...fade(0.1)}
            id="hero-title"
            className="mt-3 text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl"
          >
            <span className="bg-gradient-to-b from-white to-slate-300 bg-clip-text text-transparent">Cloud & AI</span>{' '}
            <span className="bg-gradient-to-b from-white to-slate-300 bg-clip-text text-transparent">Infrastructure</span>{' '}
            <span className="bg-gradient-to-r from-accent-strong to-sky-300 bg-clip-text text-transparent">Engineer</span>
          </motion.h1>

          <motion.p {...fade(0.18)} className="mt-6 text-lg font-medium text-slate-200 text-pretty sm:text-xl">
            {profile.tagline}
          </motion.p>
          <motion.p {...fade(0.22)} className="mt-3 max-w-2xl text-base leading-relaxed text-muted text-pretty">
            {profile.summary}
          </motion.p>

          <motion.div {...fade(0.3)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">
              Explore My Projects <ArrowRight size={16} aria-hidden />
            </a>
            <a href={asset(profile.cvPath)} download={profile.cvFileName} className="btn-secondary">
              <Download size={16} aria-hidden /> Download CV
            </a>
            <button type="button" onClick={() => goToContact('Freelance project')} className="btn-ghost">
              Let's Work Together <ArrowRight size={15} aria-hidden />
            </button>
          </motion.div>

          <motion.div {...fade(0.36)} className="mt-8 flex items-center gap-1">
            {[
              { href: socials.github, label: 'GitHub profile', Icon: GitHubIcon },
              { href: socials.linkedin, label: 'LinkedIn profile', Icon: LinkedInIcon },
              { href: socials.x, label: 'X (Twitter) profile', Icon: XIcon },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-lg text-muted transition-colors hover:bg-white/[0.05] hover:text-fg"
              >
                <Icon size={18} />
              </a>
            ))}
            <a
              href={`mailto:${profile.email}`}
              aria-label={`Email ${profile.email}`}
              className="grid h-10 w-10 place-items-center rounded-lg text-muted transition-colors hover:bg-white/[0.05] hover:text-fg"
            >
              <Mail size={18} aria-hidden />
            </a>
          </motion.div>
        </div>

        <motion.ul {...fade(0.44)} className="mt-14 grid gap-3 sm:grid-cols-3" aria-label="Core areas">
          {indicators.map(({ icon: Icon, title, detail }) => (
            <li key={title} className="card flex items-center gap-3.5 px-4 py-3.5 backdrop-blur-sm">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-accent/30 bg-accent/10 text-accent-strong">
                <Icon size={17} aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-fg">{title}</span>
                <span className="block truncate font-mono text-[11.5px] text-subtle">{detail}</span>
              </span>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
