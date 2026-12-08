import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

type RevealProps = { children: ReactNode; delay?: number; className?: string; y?: number; as?: 'div' | 'li' }

/** Subtle fade/slide-in on scroll. Disabled for users who prefer reduced motion. */
export function Reveal({ children, delay = 0, className, y = 16, as = 'div' }: RevealProps) {
  const reduce = useReducedMotion()
  if (reduce) return as === 'li' ? <li className={className}>{children}</li> : <div className={className}>{children}</div>
  const M = as === 'li' ? motion.li : motion.div
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </M>
  )
}

type HeaderProps = { eyebrow: string; title: string; description?: string; center?: boolean; id?: string }

export function SectionHeader({ eyebrow, title, description, center, id }: HeaderProps) {
  return (
    <Reveal className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
      <h2 id={id} className="mt-3 text-3xl font-semibold tracking-tight text-fg text-balance sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-base leading-relaxed text-muted text-pretty sm:text-lg">{description}</p>}
    </Reveal>
  )
}
