import { activities } from '../data/portfolio'

export default function Achievements() {
  return (
    <section className="section section-wrap" id="achievements" aria-labelledby="achievements-title">
      <div className="section-heading reveal"><span className="section-index">06 / PARTICIPATION</span><span className="section-note">Events, initiative & community</span></div>
      <div className="achievements-layout"><h2 className="section-title reveal" id="achievements-title">Showing up<br /><em>and building.</em></h2>
        <div className="activity-list">
          {activities.map((activity, index) => (
            <article className="activity-row reveal" key={activity.title}><span className="activity-row__number">0{index + 1}</span><div><h3>{activity.title}</h3><p>{activity.type}</p></div>{activity.year && <span className="activity-row__year">{activity.year}</span>}</article>
          ))}
        </div>
      </div>
    </section>
  )
}
