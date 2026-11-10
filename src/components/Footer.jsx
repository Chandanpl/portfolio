import { profile } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="footer section-wrap">
      <a className="footer__mark" href="#top" aria-label="Chandan P L, back to top">C<span>.</span></a>
      <p>Designed and built by <strong>{profile.name}</strong></p>
      <span className="footer__note">AI/ML · SOFTWARE · FULL-STACK</span>
      <span className="footer__year">© 2026</span>
    </footer>
  )
}
