export default function Card({ icon, title, description }) {
  return (
    <article data-reveal className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">{icon}</div>
      <h3 className="text-lg font-bold text-gray-900">{title}</h3>
      <p className="mt-2 leading-7 text-gray-600">{description}</p>
    </article>
  )
}
