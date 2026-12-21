import type { ReactNode } from 'react'
import { m } from 'framer-motion'
import { fadeUp } from '../../lib/motion'

type Props = {
  children: ReactNode
  className?: string
  as?: 'div' | 'li' | 'article'
}

export function Reveal({ children, className, as = 'div' }: Props) {
  const Tag = m[as]
  return (
    <Tag
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
    >
      {children}
    </Tag>
  )
}
