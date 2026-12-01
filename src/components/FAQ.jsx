import { useState } from 'react'
import SectionTitle from './common/SectionTitle'

const questions = [
  ['What is LawgicHub?', 'LawgicHub is a legal intelligence workspace designed to make research and document review quicker and easier.'],
  ['Is my data secure?', 'Yes. We prioritize secure handling of your documents and use robust safeguards to protect your work.'],
  ['Can I change my plan later?', 'Absolutely. You can upgrade or change plans as your legal work and team needs evolve.'],
  ['Do I need special training to use it?', 'No. LawgicHub is designed with a simple, approachable interface so you can get started right away.'],
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)
  return <section id="faq" className="bg-gray-50 px-6 py-16 md:px-12"><div className="mx-auto max-w-3xl"><SectionTitle title="Frequently Asked Questions" subtitle="Got questions? We have answers." /><div className="space-y-3">{questions.map(([question, answer], index) => { const open = openIndex === index; return <div key={question} className="rounded-xl border border-gray-200 bg-white"><button type="button" aria-expanded={open} onClick={() => setOpenIndex(open ? -1 : index)} className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left font-semibold text-gray-900"><span>{question}</span><span className="text-xl font-normal text-blue-600">{open ? '−' : '+'}</span></button>{open && <p className="px-6 pb-5 leading-7 text-gray-600">{answer}</p>}</div> })}</div></div></section>
}
