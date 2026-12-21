import { about } from '../../data/content'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="container-page">
      <SectionHeader id="about-title" index="01" label="About" title="About" />

      <div className="mt-12 grid grid-cols-1 items-start gap-gutter md:grid-cols-12">
        <Reveal className="max-w-xs md:col-span-5 md:max-w-none lg:col-span-4">
          <img
            src={about.photo.src}
            width={about.photo.width}
            height={about.photo.height}
            alt={about.photo.alt}
            loading="lazy"
            decoding="async"
            className="card aspect-portrait w-full object-cover"
          />
        </Reveal>

        <Reveal className="md:col-span-7 lg:col-start-6">
          <div className="flex max-w-prose flex-col gap-4">
            {about.bio.map((paragraph) => (
              <p key={paragraph} className="text-muted">
                <Lead text={paragraph} />
              </p>
            ))}
          </div>

          <dl className="mt-8 grid grid-cols-1 gap-x-gutter gap-y-4 border-t border-line pt-8 md:grid-cols-2">
            {about.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="section-label">{fact.label}</dt>
                <dd className="mt-1 text-fg">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

// The opening sentence of each paragraph is the keyword line, so it gets full contrast.
function Lead({ text }: { text: string }) {
  const end = text.indexOf('. ') + 1
  if (end === 0) return <span className="text-fg">{text}</span>
  return (
    <>
      <strong className="font-bold text-fg">{text.slice(0, end)}</strong>
      {text.slice(end)}
    </>
  )
}
