import { projects } from '../data/portfolio'
import ProjectCard from './ProjectCard'

export default function Projects() {
  return (
    <section className="section section-wrap" id="projects" aria-labelledby="projects-title">
      <div className="section-heading reveal"><span className="section-index">02 / SELECTED WORK</span><span className="section-note">Academic & personal projects</span></div>
      <div className="projects-intro"><h2 className="section-title reveal" id="projects-title">Ideas in<br /><em>implementation.</em></h2><p className="section-intro reveal">A selection of systems exploring computer vision, repository intelligence, and natural language processing.</p></div>
      <div className="projects-grid">{projects.map((project) => <ProjectCard key={project.number} project={project} />)}</div>
    </section>
  )
}
