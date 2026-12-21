import { useState } from 'react'
import { m } from 'framer-motion'
import { projects, type Category } from '../../data/content'
import { duration, ease } from '../../lib/motion'
import { ProjectCard } from '../projects/ProjectCard'
import { SectionHeader } from '../ui/SectionHeader'

const filters: ('All' | Category)[] = ['All', 'Data', 'Web']

export function Projects() {
  const [filter, setFilter] = useState<'All' | Category>('All')
  const shown = filter === 'All' ? projects : projects.filter((p) => p.category === filter)
  const count = (f: 'All' | Category) => (f === 'All' ? projects.length : projects.filter((p) => p.category === f).length)

  return (
    <section id="projects" aria-labelledby="projects-title" className="container-page">
      <SectionHeader id="projects-title" index="03" label="Projects" title="Projects" />

      <div role="group" aria-label="Filter projects by category" className="mt-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={filter === f ? 'btn-primary' : 'btn-ghost'}
          >
            {f}
            <span className="font-mono text-label">{count(f)}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} projects
      </p>

      <ul className="mt-8 grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-3">
        {shown.map((project) => (
          <m.li
            key={`${filter}-${project.slug}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: duration.base, ease }}
          >
            <ProjectCard project={project} />
          </m.li>
        ))}
      </ul>
    </section>
  )
}
