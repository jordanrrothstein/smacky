import Link from 'next/link'
import { Mail, MessageCircle, Phone, MapPin, Zap, ChevronRight } from 'lucide-react'

const contactMethods = [
  { name: 'Email Support', description: 'Get help with your account', contact: 'support@smacky.ai', icon: Mail },
  { name: 'Live Chat', description: 'Chat with our team in real-time', contact: 'Available in app', icon: MessageCircle },
  { name: 'Sales', description: 'Enterprise and partnership inquiries', contact: 'sales@smacky.ai', icon: Phone },
]

export default function ContactPage() {
  return (
    <div className="pt-16 lg:pt-20">
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full mb-6">
              <Zap className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-700">Get in Touch</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              We&apos;d love to <span className="gradient-text">hear from you</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600">
              Have a question, feedback, or want to learn more about Smacky.ai? Our team is here to help.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white -mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
            {contactMethods.map((method) => (
              <div key={method.name} className="bg-white rounded-2xl shadow-xl shadow-gray-900/5 border border-gray-100 p-6 text-center hover:shadow-2xl transition-all">
                <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <method.icon className="w-7 h-7 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{method.name}</h3>
                <p className="text-gray-500 text-sm mb-3">{method.description}</p>
                <p className="text-green-600 font-medium">{method.contact}</p>
              </div>
            ))}
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Send us a message</h2>
                <p className="text-gray-500 mt-2">Fill out the form and we&apos;ll get back to you.</p>
              </div>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <input type="text" id="firstName" className="w-full px-4 py-3 text-gray-900 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="John" />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                    <input type="text" id="lastName" className="w-full px-4 py-3 text-gray-900 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="Doe" />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input type="email" id="email" className="w-full px-4 py-3 text-gray-900 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="john@example.com" />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <select id="subject" className="w-full px-4 py-3 text-gray-900 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500">
                    <option value="">Select a topic</option>
                    <option value="support">Technical Support</option>
                    <option value="billing">Billing Question</option>
                    <option value="sales">Sales Inquiry</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea id="message" rows={5} className="w-full px-4 py-3 text-gray-900 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 resize-none" placeholder="Tell us how we can help..." />
                </div>
                <button type="submit" className="w-full inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-green-500 rounded-xl shadow-lg hover:bg-green-600 transition-all">
                  Send Message <ChevronRight className="ml-2 w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
