const columns = [
  ['Product', 'Features', 'Pricing'],
  ['Company', 'About', 'Careers'],
  ['Social', 'LinkedIn', 'Twitter'],
]

export default function Footer() {
  return <footer className="bg-gray-900 px-6 pb-8 pt-14 text-gray-300 md:px-12"><div className="mx-auto max-w-6xl"><div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4"><div><a href="#top" className="text-xl font-extrabold text-white">Lawgic<span className="text-blue-400">Hub</span></a><p className="mt-4 max-w-xs text-sm leading-6 text-gray-400">Legal intelligence that helps you work with more clarity and confidence.</p></div>{columns.map(([heading, ...links]) => <div key={heading}><h3 className="font-semibold text-white">{heading}</h3><ul className="mt-4 space-y-3">{links.map((link) => <li key={link}><a href={link === 'Features' || link === 'Pricing' ? `#${link.toLowerCase()}` : '#top'} className="text-sm text-gray-400 transition hover:text-blue-400">{link}</a></li>)}</ul></div>)}</div><div className="mt-12 border-t border-gray-800 pt-7 text-center text-sm text-gray-500">© {new Date().getFullYear()} LawgicHub. All rights reserved.</div></div></footer>
}
