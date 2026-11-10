import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { profile } from '../data/portfolio'

const links = [
  ['About', '#about'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Education', '#education'],
  ['Achievements', '#achievements'],
  ['Contact', '#contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-nav">
      <a className="site-nav__brand" href="#top" aria-label="Chandan P L, back to top">C<span>.</span></a>
      <nav className="site-nav__links" aria-label="Main navigation">
        {links.map(([label, href]) => <a href={href} key={label}>{label}</a>)}
      </nav>
      <a className="site-nav__availability" href={`mailto:${profile.email}`}>
        <span className="availability-dot" /> Let’s connect <ArrowUpRight size={14} />
      </a>
      <button className="site-nav__toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            {links.map(([label, href], index) => (
              <a href={href} key={label} onClick={() => setOpen(false)}><span>0{index + 1}</span>{label}<ArrowUpRight size={16} /></a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
