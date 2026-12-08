import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AlertCircle, ArrowRight, Briefcase, CheckCircle2, Globe2, Loader2, Mail, MapPin, Rocket, Send } from 'lucide-react'
import { contact, profile, socials } from '../data/profile'
import { goToContact, mailto } from '../lib/utils'
import { GitHubIcon, LinkedInIcon, XIcon } from './ui/BrandIcons'
import { Reveal, SectionHeader } from './ui/Section'

type Fields = { name: string; email: string; company: string; type: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>
type Status = { state: 'idle' | 'sending' | 'success' | 'error' | 'mailto'; message?: string }

const EMPTY: Fields = { name: '', email: '', company: '', type: contact.opportunityTypes[0], message: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MIN_FILL_MS = 3000 // submissions faster than this are almost certainly bots

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  if (f.name.length > 100) e.name = 'Name is too long.'
  if (!EMAIL_RE.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  if (f.company.length > 120) e.company = 'Company name is too long.'
  if (!contact.opportunityTypes.includes(f.type)) e.type = 'Please choose an option.'
  if (f.message.trim().length < 20) e.message = 'Please write at least 20 characters so I can understand your request.'
  if (f.message.length > 5000) e.message = 'Message is too long (5000 characters max).'
  return e
}

export default function Contact() {
  const [fields, setFields] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>({ state: 'idle' })
  const [honeypot, setHoneypot] = useState('')
  const startedAt = useRef(Date.now())
  const hasProvider = Boolean(contact.formspreeId)

  useEffect(() => {
    const onIntent = (e: Event) => {
      const intent = (e as CustomEvent<string>).detail
      if (contact.opportunityTypes.includes(intent)) setFields((f) => ({ ...f, type: intent }))
    }
    window.addEventListener('contact-intent', onIntent)
    return () => window.removeEventListener('contact-intent', onIntent)
  }, [])

  const set = (key: keyof Fields) => (value: string) => {
    setFields((f) => ({ ...f, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    const errs = validate(fields)
    setErrors(errs)
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0]
      document.getElementById(`cf-${first}`)?.focus()
      return
    }
    // Spam protection: honeypot field + minimum fill time. Silently drop bots.
    if (honeypot || Date.now() - startedAt.current < MIN_FILL_MS) {
      setStatus({ state: 'success', message: 'Thanks — your message has been received.' })
      return
    }

    const subject = `[Portfolio] ${fields.type} — ${fields.name.trim()}`
    const body = `Name: ${fields.name.trim()}\nEmail: ${fields.email.trim()}\nCompany: ${fields.company.trim() || '—'}\nType: ${fields.type}\n\n${fields.message.trim()}`

    if (!hasProvider) {
      // No form backend configured: hand off to the visitor's email client. We never claim it was "sent".
      window.location.href = mailto(profile.email, subject, body)
      setStatus({
        state: 'mailto',
        message: `Your email app should open with the message pre-filled. If it didn't, email me directly at ${profile.email}.`,
      })
      return
    }

    setStatus({ state: 'sending' })
    try {
      const res = await fetch(`https://formspree.io/f/${contact.formspreeId}`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fields.name.trim(),
          email: fields.email.trim(),
          company: fields.company.trim(),
          type: fields.type,
          message: fields.message.trim(),
          _subject: subject,
          _replyto: fields.email.trim(),
          _gotcha: honeypot,
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus({ state: 'success', message: "Thanks — your message was sent. I'll reply within 1–2 business days." })
      setFields(EMPTY)
      startedAt.current = Date.now()
    } catch {
      setStatus({
        state: 'error',
        message: `Something went wrong sending your message. Please try again or email me directly at ${profile.email}.`,
      })
    }
  }

  const field = (key: keyof Fields) => ({
    id: `cf-${key}`,
    name: key,
    value: fields[key],
    'aria-invalid': Boolean(errors[key]) || undefined,
    'aria-describedby': errors[key] ? `cf-${key}-error` : undefined,
  })

  const ErrorText = ({ k }: { k: keyof Fields }) =>
    errors[k] ? (
      <p id={`cf-${k}-error`} className="mt-1.5 text-xs text-rose-400">
        {errors[k]}
      </p>
    ) : null

  return (
    <section id="contact" aria-labelledby="contact-title" className="section border-t border-line/60">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgb(61_139_255/0.12),transparent)]" aria-hidden />
      <div className="container-page">
        <SectionHeader
          id="contact-title"
          eyebrow="Work with me"
          title="Have a Project or Engineering Opportunity?"
          description="I'm interested in collaborating with teams, startups, and businesses building reliable software and infrastructure."
        />

        {/* Two distinct paths */}
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <Reveal>
            <div className="card flex h-full flex-col p-6">
              <Rocket size={20} className="text-accent-strong" aria-hidden />
              <h3 className="mt-4 text-lg font-semibold text-fg">Hire me for a freelance project</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                Infrastructure setup, CI/CD pipelines, containerization, backend APIs or AI integrations. Tell me what you're building and where you're stuck.
              </p>
              <button type="button" onClick={() => goToContact('Freelance project')} className="btn-primary mt-6 self-start">
                Discuss a Project <ArrowRight size={16} aria-hidden />
              </button>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="card flex h-full flex-col p-6">
              <Briefcase size={20} className="text-accent-strong" aria-hidden />
              <h3 className="mt-4 text-lg font-semibold text-fg">Remote job opportunities</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                Junior DevOps, Cloud, Platform, Backend or MLOps roles — full-time, contract or internship, with international remote teams.
              </p>
              <button type="button" onClick={() => goToContact('Full-time remote role')} className="btn-secondary mt-6 self-start">
                Contact Me About a Role <ArrowRight size={16} aria-hidden />
              </button>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[320px_1fr]">
          {/* Direct details */}
          <Reveal>
            <aside className="card h-full p-6" aria-label="Contact details">
              <ul className="space-y-4 text-sm">
                <li>
                  <a href={`mailto:${profile.email}`} className="group flex items-center gap-3">
                    <Mail size={17} className="text-subtle group-hover:text-accent-strong" aria-hidden />
                    <span className="break-all text-slate-200 group-hover:text-fg">{profile.email}</span>
                  </a>
                </li>
                <li>
                  <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3">
                    <LinkedInIcon size={17} className="text-subtle group-hover:text-accent-strong" />
                    <span className="text-slate-200 group-hover:text-fg">LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a href={socials.github} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3">
                    <GitHubIcon size={17} className="text-subtle group-hover:text-accent-strong" />
                    <span className="text-slate-200 group-hover:text-fg">github.com/{socials.githubUser}</span>
                  </a>
                </li>
                <li>
                  <a href={socials.x} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3">
                    <XIcon size={16} className="text-subtle group-hover:text-accent-strong" />
                    <span className="text-slate-200 group-hover:text-fg">X / Twitter</span>
                  </a>
                </li>
                <li className="flex items-center gap-3 border-t border-line pt-4">
                  <MapPin size={17} className="text-subtle" aria-hidden />
                  <span className="text-slate-300">{profile.location}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Globe2 size={17} className="text-subtle" aria-hidden />
                  <span className="text-slate-300">Remote · {profile.timezone}</span>
                </li>
                {profile.availability.open && (
                  <li className="flex items-center gap-3">
                    <span className="mx-[4.5px] h-2 w-2 rounded-full bg-emerald-400" aria-hidden />
                    <span className="text-emerald-300">{profile.availability.label}</span>
                  </li>
                )}
              </ul>
            </aside>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.05}>
            <form id="contact-form" noValidate onSubmit={onSubmit} className="card scroll-mt-24 p-6 sm:p-8" aria-labelledby="form-title">
              <h3 id="form-title" className="text-lg font-semibold text-fg">
                Send a message
              </h3>
              <p className="mt-1 text-sm text-muted">I usually reply within 1–2 business days.</p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="cf-name" className="mb-1.5 block text-sm text-slate-300">
                    Name <span className="text-rose-400">*</span>
                  </label>
                  <input {...field('name')} onChange={(e) => set('name')(e.target.value)} className="input" autoComplete="name" required maxLength={100} />
                  <ErrorText k="name" />
                </div>
                <div>
                  <label htmlFor="cf-email" className="mb-1.5 block text-sm text-slate-300">
                    Email <span className="text-rose-400">*</span>
                  </label>
                  <input {...field('email')} onChange={(e) => set('email')(e.target.value)} type="email" className="input" autoComplete="email" required />
                  <ErrorText k="email" />
                </div>
                <div>
                  <label htmlFor="cf-company" className="mb-1.5 block text-sm text-slate-300">
                    Company <span className="text-subtle">(optional)</span>
                  </label>
                  <input {...field('company')} onChange={(e) => set('company')(e.target.value)} className="input" autoComplete="organization" maxLength={120} />
                  <ErrorText k="company" />
                </div>
                <div>
                  <label htmlFor="cf-type" className="mb-1.5 block text-sm text-slate-300">
                    Project or opportunity type <span className="text-rose-400">*</span>
                  </label>
                  <select {...field('type')} onChange={(e) => set('type')(e.target.value)} className="input appearance-none bg-[length:16px] bg-[right_12px_center] bg-no-repeat pr-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }}>
                    {contact.opportunityTypes.map((t) => (
                      <option key={t} value={t} className="bg-ink-900">
                        {t}
                      </option>
                    ))}
                  </select>
                  <ErrorText k="type" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="cf-message" className="mb-1.5 block text-sm text-slate-300">
                    Message <span className="text-rose-400">*</span>
                  </label>
                  <textarea
                    {...field('message')}
                    onChange={(e) => set('message')(e.target.value)}
                    rows={6}
                    className="input resize-y"
                    placeholder="What are you building, what do you need, and what's your timeline?"
                    required
                    maxLength={5000}
                  />
                  <ErrorText k="message" />
                </div>

                {/* Honeypot — hidden from humans and assistive tech */}
                <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="cf-website">Website</label>
                  <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button type="submit" className="btn-primary" disabled={status.state === 'sending'}>
                  {status.state === 'sending' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" aria-hidden /> Sending…
                    </>
                  ) : (
                    <>
                      <Send size={16} aria-hidden /> {hasProvider ? 'Send message' : 'Compose email'}
                    </>
                  )}
                </button>
                {!hasProvider && <p className="text-xs text-subtle">Opens your email app with the message pre-filled.</p>}
              </div>

              <div aria-live="polite" className="empty:hidden">
                {status.message && (
                  <p
                    className={`mt-5 flex items-start gap-2.5 rounded-lg border px-4 py-3 text-sm ${
                      status.state === 'error'
                        ? 'border-rose-400/25 bg-rose-400/[0.06] text-rose-300'
                        : 'border-emerald-400/25 bg-emerald-400/[0.06] text-emerald-300'
                    }`}
                  >
                    {status.state === 'error' ? <AlertCircle size={17} className="mt-px shrink-0" aria-hidden /> : <CheckCircle2 size={17} className="mt-px shrink-0" aria-hidden />}
                    {status.message}
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
