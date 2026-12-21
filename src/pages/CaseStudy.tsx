import { useEffect } from 'react'
import { ProjectCover } from '../components/projects/ProjectCover'
import { ArrowLeftIcon, ArrowRightIcon, ExternalIcon, GitHubIcon } from '../components/ui/icons'
import { Reveal } from '../components/ui/Reveal'
import { projects, type Project } from '../data/content'
import { Link } from '../lib/router'
import { NotFound } from './NotFound'

const steps: { key: keyof Project['caseStudy']; label: string }[] = [
  { key: 'problem', label: 'Problem' },
  { key: 'data', label: 'Data' },
  { key: 'process', label: 'Process' },
  { key: 'insight', label: 'Insight' },
  { key: 'impact', label: 'Impact' },
]

export default function CaseStudy({ slug }: { slug: string }) {
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]

  useEffect(() => {
    if (!project) return
    const previous = document.title
    document.title = `${project.title} — Fachri Ahmad`
    return () => {
      document.title = previous
    }
  }, [project])

  if (!project) return <NotFound />
  const next = projects[(index + 1) % projects.length]

  return (
    <article aria-labelledby="case-title" className="container-page pt-section-sm">
      <Link href="/#projects" className="text-link text-muted">
        <ArrowLeftIcon /> All projects
      </Link>

      <header className="mt-8 grid grid-cols-1 items-start gap-gutter md:grid-cols-12">
        <div className="md:col-span-8">
          <p className="section-label">Case study · {project.category}</p>
          <h1 id="case-title" className="section-title mt-4">
            {project.title}
            <span className="text-accent">.</span>
          </h1>
          <p className="mt-6 max-w-prose text-lead text-muted">{project.summary}</p>
        </div>

        <div className="card flex flex-col gap-4 p-6 md:col-span-4">
          <dl className="grid grid-cols-1 gap-4">
            <div>
              <dt className="section-label">Role</dt>
              <dd className="mt-1">{project.role}</dd>
            </div>
            <div>
              <dt className="section-label">Year</dt>
              <dd className="mt-1">{project.year}</dd>
            </div>
            <div>
              <dt className="section-label">Stack</dt>
              <dd className="mt-2">
                <ul className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <li key={`${tag}-${i}`} className="tag">
                      {tag}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
          {(project.links.repo || project.links.demo) && (
            <div className="flex flex-wrap gap-x-6">
              {project.links.repo && (
                <a href={project.links.repo} target="_blank" rel="noopener noreferrer" className="text-link">
                  <GitHubIcon /> Repository
                </a>
              )}
              {project.links.demo && (
                <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="text-link">
                  <ExternalIcon /> Live demo
                </a>
              )}
            </div>
          )}
        </div>
      </header>

      <figure className="card mt-12 overflow-hidden">
        <ProjectCover project={project} sizes="(min-width: 1200px) 1072px, 100vw" priority />
        {project.note && <figcaption className="border-t border-line p-4 text-small text-muted">{project.note}</figcaption>}
      </figure>

      <ol className="mt-section-sm md:mt-section">
        {steps.map((step, i) => (
          <Reveal
            as="li"
            key={step.key}
            className="grid grid-cols-1 items-start gap-4 border-t border-line py-8 md:grid-cols-12 md:gap-gutter"
          >
            <h2 className="section-label md:col-span-3">
              {String(i + 1).padStart(2, '0')} — {step.label}
            </h2>
            <p className="max-w-prose text-lead md:col-span-9">{project.caseStudy[step.key]}</p>
          </Reveal>
        ))}
      </ol>

      <nav aria-label="Next project" className="mt-section-sm border-t border-line pt-8 md:mt-section">
        <p className="section-label">Next project</p>
        <Link
          href={`/projects/${next.slug}`}
          className="mt-2 inline-flex min-h-touch items-center gap-4 text-h3 font-bold transition-colors duration-fast hover:text-accent"
        >
          {next.title} <ArrowRightIcon />
        </Link>
      </nav>
    </article>
  )
}
