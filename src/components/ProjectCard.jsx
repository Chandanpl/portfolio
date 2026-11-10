import { ArrowUpRight } from 'lucide-react'
import { profile } from '../data/portfolio'

export default function ProjectCard({ project }) {
  const handlePointerMove = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    event.currentTarget.style.setProperty('--tilt-x', `${-y * 3}deg`)
    event.currentTarget.style.setProperty('--tilt-y', `${x * 3}deg`)
  }

  const resetTilt = (event) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg')
    event.currentTarget.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <article className={`project-card project-card--${project.visual} reveal`} onPointerMove={handlePointerMove} onPointerLeave={resetTilt}>
      <div className={`project-visual project-visual--${project.visual}`} aria-hidden="true">
        {project.visual === 'rail' && <RailVisual />}
        {project.visual === 'network' && <NetworkVisual />}
        {project.visual === 'chat' && <ChatVisual />}
        <span className="project-visual__number">{project.number} / 03</span>
        <span className="project-visual__year">{project.year}</span>
      </div>
      <div className="project-card__content">
        <div className="project-card__title-row"><div><p className="eyebrow">{project.subtitle}</p><h3>{project.name}</h3></div><a className="icon-link" href={profile.github} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on Chandan's GitHub profile`}><ArrowUpRight size={19} /></a></div>
        <p className="project-card__description">{project.description}</p>
        <ul className="project-details">{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        <div className="project-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
      </div>
    </article>
  )
}

function RailVisual() {
  return <div className="rail-visual__scene"><div className="rail-scan" /><div className="rail-track rail-track--left" /><div className="rail-track rail-track--right" /><div className="rail-signal"><i /><i /><i /></div><div className="rail-detection"><span>OBJECT DETECTED</span><b>RISK / LOW</b></div><div className="rail-grid" /></div>
}

function NetworkVisual() {
  return <div className="network-visual__scene"><div className="network-lines"><i /><i /><i /><i /><i /><i /></div><div className="network-node network-node--main">repo</div><div className="network-node network-node--a">src</div><div className="network-node network-node--b">api</div><div className="network-node network-node--c">core</div><div className="network-node network-node--d">data</div><div className="network-risk">IMPACT MAP <strong>04 FILES</strong></div></div>
}

function ChatVisual() {
  return <div className="chat-visual__scene"><div className="chat-orbit chat-orbit--one" /><div className="chat-orbit chat-orbit--two" /><div className="chat-node chat-node--center">C<span>.</span></div><div className="chat-bubble chat-bubble--one">I’ve been feeling overwhelmed.</div><div className="chat-bubble chat-bubble--two">That sounds difficult. Want to share more?</div><div className="chat-spark chat-spark--one" /><div className="chat-spark chat-spark--two" /></div>
}
