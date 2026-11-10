import { ArrowDown, ArrowUpRight, Mail, Phone } from 'lucide-react'
import { profile } from '../data/portfolio'

export default function Contact() {
  return (
    <section className="contact section-wrap" id="contact" aria-labelledby="contact-title">
      <div className="section-heading reveal"><span className="section-index">08 / CONTACT</span><span className="section-note">Open to meaningful opportunities</span></div>
      <div className="contact__main">
        <p className="eyebrow reveal"><span className="eyebrow__line" /> HAVE A GOOD PROBLEM?</p>
        <h2 className="contact__title reveal" id="contact-title">Let’s<br /><em>talk.</em><span className="lime-period">*</span></h2>
        <a className="contact__email reveal" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={20} /></a>
      </div>
      <div className="contact__details reveal">
        <a href={`mailto:${profile.email}`}><Mail size={17} /> Email <span>{profile.email}</span><ArrowUpRight size={15} /></a>
        <a href={`tel:${profile.phone}`}><Phone size={17} /> Phone <span>{profile.phone}</span><ArrowUpRight size={15} /></a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer"><b className="contact-brand" aria-hidden="true">in</b> LinkedIn <span>linkedin.com/in/chandanpl</span><ArrowUpRight size={15} /></a>
        <a href={profile.github} target="_blank" rel="noreferrer"><b className="contact-brand" aria-hidden="true">GH</b> GitHub <span>github.com/Chandanpl</span><ArrowUpRight size={15} /></a>
      </div>
      <a className="back-top" href="#top" aria-label="Back to top"><ArrowDown size={16} /> BACK TO TOP</a>
    </section>
  )
}
