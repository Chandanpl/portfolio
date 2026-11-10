import { lazy, Suspense } from 'react'
import { ArrowDown, ArrowDownRight, Download } from 'lucide-react'

const Scene3D = lazy(() => import('./Scene3D'))

export default function Hero() {
  const scrollToProjects = () => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="hero section-wrap" id="top" aria-labelledby="hero-title">
      <div className="hero__topline"><span>PORTFOLIO / 2026</span><span>SHIVAMOGGA, INDIA <i className="availability-dot" /></span></div>
      <div className="hero__layout">
        <div className="hero__copy">
          <p className="eyebrow reveal"><span className="eyebrow__line" /> AI/ML ENGINEER & DEVELOPER</p>
          <h1 id="hero-title" className="hero__title reveal">Building ideas<br />into <em>intelligent</em><br />experiences<span className="lime-period">.</span></h1>
          <div className="hero__lower reveal">
            <p className="hero__intro">I’m Chandan — an AI/ML undergraduate and developer exploring the space between intelligent systems, thoughtful design and useful software.</p>
            <div className="hero__actions">
              <button className="button button--primary" type="button" onClick={scrollToProjects}>Explore my work <ArrowDownRight size={17} /></button>
              <button className="button button--quiet" type="button" disabled title="Add your actual resume PDF to public/resume.pdf to enable this download"><Download size={16} /> Resume PDF needed</button>
            </div>
          </div>
        </div>
        <div className="hero__art reveal"><Suspense fallback={<div className="scene-fallback" aria-hidden="true" />}><Scene3D /></Suspense></div>
      </div>
      <div className="hero__foot"><span>SCROLL TO EXPLORE <ArrowDown size={14} /></span><span>01 — 11</span></div>
    </section>
  )
}
