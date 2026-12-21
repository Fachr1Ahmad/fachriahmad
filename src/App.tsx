import { useEffect, useRef } from 'react'
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { scrollToHash, usePathname } from './lib/router'
import { Home } from './pages/Home'
import CaseStudy from './pages/CaseStudy'
import { NotFound } from './pages/NotFound'


export default function App() {
  const pathname = usePathname()
  const slug = pathname.match(/^\/projects\/([^/]+)\/?$/)?.[1]

  const firstRender = useRef(true)

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    scrollToHash(window.location.hash)
    // Move focus to the new page so screen readers announce it after client-side navigation.
    if (!window.location.hash) document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a
          href="#main"
          className="btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
        >
          Skip to content
        </a>
        <Navbar />
        <main
          id="main"
          tabIndex={-1}
          className="flex flex-col gap-section-sm pb-section-sm outline-none md:gap-section md:pb-section"
        >
          {pathname === '/' ? (
            <Home />
          ) : slug ? (
            <CaseStudy slug={slug} />
          ) : (
            <NotFound />
          )}
        </main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  )
}
