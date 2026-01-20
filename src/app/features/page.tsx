import Link from 'next/link'
import { Brain, Target, TrendingUp, Sparkles, BarChart3, Clock, Zap, ChevronRight, Check } from 'lucide-react'

const features = [
  { name: 'AI Lineup Optimizer', description: 'Our proprietary machine learning models analyze millions of data points to generate mathematically optimal lineups.', icon: Brain, benefits: ['Generates thousands of lineups in seconds', 'Optimizes for ceiling, floor, or balanced approaches', 'Automatic salary cap optimization'] },
  { name: 'Ownership Projections', description: 'Predict field ownership percentages before lock to find contrarian plays and gain tournament leverage.', icon: Target, benefits: ['Accurate to within 2% on average', 'Contest-type specific projections', 'Leverage score for each player'] },
  { name: 'Player Projections', description: 'Industry-leading projections powered by advanced statistical models and real-time data feeds.', icon: TrendingUp, benefits: ['Floor, ceiling, and median projections', 'Matchup-adjusted scoring', 'Real-time injury impact'] },
  { name: 'Correlation Engine', description: 'Smart stacking recommendations based on game theory and historical correlation data.', icon: Sparkles, benefits: ['QB-WR stack suggestions', 'Game stack optimization', 'Bring-back recommendations'] },
  { name: 'Multi-Entry Builder', description: 'Build diversified contest portfolios with optimal exposure across your player pool.', icon: BarChart3, benefits: ['Set min/max exposure limits', 'Automatic lineup diversification', 'Bulk export to all platforms'] },
  { name: 'Real-Time Updates', description: 'Live injury news, weather updates, and lineup confirmations integrated into your optimization.', icon: Clock, benefits: ['Push notifications for key news', 'Auto-swap injured players', 'Weather-adjusted projections'] },
]

export default function FeaturesPage() {
  return (
    <div className="pt-16 lg:pt-20">
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full mb-6">
              <Zap className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-700">Powerful Features</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Every tool you need to <span className="gradient-text">dominate DFS</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600">
              Smacky.ai combines cutting-edge AI, deep statistical analysis, and real-time data to give you an unfair advantage.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {features.map((feature, index) => (
              <div key={feature.name} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
                    <feature.icon className="w-7 h-7 text-green-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">{feature.name}</h2>
                  <p className="text-lg text-gray-600 mb-6">{feature.description}</p>
                  <ul className="space-y-3">
                    {feature.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-3">
                        <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-gray-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center">
                    <feature.icon className="w-24 h-24 text-gray-300" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-br from-green-600 via-green-700 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold">Ready to try these features?</h2>
          <p className="mt-4 text-lg text-green-100 max-w-2xl mx-auto">
            Start your free trial and experience the power of AI-driven DFS optimization.
          </p>
          <div className="mt-10">
            <Link href="/signup" className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-green-600 bg-white rounded-xl hover:bg-green-50 transition-all">
              Start Free Trial <ChevronRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
