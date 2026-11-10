import { languages } from '../data/portfolio'

export default function Languages() {
  return (
    <section className="languages section-wrap" aria-labelledby="languages-title">
      <div className="languages__heading reveal"><span className="section-index">07 / LANGUAGES</span><h2 id="languages-title">Beyond code, <em>conversation.</em></h2></div>
      <div className="languages__list">{languages.map(([name, level], index) => <div className="language-item reveal" key={name}><span className="language-item__number">0{index + 1}</span><strong>{name}</strong><span>{level}</span></div>)}</div>
    </section>
  )
}
