import { lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'

// Below-the-fold sections are split into a separate chunk.
const Services = lazy(() => import('./components/Services'))
const Workflow = lazy(() => import('./components/Workflow'))
const Education = lazy(() => import('./components/Education'))
const GitHubActivity = lazy(() => import('./components/GitHubActivity'))
const Contact = lazy(() => import('./components/Contact'))
const Footer = lazy(() => import('./components/Footer'))

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Suspense fallback={<div className="min-h-screen" />}>
          <Services />
          <Workflow />
          <Education />
          <GitHubActivity />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  )
}
