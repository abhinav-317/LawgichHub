export default function SectionTitle({ title, subtitle }) {
  return (
    <div data-reveal className="section-title mx-auto mb-12 max-w-2xl text-center">
      <h2 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">{title}</h2>
      <p className="mt-3 text-base text-gray-600 md:text-lg">{subtitle}</p>
    </div>
  )
}
