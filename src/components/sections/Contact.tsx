import { useState, type FormEvent } from 'react'
import { contact, profile } from '../../data/content'
import { ExternalIcon, GitHubIcon, LinkedInIcon, MailIcon } from '../ui/icons'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

const icons = { github: GitHubIcon, linkedin: LinkedInIcon, mail: MailIcon }

const field =
  'mt-2 w-full rounded-card border border-line bg-bg px-4 py-3 text-body text-fg placeholder:text-muted transition-colors duration-fast hover:border-muted focus:border-accent'

export function Contact() {
  const [sent, setSent] = useState(false)

  // No backend: the form composes an email in the visitor's own mail app.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name')).trim()
    const email = String(data.get('email')).trim()
    const message = String(data.get('message')).trim()
    const subject = `Portfolio message from ${name}`
    const body = `${message}\n\n— ${name} (${email})`
    window.location.href = `mailto:${profile.links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="container-page">
      <SectionHeader id="contact-title" index="06" label="Contact" title="Contact" />
      <Reveal>
        <p className="mt-6 max-w-prose text-lead text-muted">{contact.intro}</p>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 items-start gap-gutter md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <ul className="flex flex-col gap-4">
            {contact.cards.map((card) => {
              const Icon = icons[card.icon]
              const external = card.icon !== 'mail'
              return (
                <li key={card.label}>
                  <a
                    href={card.href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="card flex items-center gap-4 p-6 transition-colors duration-fast hover:border-muted"
                  >
                    <span className="icon-btn shrink-0">
                      <Icon />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="section-label block">{card.label}</span>
                      <span className="mt-1 block truncate text-fg">{card.handle}</span>
                    </span>
                    <ExternalIcon className="shrink-0 text-muted" />
                  </a>
                </li>
              )
            })}
          </ul>
        </Reveal>

        <Reveal className="md:col-span-7">
          <form onSubmit={handleSubmit} className="card flex flex-col gap-6 p-6" aria-describedby="contact-form-note">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <label className="block text-small font-medium">
                Name
                <input name="name" type="text" required autoComplete="name" className={field} />
              </label>
              <label className="block text-small font-medium">
                Email
                <input name="email" type="email" required autoComplete="email" className={field} />
              </label>
            </div>
            <label className="block text-small font-medium">
              Message
              <textarea name="message" required rows={5} className={`${field} resize-y`} />
            </label>
            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" className="btn-primary">
                <MailIcon /> Send message
              </button>
              <p id="contact-form-note" className="text-small text-muted" aria-live="polite">
                {sent
                  ? `Your email app should open now. If it doesn't, write to ${profile.links.email}.`
                  : 'Opens your email app with the message ready to send.'}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
