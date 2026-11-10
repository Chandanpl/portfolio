import { education } from '../data/portfolio'

export default function Education() {
  return (
    <section className="section section-wrap" id="education" aria-labelledby="education-title">
      <div className="section-heading reveal"><span className="section-index">04 / EDUCATION</span><span className="section-note">The learning so far</span></div>
      <div className="education-layout"><h2 className="section-title reveal" id="education-title">Learning<br /><em>by design.</em></h2>
        <div className="education-timeline">
          {education.map((item, index) => (
            <article className="education-item reveal" key={item.qualification}>
              <div className="education-item__marker"><span>0{index + 1}</span></div>
              <div className="education-item__body"><span className="education-item__period">{item.period}</span><h3>{item.qualification}</h3><p>{item.institution}</p><div className="education-item__meta"><span>{item.board}</span><strong>{item.result}</strong></div></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
