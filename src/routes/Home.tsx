import { lazy, Suspense } from 'react'
import { Hero } from '@/sections/Hero'
import { About } from '@/sections/About'

const Skills = lazy(() =>
  import('@/sections/Skills').then((m) => ({ default: m.Skills })),
)
const TechStack = lazy(() =>
  import('@/sections/TechStack').then((m) => ({ default: m.TechStack })),
)
const Experience = lazy(() =>
  import('@/sections/Experience').then((m) => ({ default: m.Experience })),
)
const Projects = lazy(() =>
  import('@/sections/Projects').then((m) => ({ default: m.Projects })),
)
const Achievements = lazy(() =>
  import('@/sections/Achievements').then((m) => ({ default: m.Achievements })),
)
const Services = lazy(() =>
  import('@/sections/Services').then((m) => ({ default: m.Services })),
)
const Contact = lazy(() =>
  import('@/sections/Contact').then((m) => ({ default: m.Contact })),
)

function SectionFallback() {
  return <div className="h-40" aria-hidden="true" />
}

export function Home() {
  return (
    <>
      <Hero />
      <About />
      <Suspense fallback={<SectionFallback />}>
        <TechStack />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Skills />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Experience />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Projects />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Achievements />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Services />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Contact />
      </Suspense>
    </>
  )
}
