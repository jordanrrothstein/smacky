'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronDown, HelpCircle, ChevronRight } from 'lucide-react'

const faqs = [
  { question: 'What is Smacky.ai?', answer: 'Smacky.ai is an AI-powered Daily Fantasy Sports (DFS) optimization platform. We use machine learning and advanced statistical models to help you build better lineups for DraftKings, FanDuel, and other DFS platforms.' },
  { question: 'How does the lineup optimizer work?', answer: 'Our optimizer analyzes millions of data points including player projections, ownership predictions, correlations, Vegas lines, and historical patterns to generate mathematically optimal lineups.' },
  { question: 'What DFS platforms do you support?', answer: 'We support all major DFS platforms including DraftKings, FanDuel, Yahoo, Underdog Fantasy, and PrizePicks. You can export your lineups directly to any of these platforms.' },
  { question: 'What sports are available?', answer: 'We currently support NFL, NBA, MLB, NHL, PGA, NASCAR, and MMA/UFC. We\'re constantly adding new sports based on user demand.' },
  { question: 'Is there a free trial?', answer: 'Yes! All plans include a 7-day free trial with full access to all features. No credit card is required to start your trial.' },
  { question: 'Can I cancel my subscription anytime?', answer: 'Yes! You can cancel your subscription at any time. Your access will continue until the end of your current billing period.' },
  { question: 'How many lineups can I generate?', answer: 'Starter plan: 3 lineups per day. Pro plan: Unlimited lineups. Elite plan: Unlimited lineups plus bulk generation of 500+ lineups.' },
  { question: 'What payment methods do you accept?', answer: 'We accept all major credit cards (Visa, Mastercard, American Express, Discover), PayPal, and Apple Pay.' },
]

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full py-5 flex items-start justify-between text-left">
        <span className="text-gray-900 font-medium pr-4">{question}</span>
        <ChevronDown className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && <div className="pb-5 text-gray-600 -mt-2">{answer}</div>}
    </div>
  )
}

export default function FAQPage() {
  return (
    <div className="pt-16 lg:pt-20">
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full mb-6">
              <HelpCircle className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-700">Help Center</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600">
              Everything you need to know about Smacky.ai. Can&apos;t find what you&apos;re looking for?{' '}
              <Link href="/contact" className="text-green-600 hover:text-green-700 font-medium">Contact our support team</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-50 rounded-2xl p-6">
            {faqs.map((faq) => (
              <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900">Still have questions?</h2>
          <p className="mt-4 text-gray-600">Our support team is here to help.</p>
          <div className="mt-8">
            <Link href="/contact" className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-green-500 rounded-xl shadow-lg hover:bg-green-600 transition-all">
              Contact Support <ChevronRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
