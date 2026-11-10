import { skillGroups } from '../data/portfolio'

export default function Skills() {
  return (
    <section className="section section-wrap section--skills" id="skills" aria-labelledby="skills-title">
      <div className="section-heading reveal"><span className="section-index">03 / TOOLKIT</span><span className="section-note">Tools I use to make things</span></div>
      <div className="skills-intro"><h2 className="section-title reveal" id="skills-title">A growing<br /><em>toolkit.</em></h2><p className="section-intro reveal">A practical foundation across software, data, and intelligent systems. No scores, just tools and concepts I’ve worked with.</p></div>
      <div className="skills-list">
        {skillGroups.map((group, index) => (
          <div className="skill-row reveal" key={group.title}>
            <div className="skill-row__label"><span>0{index + 1}</span><h3>{group.title}</h3></div>
            <div className="skill-row__items">{group.items.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
