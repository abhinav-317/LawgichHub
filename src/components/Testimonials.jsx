import SectionTitle from './common/SectionTitle'

const testimonials = [
  ['“LawgicHub has transformed how I approach legal research. It is fast, intuitive, and genuinely useful.”', 'Priya Sharma', 'Corporate Lawyer'],
  ['“The document analysis saves our team hours every week. The insights are always easy to review.”', 'Rohan Mehta', 'Partner, Mehta & Co.'],
  ['“A clean, practical platform that lets me focus on strategy instead of searching through files.”', 'Ananya Kapoor', 'Legal Counsel'],
]

export default function Testimonials() {
  return <section className="bg-gray-50 px-6 py-16 md:px-12"><div className="mx-auto max-w-6xl"><SectionTitle title="Testimonials" subtitle="What our users say" /><div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">{testimonials.map(([quote, name, role]) => <figure key={name} className="rounded-2xl bg-white p-7 shadow-sm"><div className="mb-5 text-yellow-400">★★★★★</div><blockquote className="leading-7 text-gray-600">{quote}</blockquote><figcaption className="mt-6 border-t border-gray-100 pt-5"><p className="font-bold text-gray-900">{name}</p><p className="mt-1 text-sm text-gray-500">{role}</p></figcaption></figure>)}</div></div></section>
}
