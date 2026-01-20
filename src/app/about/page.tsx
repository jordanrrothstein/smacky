import Link from 'next/link'
import { Target, Users, Trophy, Heart, Zap, ChevronRight } from 'lucide-react'

const stats = [
  { label: 'Active Users', value: '50,000+' },
  { label: 'Lineups Generated', value: '10M+' },
  { label: 'Prize Money Won', value: '$25M+' },
  { label: 'Years in DFS', value: '8+' },
]

const values = [
  { name: 'Player-First', description: 'Everything we build starts with a simple question: Will this help our users win more?', icon: Trophy },
  { name: 'Data-Driven', description: 'We let the numbers guide our decisions, both in product development and lineup optimization.', icon: Target },
  { name: 'Transparency', description: 'No black boxes. We explain our projections, methodology, and why our AI makes recommendations.', icon: Heart },
  { name: 'Community', description: 'DFS is more fun with friends. We\'re building tools that bring the community together.', icon: Users },
]

const team = [
  { name: 'Alex Chen', role: 'CEO & Co-Founder', bio: 'Former professional poker player turned DFS enthusiast. 10+ years in gaming analytics.' },
  { name: 'Sarah Martinez', role: 'CTO & Co-Founder', bio: 'Ex-Google ML engineer. PhD in statistical modeling from Stanford.' },
  { name: 'Mike Thompson', role: 'Head of Product', bio: 'Former DraftKings product lead. Profitable DFS player since 2014.' },
  { name: 'Emily Wong', role: 'Head of Data Science', bio: 'Sports analytics veteran. Previously built projection systems for MLB teams.' },
]

export default function AboutPage() {
  return (
    <div className="pt-16 lg:pt-20">
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full mb-6">
              <Zap className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-700">Our Story</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Built by DFS players, <span className="gradient-text">for DFS players</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600">
              We&apos;re a team of DFS enthusiasts, data scientists, and engineers on a mission to democratize winning.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-green-400">{stat.value}</div>
                <div className="mt-1 text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Our mission: Level the playing field</h2>
              <p className="mt-6 text-lg text-gray-600">
                For too long, professional DFS players have had access to tools and data that recreational players could only dream of.
              </p>
              <p className="mt-4 text-lg text-gray-600">
                Smacky.ai was born from frustration. As longtime DFS players, we were tired of seeing the same sharps dominate every contest. So we built it—combining institutional-grade AI with an interface anyone can use.
              </p>
            </div>
            <div className="aspect-square bg-gradient-to-br from-green-100 to-purple-100 rounded-2xl flex items-center justify-center">
              <div className="text-center p-8">
                <div className="text-6xl font-bold gradient-text mb-4">AI</div>
                <div className="text-xl text-gray-600">Powered by Machine Learning</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Our values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.name} className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{value.name}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Meet the team</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="bg-white rounded-2xl shadow-xl shadow-gray-900/5 border border-gray-100 p-6 text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-purple-400 rounded-full mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                <p className="text-green-600 text-sm font-medium">{member.role}</p>
                <p className="mt-3 text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-br from-green-600 via-green-700 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold">Join us on our mission</h2>
          <p className="mt-4 text-lg text-green-100 max-w-2xl mx-auto">
            Whether you&apos;re looking to use our tools or join our team, we&apos;d love to hear from you.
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
