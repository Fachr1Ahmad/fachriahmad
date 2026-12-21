import type { Project } from '../../data/content'

type Props = {
  project: Project
  sizes: string
  priority?: boolean
}

export function ProjectCover({ project, sizes, priority = false }: Props) {
  if (project.image) {
    const base = `/images/projects/${project.image.name}`
    return (
      <img
        src={`${base}-640.webp`}
        srcSet={`${base}-640.webp 640w, ${base}-1200.webp 1200w`}
        sizes={sizes}
        width={1200}
        height={750}
        alt={project.image.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className="aspect-card w-full bg-surface object-cover object-top"
      />
    )
  }

  return (
    <div aria-hidden className="cover-grid flex aspect-card w-full items-end bg-surface p-6">
      <span className="font-mono text-h2 font-medium text-muted">{project.cover}</span>
    </div>
  )
}
