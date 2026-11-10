import { useLayoutEffect, useRef, useState } from 'react'
import About from './components/About'
import Achievements from './components/Achievements'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Education from './components/Education'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Languages from './components/Languages'
import Loader from './components/Loader'
import Marquee from './components/Marquee'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'
import useScrollReveal from './hooks/useScrollReveal'

export default function App() {
  const [loading, setLoading] = useState(true)
  const pageRef = useRef(null)
  useScrollReveal(pageRef)

  useLayoutEffect(() => {
    document.documentElement.classList.add('has-js')
    return () => document.documentElement.classList.remove('has-js')
  }, [])

  return (
    <>
      {loading && <Loader onComplete={() => setLoading(false)} />}
      <div ref={pageRef} className="site-shell">
        <Marquee />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Education />
          <Certifications />
          <Achievements />
          <Languages />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
