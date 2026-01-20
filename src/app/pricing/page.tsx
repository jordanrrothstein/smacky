import Link from 'next/link'
import { Check, X, Zap, ChevronRight } from 'lucide-react'

const tiers = [
  { name: 'Starter', price: '$9.99', period: '/month', description: 'Perfect for casual DFS players.', features: [{ name: '3 optimized lineups per day', included: true }, { name: 'Basic player projections', included: true }, { name: '1 sport (NFL, NBA, or MLB)', included: true }, { name: 'Email support', included: true }, { name: 'Ownership projections', included: false }, { name: 'Correlation engine', included: false }, { name: 'API access', included: false }], cta: 'Start Free Trial', popular: false },
  { name: 'Pro', price: '$29.99', period: '/month', description: 'For serious grinders who want every edge.', features: [{ name: 'Unlimited optimized lineups', included: true }, { name: 'Advanced player projections', included: true }, { name: 'All sports included', included: true }, { name: 'Priority support', included: true }, { name: 'Ownership projections', included: true }, { name: 'Correlation engine', included: true }, { name: 'API access', included: false }], cta: 'Start Free Trial', popular: true },
  { name: 'Elite', price: '$99.99', period: '/month', description: 'For professional players.', features: [{ name: 'Everything in Pro', included: true }, { name: 'Full API access', included: true }, { name: 'Custom correlation settings', included: true }, { name: 'Dedicated account manager', included: true }, { name: 'Early access to new features', included: true }, { name: 'Bulk lineup generation (500+)', included: true }, { name: 'Phone support', included: true }], cta: 'Contact Sales', popular: false },
]

export default function PricingPage() {
  return (
    <div className="pt-16 lg:pt-20">
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full mb-6">
              <Zap className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-700">Simple Pricing</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Choose your <span className="gradient-text">winning plan</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600">
              Start free, upgrade when you&apos;re ready. All plans include a 7-day free trial. No credit card required.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white -mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {tiers.map((tier) => (
              <div key={tier.name} className={`relative rounded-2xl p-8 ${tier.popular ? 'bg-green-600 text-white ring-4 ring-green-600 ring-offset-4 scale-105' : 'bg-white border-2 border-gray-100'}`}>
                {tier.popular && <div className="absolute -top-4 left-1/2 -translate-x-1/2"><div className="bg-purple-500 text-white text-xs font-bold uppercase tracking-wide px-4 py-1 rounded-full">Most Popular</div></div>}
                <div className="text-center">
                  <h3 className={`text-xl font-semibold ${tier.popular ? 'text-white' : 'text-gray-900'}`}>{tier.name}</h3>
                  <p className={`mt-2 text-sm ${tier.popular ? 'text-green-100' : 'text-gray-500'}`}>{tier.description}</p>
                  <div className="mt-6">
                    <span className={`text-5xl font-bold ${tier.popular ? 'text-white' : 'text-gray-900'}`}>{tier.price}</span>
                    <span className={tier.popular ? 'text-green-100' : 'text-gray-500'}>{tier.period}</span>
                  </div>
                </div>
                <ul className="mt-8 space-y-4">
                  {tier.features.map((feature) => (
                    <li key={feature.name} className="flex items-start gap-3">
                      {feature.included ? <Check className={`w-5 h-5 flex-shrink-0 ${tier.popular ? 'text-green-200' : 'text-green-600'}`} /> : <X className={`w-5 h-5 flex-shrink-0 ${tier.popular ? 'text-green-300' : 'text-gray-300'}`} />}
                      <span className={`text-sm ${feature.included ? (tier.popular ? 'text-white' : 'text-gray-700') : (tier.popular ? 'text-green-300' : 'text-gray-400')}`}>{feature.name}</span>
                    </li>
                  ))}
                </ul>
                <Link href={tier.cta === 'Contact Sales' ? '/contact' : '/signup'} className={`mt-8 block text-center py-3 px-6 rounded-xl font-semibold transition-all ${tier.popular ? 'bg-white text-green-600 hover:bg-green-50' : 'bg-green-600 text-white hover:bg-green-700'}`}>
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-br from-green-600 via-green-700 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold">Still have questions?</h2>
          <p className="mt-4 text-lg text-green-100 max-w-2xl mx-auto">Our team is here to help you find the perfect plan.</p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup" className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-green-600 bg-white rounded-xl hover:bg-green-50 transition-all">
              Start Free Trial <ChevronRight className="ml-2 w-5 h-5" />
            </Link>
            <Link href="/contact" className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white border-2 border-white/30 rounded-xl hover:bg-white/10 transition-all">
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
