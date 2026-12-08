/** Resolve a /public asset against the Vite base path (works for user, project and custom-domain pages). */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

export const mailto = (email: string, subject?: string, body?: string) => {
  const params = new URLSearchParams()
  if (subject) params.set('subject', subject)
  if (body) params.set('body', body)
  const q = params.toString().replace(/\+/g, '%20')
  return `mailto:${email}${q ? `?${q}` : ''}`
}

/** Smoothly scroll to a section and pre-select the contact form intent (used by service & contact CTAs). */
export const goToContact = (intent?: string) => {
  if (intent) window.dispatchEvent(new CustomEvent('contact-intent', { detail: intent }))
  document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
