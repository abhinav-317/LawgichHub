import { useState } from 'react'
import { FiUser } from 'react-icons/fi'
import Button from './common/Button'

const navItems = [['Tools', '#features'], ['Judgments', '#judgments'], ['Pricing', '#pricing'], ['Resources', '#faq']]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  return <header className="site-header">
    <div className="promo-bar"><span>Monsoon Sale is Live — Save up to 60% across all products.</span><a href="#pricing">Get Pro →</a></div>
    <nav className="main-nav">
      <div className="nav-links">{navItems.map(([item, href]) => <a key={item} href={href}>{item}</a>)}</div>
      <a href="#top" className="brand">
        <svg className="lawgic-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <g className="lawgic-mark__orbit">
            <g className="lawgic-mark__loop lawgic-mark__loop--one"><path d="M12 3.45c4.55 0 7.45 2.48 7.45 5.95 0 4.67-4.43 8.35-7.45 11.15C8.98 17.75 4.55 14.07 4.55 9.4c0-3.47 2.9-5.95 7.45-5.95Z" /></g>
            <g className="lawgic-mark__loop lawgic-mark__loop--two"><path d="M12 3.45c4.55 0 7.45 2.48 7.45 5.95 0 4.67-4.43 8.35-7.45 11.15C8.98 17.75 4.55 14.07 4.55 9.4c0-3.47 2.9-5.95 7.45-5.95Z" /></g>
            <g className="lawgic-mark__loop lawgic-mark__loop--three"><path d="M12 3.45c4.55 0 7.45 2.48 7.45 5.95 0 4.67-4.43 8.35-7.45 11.15C8.98 17.75 4.55 14.07 4.55 9.4c0-3.47 2.9-5.95 7.45-5.95Z" /></g>
          </g>
        </svg>
        Lawgic Hub
      </a>
      <a className="login-link" href="#pricing"><FiUser aria-hidden="true" /> Login</a>
      <button type="button" aria-label="Toggle navigation" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)} className="nav-toggle">{isOpen ? '×' : '☰'}</button>
    </nav>
    {isOpen && <div className="mobile-nav">{navItems.map(([item, href]) => <a key={item} onClick={() => setIsOpen(false)} href={href}>{item}</a>)}<Button className="mobile-cta">Get Started</Button></div>}
  </header>
}
