import { awards } from '../../data/content'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

export function Awards() {
  return (
    <section id="awards" aria-labelledby="awards-title" className="container-page">
      <SectionHeader id="awards-title" index="05" label="Awards" title="Awards" />

      <ul className="mt-12 border-b border-line">
        {awards.map((award) => (
          <Reveal
            as="li"
            key={award.title}
            className="grid grid-cols-1 items-start gap-2 border-t border-line py-6 md:grid-cols-12 md:gap-gutter"
          >
            <p className="font-mono text-small text-muted md:col-span-2">{award.year}</p>
            <div className="md:col-span-7">
              <h3 className="text-lead font-bold">{award.title}</h3>
              <p className="mt-1 text-small text-muted">{award.issuer}</p>
            </div>
            {'value' in award && (
              <p className="font-mono text-small text-fg md:col-span-3 md:text-right">{award.value}</p>
            )}
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
