import Button from './common/Button'

const stats = [['9 Lakh+', 'Free Judgments Available'], ['11', 'Indian Languages'], ['10K+', 'Legal Professionals']]

export default function Hero() {
  return <section id="top" className="hero-section"><div className="hero-content"><p className="hero-eyebrow">THE LEGAL AI WORKSPACE</p><h1>Research. Draft. Review.<br /><span>India&apos;s Trusted Legal AI.</span></h1><p className="hero-copy">Trained on Indian Law. Built for Indian Lawyers.</p><form onSubmit={(event) => event.preventDefault()} className="hero-search"><span>⌕</span><input aria-label="Search legal documents" placeholder="Research Section 138 NI" /><b>EN</b><Button type="submit">Search</Button></form><Button className="hero-cta">Get Started</Button><p className="hero-note">No credit card required · Free for individual lawyers</p></div><div className="hero-stats">{stats.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div></section>
}
