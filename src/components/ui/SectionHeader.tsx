import { Reveal } from './Reveal'

type Props = {
  id: string
  index: string
  label: string
  title: string
}

export function SectionHeader({ id, index, label, title }: Props) {
  return (
    <Reveal>
      <p className="section-label">
        {index} — {label}
      </p>
      <h2 id={id} className="section-title mt-4">
        {title}
        <span className="text-accent">.</span>
      </h2>
    </Reveal>
  )
}
