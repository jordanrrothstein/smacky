import Link from 'next/link'
import { Calendar, Clock, User, Zap } from 'lucide-react'

const posts = [
  { title: 'The Complete Guide to DFS Lineup Optimization in 2024', excerpt: 'Everything you need to know about using AI and machine learning to build winning DFS lineups.', author: 'Sarah Martinez', date: 'January 15, 2024', readTime: '12 min read', category: 'Strategy' },
  { title: 'Understanding Ownership Leverage in GPP Tournaments', excerpt: 'How to use ownership projections to find contrarian plays and gain an edge.', author: 'Mike Thompson', date: 'January 12, 2024', readTime: '8 min read', category: 'Strategy' },
  { title: 'NFL DFS: Weather Impact Analysis', excerpt: 'A deep dive into how weather conditions affect player performance.', author: 'Emily Wong', date: 'January 10, 2024', readTime: '6 min read', category: 'NFL' },
  { title: 'Building Correlated Stacks: A Data-Driven Approach', excerpt: 'Using historical data to identify the most effective stacking strategies.', author: 'Alex Chen', date: 'January 8, 2024', readTime: '10 min read', category: 'Strategy' },
  { title: 'Cash Game vs Tournament Strategy: Key Differences', excerpt: 'The fundamental differences between cash game and GPP lineup construction.', author: 'Sarah Martinez', date: 'January 5, 2024', readTime: '7 min read', category: 'Beginner' },
  { title: 'NBA DFS: Pace and Usage Analysis', excerpt: 'How to identify high-upside plays using pace, usage rates, and opportunity metrics.', author: 'Mike Thompson', date: 'January 3, 2024', readTime: '9 min read', category: 'NBA' },
]

export default function BlogPage() {
  return (
    <div className="pt-16 lg:pt-20">
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full mb-6">
              <Zap className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-700">Smacky.ai Blog</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              DFS strategy, tips, and <span className="gradient-text">insights</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600">
              Expert advice from our team of DFS professionals and data scientists.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <article key={index} className="bg-white rounded-2xl shadow-xl shadow-gray-900/5 border border-gray-100 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200" />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-1 bg-green-50 text-green-600 text-xs font-medium rounded">{post.category}</span>
                    <span className="text-gray-400 text-xs">{post.readTime}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">{post.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-gray-500">
                      <User className="w-4 h-4" />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <Calendar className="w-4 h-4" />
                      {post.date}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
