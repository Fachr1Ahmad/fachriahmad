import {
  siGit,
  siGithub,
  siGoogleappsscript,
  siLaravel,
  siMysql,
  siNextdotjs,
  siPython,
  siR,
  siReact,
  siRust,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
} from 'simple-icons'
import type { SkillIcon as SkillIconName } from '../../data/content'

const brands: Partial<Record<SkillIconName, { path: string }>> = {
  r: siR,
  python: siPython,
  react: siReact,
  typescript: siTypescript,
  laravel: siLaravel,
  mysql: siMysql,
  nextjs: siNextdotjs,
  tailwind: siTailwindcss,
  supabase: siSupabase,
  git: siGit,
  github: siGithub,
  appsscript: siGoogleappsscript,
  vercel: siVercel,
  rust: siRust,
}

// Microsoft and IBM marks are not in simple-icons, so these use neutral line icons.
const generic: Partial<Record<SkillIconName, string>> = {
  database: 'M4 6c0-1.66 3.58-3 8-3s8 1.34 8 3-3.58 3-8 3-8-1.34-8-3zM4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3',
  table: 'M3 5h18v14H3zM3 10h18M3 15h18M9 5v14',
  chart: 'M4 20V10M10 20V4M16 20v-8M22 20H2',
}

export function SkillIcon({ name }: { name: SkillIconName }) {
  const brand = brands[name]
  if (brand) {
    return (
      <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d={brand.path} />
      </svg>
    )
  }
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={generic[name]} />
    </svg>
  )
}
