import { ArrowUp, Mail } from 'lucide-react'
import { navLinks, profile, socials } from '../data/profile'
import { GitHubIcon, LinkedInIcon, XIcon } from './ui/BrandIcons'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink-950">
      <div className="container-page flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <p className="font-semibold text-fg">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">{profile.role}</p>
          <p className="mt-1 text-sm text-subtle">{profile.focus.join(' · ')}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-3 gap-x-8 gap-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="text-muted hover:text-fg">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          {[
            { href: socials.github, label: 'GitHub', Icon: GitHubIcon },
            { href: socials.linkedin, label: 'LinkedIn', Icon: LinkedInIcon },
            { href: socials.x, label: 'X (Twitter)', Icon: XIcon },
          ].map(({ href, label, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-10 w-10 place-items-center rounded-lg text-muted hover:bg-white/[0.05] hover:text-fg">
              <Icon size={17} />
            </a>
          ))}
          <a href={`mailto:${profile.email}`} aria-label="Email" className="grid h-10 w-10 place-items-center rounded-lg text-muted hover:bg-white/[0.05] hover:text-fg">
            <Mail size={17} aria-hidden />
          </a>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex items-center justify-between py-5 text-xs text-subtle">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript & Tailwind — deployed on GitHub Pages.
          </p>
          <a href="#home" className="inline-flex shrink-0 items-center gap-1 hover:text-fg" aria-label="Back to top">
            <ArrowUp size={14} aria-hidden /> <span className="hidden sm:inline">Top</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
