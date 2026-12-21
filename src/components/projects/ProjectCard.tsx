import type { Project } from '../../data/content'
import { Link } from '../../lib/router'
import { ArrowRightIcon, ExternalIcon, GitHubIcon } from '../ui/icons'
import { ProjectCover } from './ProjectCover'

// The title link is stretched over the whole card; repo/demo links sit above it.
export function ProjectCard({ project }: { project: Project }) {
  const { links } = project
  return (
    <article className="card relative flex h-full flex-col overflow-hidden transition-colors duration-fast hover:border-muted">
      <ProjectCover project={project} sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw" />

      <div className="flex flex-1 flex-col border-t border-line p-6">
        <p className="section-label">
          {project.category} · {project.year}
        </p>
        <h3 className="mt-2 text-lead font-bold">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-small text-muted">{project.summary}</p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
          {project.tags.map((tag, i) => (
            <li key={`${tag}-${i}`} className="tag">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-6 pt-6">
          <span aria-hidden className="inline-flex min-h-touch items-center gap-2 text-small font-bold text-fg">
            Case study <ArrowRightIcon />
          </span>
          {links.repo && (
            <a href={links.repo} target="_blank" rel="noopener noreferrer" className="text-link relative z-10">
              <GitHubIcon /> Repo<span className="sr-only"> for {project.title}</span>
            </a>
          )}
          {links.demo && (
            <a href={links.demo} target="_blank" rel="noopener noreferrer" className="text-link relative z-10">
              <ExternalIcon /> Demo<span className="sr-only"> of {project.title}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
