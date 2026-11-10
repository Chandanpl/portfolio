import { ArrowUpRight } from 'lucide-react'
import { certifications } from '../data/portfolio'

export default function Certifications() {
  return (
    <section className="section section-wrap section--certifications" id="certifications" aria-labelledby="certifications-title">
      <div className="section-heading reveal"><span className="section-index">05 / CERTIFICATIONS</span><span className="section-note">Learning beyond the classroom</span></div>
      <div className="certifications-heading"><h2 className="section-title reveal" id="certifications-title">Credentials<br /><em>in progress.</em></h2><span className="certifications-count reveal">0{certifications.length}<br /><small>COURSES</small></span></div>
      <div className="certification-list">
        {certifications.map(([title, issuer], index) => (
          <div className="certification-row reveal" key={title}><span className="certification-row__number">0{index + 1}</span><h3>{title}</h3><span className="certification-row__issuer">{issuer}</span><ArrowUpRight size={17} aria-hidden="true" /></div>
        ))}
      </div>
    </section>
  )
}
