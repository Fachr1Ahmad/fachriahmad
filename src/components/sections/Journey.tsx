import { useEffect, useRef, useState } from 'react'
import { useScroll } from 'framer-motion'
import { journey } from '../../data/content'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'
import { JourneyMap } from './JourneyMap'

export function Journey() {
  const timeline = useRef<HTMLOListElement>(null)
  const map = useRef<HTMLDivElement>(null)
  const desktop = useIsDesktop()

  // Desktop: the map is sticky, so the route follows the chapters being read.
  // Mobile: the map sits above the chapters, so the route draws as the map itself scrolls by.
  const byChapters = useScroll({ target: timeline, offset: ['start center', 'end center'] })
  const byMap = useScroll({ target: map, offset: ['start 0.85', 'start 0.15'] })
  const progress = desktop ? byChapters.scrollYProgress : byMap.scrollYProgress

  return (
    <section id="journey" aria-labelledby="journey-title" className="container-page">
      <SectionHeader id="journey-title" index="02" label="Journey" title="Journey" />
      <Reveal>
        <p className="mt-6 max-w-prose text-h3 font-bold">{journey.hook}</p>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 items-start gap-gutter md:grid-cols-12">
        <ol ref={timeline} className="border-l border-line md:col-span-7">
          {journey.chapters.map((chapter, i) => (
            <Reveal as="li" key={chapter.title} className="relative pb-12 pl-8 last:pb-0">
              <span aria-hidden className="absolute -left-1.5 top-1 h-3 w-3 rounded-full border border-muted bg-bg" />
              <p className="section-label">
                {String(i + 1).padStart(2, '0')} · {chapter.years} · {chapter.city}
              </p>
              <h3 className="mt-2 text-h3 font-bold">{chapter.title}</h3>
              <p className="mt-4 max-w-prose text-muted">{chapter.story}</p>
              <div className="card mt-6 max-w-prose p-4">
                <p className="font-mono text-label font-medium uppercase tracking-label text-accent">Lesson</p>
                <p className="mt-1 text-fg">{chapter.lesson}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <div ref={map} className="order-first md:sticky md:top-sticky md:order-none md:col-span-5">
          <JourneyMap progress={progress} />
        </div>
      </div>
    </section>
  )
}

function useIsDesktop() {
  const query = '(min-width: 768px)'
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setMatches(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  return matches
}
