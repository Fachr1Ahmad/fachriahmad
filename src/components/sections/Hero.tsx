import { m } from 'framer-motion'
import { profile } from '../../data/content'
import { fadeUp, stagger } from '../../lib/motion'
import { ArrowRightIcon, FileIcon, GitHubIcon, LinkedInIcon } from '../ui/icons'

const socials = [
  { label: 'GitHub profile', href: profile.links.github, Icon: GitHubIcon, external: true },
  { label: 'LinkedIn profile', href: profile.links.linkedin, Icon: LinkedInIcon, external: true },
  { label: 'Download CV (PDF)', href: profile.links.cv, Icon: FileIcon, external: false },
]

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="container-page pt-section-sm">
      <div className="grid grid-cols-1 items-start gap-gutter md:grid-cols-12">
        <m.div
          className="md:col-span-7 lg:col-span-8"
          variants={stagger}
          initial="hidden"
          animate="show"
        >
          <m.div variants={fadeUp}>
            <h1 id="hero-title" className="section-title">
              {profile.name}
              <span className="text-accent">.</span>
            </h1>
            <p className="mt-6 max-w-prose text-lead text-muted">{profile.headline}</p>
          </m.div>

          <m.ul variants={fadeUp} className="mt-8 flex flex-wrap gap-2" aria-label="Highlights">
            {profile.badges.map((badge, i) => (
              <li key={badge} className="badge">
                {i === 0 && <span aria-hidden className="h-2 w-2 rounded-full bg-accent" />}
                {badge}
              </li>
            ))}
          </m.ul>

          <m.div variants={fadeUp} className="mt-12 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn-primary">
              See Projects
              <ArrowRightIcon />
            </a>
            <ul className="flex items-center gap-2" aria-label="Links">
              {socials.map(({ label, href, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    className="icon-btn"
                    {...(external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : { download: true })}
                  >
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </m.div>
        </m.div>

        {/* Not animated: the photo is the LCP element and must paint immediately. */}
        <figure className="max-w-xs md:col-span-5 md:max-w-none lg:col-span-4">
          <img
            src={profile.photo.src}
            srcSet={profile.photo.srcSet}
            sizes="(min-width: 1024px) 360px, (min-width: 768px) 40vw, 320px"
            width={profile.photo.width}
            height={profile.photo.height}
            alt={profile.photo.alt}
            fetchPriority="high"
            decoding="async"
            className="card aspect-portrait w-full object-cover"
          />
        </figure>
      </div>
    </section>
  )
}
