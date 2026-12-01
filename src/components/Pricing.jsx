import Button from './common/Button'
import SectionTitle from './common/SectionTitle'

const plans = [
  { name: 'Basic', price: '$29', intro: 'For individuals getting started', features: ['Document analysis', 'Basic legal search', '5 projects'], variant: 'outline' },
  { name: 'Pro', price: '$79', intro: 'For growing legal professionals', features: ['Everything in Basic', 'Advanced AI insights', 'Unlimited projects', 'Priority support'], popular: true },
  { name: 'Enterprise', price: 'Custom', intro: 'For firms and larger teams', features: ['Everything in Pro', 'Team collaboration', 'Custom integrations', 'Dedicated support'], variant: 'outline' },
]

export default function Pricing() {
  return <section id="pricing" className="bg-white px-6 py-16 md:px-12"><div className="mx-auto max-w-6xl"><SectionTitle title="Pricing" subtitle="Choose the plan that fits your needs" /><div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">{plans.map((plan) => <article key={plan.name} className={`relative rounded-2xl border bg-white p-8 ${plan.popular ? 'border-blue-600 shadow-glow' : 'border-gray-200 shadow-sm'}`}>
    {plan.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-4 py-1 text-xs font-bold text-white">MOST POPULAR</span>}
    <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3><p className="mt-2 text-sm text-gray-500">{plan.intro}</p>
    <div className="my-7"><span className="text-4xl font-extrabold text-gray-900">{plan.price}</span>{plan.price !== 'Custom' && <span className="text-gray-500">/mo</span>}</div>
    <ul className="mb-8 space-y-3">{plan.features.map((feature) => <li key={feature} className="flex items-center gap-3 text-sm text-gray-600"><span className="font-bold text-blue-600">✓</span>{feature}</li>)}</ul>
    <Button variant={plan.variant} className="w-full">Get Started</Button>
  </article>)}</div></div></section>
}
