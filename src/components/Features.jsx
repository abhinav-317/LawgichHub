import Card from './common/Card'
import SectionTitle from './common/SectionTitle'

const features = [
  ['🔎', 'Fast Search', 'Find relevant cases, clauses, and answers in seconds with powerful search.'],
  ['🔒', 'Secure', 'Your work stays protected with enterprise-grade security and privacy.'],
  ['💡', 'AI Insights', 'Turn lengthy legal documents into clear, actionable intelligence.'],
  ['⚡', 'Save Time', 'Automate routine research and focus on the work that needs your expertise.'],
  ['🗂️', 'Organize Better', 'Keep your research and documents neatly organized in one place.'],
  ['🤝', 'Built for Teams', 'Collaborate seamlessly with your firm from any device.'],
]

export default function Features() {
  return <section id="features" className="bg-white px-6 py-16 md:px-12"><div className="mx-auto max-w-6xl"><SectionTitle title="Features" subtitle="Everything you need to streamline legal work" /><div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">{features.map(([icon, title, description]) => <Card key={title} icon={icon} title={title} description={description} />)}</div></div></section>
}
