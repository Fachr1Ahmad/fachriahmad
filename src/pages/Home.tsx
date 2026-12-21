import { About } from '../components/sections/About'
import { Awards } from '../components/sections/Awards'
import { Contact } from '../components/sections/Contact'
import { Hero } from '../components/sections/Hero'
import { Journey } from '../components/sections/Journey'
import { Projects } from '../components/sections/Projects'
import { Skills } from '../components/sections/Skills'
import { Stats } from '../components/sections/Stats'

export function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Journey />
      <Projects />
      <Skills />
      <Awards />
      <Contact />
    </>
  )
}
