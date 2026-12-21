import { skills } from '../../data/content'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'
import { SkillIcon } from '../ui/SkillIcon'

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="container-page">
      <SectionHeader id="skills-title" index="04" label="Skills" title="Skills" />

      <div className="mt-12 grid grid-cols-1 gap-gutter md:grid-cols-3">
        {skills.map((group) => (
          <Reveal key={group.group} className="card p-6">
            <h3 className="text-lead font-bold">{group.group}</h3>
            <ul className="mt-4 flex flex-col">
              {group.items.map((skill) => (
                <li key={skill.name} className="flex min-h-touch items-center gap-4 border-t border-line">
                  <span className="text-muted">
                    <SkillIcon name={skill.icon} />
                  </span>
                  {skill.name}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
