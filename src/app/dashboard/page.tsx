import Link from 'next/link'
import { Zap, ChevronRight, Brain, Target, TrendingUp, BarChart3, Download, RefreshCw } from 'lucide-react'

const mockPlayers = [
  { pos: 'QB', name: 'Patrick Mahomes', team: 'KC', salary: '$8,200', proj: '22.4', own: '28.5%' },
  { pos: 'RB', name: 'Christian McCaffrey', team: 'SF', salary: '$9,400', proj: '24.1', own: '32.1%' },
  { pos: 'RB', name: 'Derrick Henry', team: 'TEN', salary: '$7,800', proj: '18.7', own: '18.2%' },
  { pos: 'WR', name: 'Tyreek Hill', team: 'MIA', salary: '$8,600', proj: '21.3', own: '25.4%' },
  { pos: 'WR', name: 'CeeDee Lamb', team: 'DAL', salary: '$8,100', proj: '19.8', own: '22.1%' },
  { pos: 'WR', name: 'Ja\'Marr Chase', team: 'CIN', salary: '$7,900', proj: '18.5', own: '19.8%' },
  { pos: 'TE', name: 'Travis Kelce', team: 'KC', salary: '$7,200', proj: '16.2', own: '24.3%' },
  { pos: 'FLEX', name: 'Austin Ekeler', team: 'LAC', salary: '$6,800', proj: '15.4', own: '12.5%' },
  { pos: 'DST', name: 'San Francisco', team: 'SF', salary: '$4,200', proj: '8.6', own: '15.2%' },
]

export default function DashboardPage() {
  return (
    <div className="pt-16 lg:pt-20">
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 rounded-full mb-6">
              <Zap className="w-4 h-4 text-green-400" />
              <span className="text-sm font-medium text-green-300">Dashboard Preview</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              See <span className="gradient-text">Smacky.ai</span> in action
            </h1>
            <p className="mt-6 text-lg text-gray-300">
              Take a tour of our powerful DFS optimization dashboard.
            </p>
            <div className="mt-10">
              <Link href="/signup" className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-green-500 rounded-xl shadow-lg hover:bg-green-600 transition-all">
                Start Free Trial <ChevronRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden shadow-2xl">
            <div className="bg-gray-850 border-b border-gray-700 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-lg font-bold text-white">Smacky.ai</span>
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white">Optimized Lineup</h3>
                    <span className="text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded">DraftKings</span>
                  </div>
                  <div className="bg-gray-750 rounded-xl overflow-hidden">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-gray-700 text-gray-300 text-xs uppercase tracking-wider">
                          <th className="px-4 py-3 text-left">Pos</th>
                          <th className="px-4 py-3 text-left">Player</th>
                          <th className="px-4 py-3 text-right">Salary</th>
                          <th className="px-4 py-3 text-right">Proj</th>
                          <th className="px-4 py-3 text-right">Own%</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mockPlayers.map((player, idx) => (
                          <tr key={idx} className="border-t border-gray-700 hover:bg-gray-700/50 transition-colors">
                            <td className="px-4 py-3 text-gray-400 text-sm font-medium">{player.pos}</td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-gray-600 rounded-full" />
                                <div>
                                  <div className="text-white text-sm font-medium">{player.name}</div>
                                  <div className="text-gray-400 text-xs">{player.team}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-right text-gray-300 text-sm">{player.salary}</td>
                            <td className="px-4 py-3 text-right text-green-400 text-sm font-medium">{player.proj}</td>
                            <td className="px-4 py-3 text-right text-gray-400 text-sm">{player.own}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-4 flex items-center justify-between bg-gray-750 rounded-xl px-4 py-3">
                    <div>
                      <span className="text-gray-400 text-sm">Projected Score</span>
                      <span className="ml-2 text-2xl font-bold text-green-400">165.0</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-green-600 bg-green-50 rounded-xl hover:bg-green-100 transition-all">
                        <RefreshCw className="w-4 h-4 mr-2" /> Re-optimize
                      </button>
                      <button className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-green-500 rounded-xl hover:bg-green-600 transition-all">
                        <Download className="w-4 h-4 mr-2" /> Export
                      </button>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-gray-750 rounded-xl p-4">
                    <div className="text-gray-400 text-xs uppercase tracking-wider mb-2">Lineup Score</div>
                    <div className="flex items-end gap-2">
                      <span className="text-3xl font-bold text-white">92</span>
                      <span className="text-green-400 text-sm mb-1">/ 100</span>
                    </div>
                  </div>
                  <div className="bg-gray-750 rounded-xl p-4">
                    <div className="text-gray-400 text-xs uppercase tracking-wider mb-2">Ownership Differential</div>
                    <div className="text-2xl font-bold text-green-400">+8.4%</div>
                  </div>
                  <div className="bg-gray-750 rounded-xl p-4">
                    <div className="text-gray-400 text-xs uppercase tracking-wider mb-2">Ceiling Score</div>
                    <div className="text-2xl font-bold text-white">198.7</div>
                  </div>
                  <div className="bg-gray-750 rounded-xl p-4">
                    <div className="text-gray-400 text-xs uppercase tracking-wider mb-2">Stack Correlation</div>
                    <div className="text-2xl font-bold text-white">0.74</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="text-center text-gray-400 text-sm mt-6">* This is a preview mockup. Actual data will vary.</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-br from-green-600 via-green-700 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold">Ready to try it yourself?</h2>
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
