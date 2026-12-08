import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { navLinks, profile } from '../data/profile'
import { asset } from '../lib/utils'

function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string>(ids[0])
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(visible[0].target.id)
      },
      // A horizontal band around the upper-middle of the viewport decides the active section.
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.25, 0.5, 1] },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])
  return active
}

const ids = navLinks.map((l) => l.id)

export default function Navbar() {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'border-b border-line bg-ink-950/80 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between" aria-label="Primary">
        <a href="#home" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-accent/40 bg-accent/10 font-mono text-[13px] font-semibold text-accent-strong transition-colors group-hover:bg-accent/20">
            GS
          </span>
          <span className="text-sm font-semibold tracking-tight text-fg">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? 'location' : undefined}
                className={`relative rounded-md px-3 py-2 text-sm transition-colors ${
                  active === link.id ? 'text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {link.label}
                {active === link.id && <span className="absolute inset-x-3 -bottom-px h-px bg-accent" aria-hidden />}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={asset(profile.cvPath)} download={profile.cvFileName} className="btn-secondary hidden !py-2 sm:inline-flex">
            <Download size={15} aria-hidden /> Download CV
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-lg border border-line text-fg md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-4rem)] border-t border-line bg-ink-950 md:hidden">
          <ul className="container-page flex flex-col gap-1 py-6">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-lg px-3 py-3.5 text-base ${
                    active === link.id ? 'bg-white/[0.04] text-fg' : 'text-muted'
                  }`}
                >
                  {link.label}
                  {active === link.id && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />}
                </a>
              </li>
            ))}
            <li className="mt-4">
              <a href={asset(profile.cvPath)} download={profile.cvFileName} className="btn-primary w-full" onClick={() => setOpen(false)}>
                <Download size={16} aria-hidden /> Download CV
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
