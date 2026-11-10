import { profile } from '../data/portfolio'

export default function About() {
  return (
    <section className="section section-wrap" id="about" aria-labelledby="about-title">
      <div className="section-heading reveal"><span className="section-index">01 / ABOUT</span><span className="section-note">A little about my direction</span></div>
      <div className="about-grid">
        <h2 className="section-title reveal" id="about-title">Curiosity, shaped<br />into <em>useful things.</em></h2>
        <div className="about-copy reveal">
          <p>{profile.summary}</p>
          <div className="about-facts">
            <div><span>BASED IN</span><strong>Shivamogga, Karnataka</strong></div>
            <div><span>FOCUS</span><strong>AI/ML · Full-Stack · Software</strong></div>
            <div><span>EDUCATION</span><strong>B.E. Artificial Intelligence & ML</strong></div>
          </div>
          <a className="text-link" href="#education">Explore my background <ArrowSymbol /></a>
        </div>
      </div>
      <div className="about-marquee reveal" aria-hidden="true"><span>LEARN / BUILD / ITERATE / LEARN / BUILD / ITERATE /</span></div>
    </section>
  )
}

function ArrowSymbol() {
  return <span className="arrow-symbol" aria-hidden="true">↗</span>
}
