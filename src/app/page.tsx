import Link from 'next/link'
import {
  Zap,
  Brain,
  TrendingUp,
  Target,
  Sparkles,
  BarChart3,
  ChevronRight,
  Check,
  Star,
  Trophy,
  Clock
} from 'lucide-react'

const features = [
  {
    name: 'AI Lineup Optimizer',
    description: 'Our proprietary ML models analyze millions of data points to generate optimal lineups that maximize your edge.',
    icon: Brain,
  },
  {
    name: 'Ownership Projections',
    description: 'Predict field ownership percentages to find contrarian plays and leverage in tournaments.',
    icon: Target,
  },
  {
    name: 'Player Projections',
    description: 'Accurate, real-time projections powered by advanced statistical models and live data feeds.',
    icon: TrendingUp,
  },
  {
    name: 'Correlation Engine',
    description: 'Smart stacking recommendations based on game theory and historical correlation data.',
    icon: Sparkles,
  },
  {
    name: 'Multi-Entry Builder',
    description: 'Build diversified contest portfolios with optimal exposure across your player pool.',
    icon: BarChart3,
  },
  {
    name: 'Real-Time Updates',
    description: 'Live injury news, weather updates, and lineup confirmations integrated into your lineups.',
    icon: Clock,
  },
]

const stats = [
  { label: 'Active Users', value: '50K+' },
  { label: 'Lineups Generated', value: '10M+' },
  { label: 'Prize Money Won', value: '$25M+' },
  { label: 'Sports Covered', value: '8+' },
]

const testimonials = [
  {
    content: "Smacky.ai completely changed my DFS game. The ownership projections alone have paid for my subscription 100x over.",
    author: 'Mike T.',
    role: 'Professional DFS Player',
  },
  {
    content: "I went from losing player to profitable in 3 months. The AI lineup optimizer finds angles I never would have considered.",
    author: 'Sarah K.',
    role: 'Tournament Grinder',
  },
  {
    content: "Best DFS tool on the market. The correlation engine and stacking recommendations are next level.",
    author: 'James R.',
    role: 'Cash Game Specialist',
  },
]

const platforms = ['DraftKings', 'FanDuel', 'Yahoo', 'Underdog', 'PrizePicks']

export default function Home() {
  return (
    <div className="pt-16 lg:pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-green-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-700">AI-Powered DFS Optimization</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight">
              Win More with{' '}
              <span className="gradient-text">AI-Powered</span>
              {' '}DFS Lineups
            </h1>

            {/* Subheadline */}
            <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Smacky.ai uses advanced machine learning to optimize your Daily Fantasy Sports lineups.
              Get the edge you need to dominate on DraftKings, FanDuel, and more.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/signup" className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-green-500 rounded-xl shadow-lg shadow-green-500/30 hover:bg-green-600 transition-all duration-200">
                Start Free Trial
                <ChevronRight className="ml-2 w-5 h-5" />
              </Link>
              <Link href="/dashboard" className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-gray-700 bg-transparent border-2 border-gray-200 rounded-xl hover:border-green-500 hover:text-green-600 transition-all duration-200">
                Watch Demo
              </Link>
            </div>

            {/* Social Proof */}
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="ml-2">4.9/5 rating</span>
              </div>
              <span className="hidden sm:block">•</span>
              <span>Trusted by 50,000+ DFS players</span>
              <span className="hidden sm:block">•</span>
              <span>No credit card required</span>
            </div>
          </div>

          {/* Hero Dashboard Preview */}
          <div className="mt-16 lg:mt-20 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10 pointer-events-none" />
            <div className="bg-gray-900 rounded-2xl shadow-2xl shadow-gray-900/20 overflow-hidden border border-gray-700 mx-auto max-w-5xl">
              <div className="bg-gray-800 px-4 py-3 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="text-gray-400 text-sm ml-2">smacky.ai/dashboard</span>
              </div>
              <div className="p-6 lg:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 bg-gray-800 rounded-xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-white font-semibold">Optimized Lineup</h3>
                      <span className="text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded">NFL Week 18</span>
                    </div>
                    <div className="space-y-3">
                      {['QB', 'RB', 'RB', 'WR', 'WR', 'WR', 'TE', 'FLEX', 'DST'].map((pos, i) => (
                        <div key={i} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-3">
                            <span className="text-gray-400 w-10">{pos}</span>
                            <span className="text-white">Player Name {i + 1}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-gray-400">${(7500 - i * 300).toLocaleString()}</span>
                            <span className="text-green-400">{(18 - i * 0.8).toFixed(1)} pts</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-700 flex justify-between">
                      <span className="text-gray-400">Projected Score</span>
                      <span className="text-xl font-bold text-green-400">162.4 pts</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-gray-800 rounded-xl p-4">
                      <div className="text-gray-400 text-xs mb-1">Ownership Differential</div>
                      <div className="text-2xl font-bold text-white">+8.4%</div>
                      <div className="text-green-400 text-sm">Above optimal</div>
                    </div>
                    <div className="bg-gray-800 rounded-xl p-4">
                      <div className="text-gray-400 text-xs mb-1">Ceiling Score</div>
                      <div className="text-2xl font-bold text-white">198.7</div>
                      <div className="text-green-400 text-sm">Top 5% upside</div>
                    </div>
                    <div className="bg-gray-800 rounded-xl p-4">
                      <div className="text-gray-400 text-xs mb-1">Lineup Correlation</div>
                      <div className="text-2xl font-bold text-white">0.74</div>
                      <div className="text-purple-400 text-sm">Optimal stacking</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Logos */}
      <section className="py-12 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500 mb-6">Optimized for the platforms you already use</p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
            {platforms.map((platform) => (
              <div key={platform} className="text-xl font-bold text-gray-300 hover:text-gray-600 transition-colors">
                {platform}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-gray-900">{stat.value}</div>
                <div className="mt-2 text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
              Everything you need to{' '}
              <span className="gradient-text">dominate DFS</span>
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Smacky.ai combines cutting-edge AI with deep DFS expertise to give you an unfair advantage in every contest.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div key={feature.name} className="bg-white rounded-2xl shadow-xl shadow-gray-900/5 border border-gray-100 p-6 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.name}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
              Start winning in{' '}
              <span className="gradient-text">3 simple steps</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              { step: '01', title: 'Connect Your Accounts', description: 'Link your DraftKings, FanDuel, or other DFS accounts for seamless lineup export.', icon: Zap },
              { step: '02', title: 'Set Your Strategy', description: 'Choose your contest type, slate, and adjust settings to match your playing style.', icon: Target },
              { step: '03', title: 'Get Winning Lineups', description: 'Let our AI generate optimized lineups and export directly to your platform.', icon: Trophy },
            ].map((item, index) => (
              <div key={item.step} className="relative text-center">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-green-50 rounded-2xl mb-6">
                  <item.icon className="w-10 h-10 text-green-600" />
                </div>
                <div className="text-sm font-medium text-green-600 mb-2">Step {item.step}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Loved by{' '}
              <span className="gradient-text">winning players</span>
            </h2>
            <p className="mt-4 text-lg text-gray-300">
              Join thousands of DFS players who have transformed their results with Smacky.ai
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-200 mb-6">&ldquo;{testimonial.content}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-purple-500 rounded-full" />
                  <div>
                    <div className="font-semibold text-white">{testimonial.author}</div>
                    <div className="text-sm text-gray-400">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
              Simple, transparent{' '}
              <span className="gradient-text">pricing</span>
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Start free, upgrade when you&apos;re ready. Cancel anytime.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: 'Starter', price: '$9.99', period: '/month', description: 'Perfect for casual players', features: ['3 lineups per day', 'Basic projections', '1 sport', 'Email support'], cta: 'Start Free Trial', popular: false },
              { name: 'Pro', price: '$29.99', period: '/month', description: 'For serious grinders', features: ['Unlimited lineups', 'Advanced projections', 'All sports', 'Ownership predictions', 'Priority support'], cta: 'Start Free Trial', popular: true },
              { name: 'Elite', price: '$99.99', period: '/month', description: 'For professionals', features: ['Everything in Pro', 'API access', 'Custom correlations', 'Dedicated support', 'Early feature access'], cta: 'Contact Sales', popular: false },
            ].map((tier) => (
              <div key={tier.name} className={`rounded-2xl p-8 ${tier.popular ? 'bg-green-600 text-white ring-4 ring-green-600 ring-offset-4' : 'bg-white border-2 border-gray-100'}`}>
                {tier.popular && <div className="text-xs font-semibold text-green-200 uppercase tracking-wide mb-4">Most Popular</div>}
                <h3 className={`text-xl font-semibold ${tier.popular ? 'text-white' : 'text-gray-900'}`}>{tier.name}</h3>
                <p className={`mt-1 text-sm ${tier.popular ? 'text-green-100' : 'text-gray-500'}`}>{tier.description}</p>
                <div className="mt-4">
                  <span className={`text-4xl font-bold ${tier.popular ? 'text-white' : 'text-gray-900'}`}>{tier.price}</span>
                  <span className={tier.popular ? 'text-green-100' : 'text-gray-500'}>{tier.period}</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className={`w-5 h-5 ${tier.popular ? 'text-green-200' : 'text-green-600'}`} />
                      <span className={tier.popular ? 'text-white' : 'text-gray-700'}>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/pricing" className={`mt-8 block text-center py-3 px-6 rounded-xl font-semibold transition-all ${tier.popular ? 'bg-white text-green-600 hover:bg-green-50' : 'bg-green-600 text-white hover:bg-green-700'}`}>
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/pricing" className="text-green-600 font-medium hover:text-green-700">
              View full pricing details <ChevronRight className="inline w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-green-600 via-green-700 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold">Ready to start winning?</h2>
          <p className="mt-4 text-lg text-green-100 max-w-2xl mx-auto">
            Join 50,000+ DFS players using AI to gain an edge. Start your free trial today.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup" className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-green-600 bg-white rounded-xl hover:bg-green-50 transition-all">
              Start Free Trial
              <ChevronRight className="ml-2 w-5 h-5" />
            </Link>
            <Link href="/contact" className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white border-2 border-white/30 rounded-xl hover:bg-white/10 transition-all">
              Talk to Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
