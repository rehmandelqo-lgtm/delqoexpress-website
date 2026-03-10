import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import Link from 'next/link'

export const metadata = {
  title: 'Services - DelqoExpress',
  description: 'Professional delivery services including fleet management, rider supply, express delivery, and enterprise solutions.',
}

export default function Services() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-gray-50 via-white to-gray-50">
        <div className="container-max text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-bold text-primary">🚀 Our Services</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-white via-yellow-200 to-white bg-clip-text text-transparent drop-shadow-lg">
            Comprehensive Delivery Solutions
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            From fleet management to enterprise logistics, we provide scalable delivery solutions
            that grow with your business needs.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container-max">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Fleet Management */}
            <div className="bg-white rounded-xl border border-primary/30 hover:border-primary/50 hover:shadow-lg transition-all duration-300 p-8">
              <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">🚗</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Fleet Management</h3>
              <p className="text-gray-700 mb-6">
                Professional fleet management services with GPS tracking, maintenance scheduling,
                and performance monitoring for optimal delivery operations.
              </p>
              <ul className="space-y-2 text-sm text-gray-400 mb-6">
                <li>• Real-time GPS tracking</li>
                <li>• Preventive maintenance</li>
                <li>• Performance analytics</li>
                <li>• Cost optimization</li>
              </ul>
              <Link href="/join-rider" className="btn">Learn More</Link>
            </div>

            {/* Rider Supply */}
            <div className="bg-white rounded-xl border border-primary/30 hover:border-primary/50 hover:shadow-lg transition-all duration-300 p-8">
              <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">👤</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Rider Supply</h3>
              <p className="text-gray-700 mb-6">
                Access to a network of vetted, trained, and insured professional riders ready
                to handle your delivery needs on demand.
              </p>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li>• Vetted professionals</li>
                <li>• Background verified</li>
                <li>• Fully insured</li>
                <li>• 24/7 availability</li>
              </ul>
              <Link href="/join-rider" className="btn">Join Our Network</Link>
            </div>

            {/* Express Delivery */}
            <div className="bg-white rounded-xl border border-primary/30 hover:border-primary/50 hover:shadow-lg transition-all duration-300 p-8">
              <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">⚡</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Express Delivery</h3>
              <p className="text-gray-700 mb-6">
                Fast, reliable express delivery services for time-sensitive packages with
                guaranteed delivery windows and real-time tracking.
              </p>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li>• Same-day delivery</li>
                <li>• Real-time tracking</li>
                <li>• Priority handling</li>
                <li>• Delivery confirmation</li>
              </ul>
              <Link href="/contact" className="btn">Get Quote</Link>
            </div>

            {/* Logistics Solutions */}
            <div className="bg-white rounded-xl border border-primary/30 hover:border-primary/50 hover:shadow-lg transition-all duration-300 p-8">
              <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">📦</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Logistics Solutions</h3>
              <p className="text-gray-700 mb-6">
                End-to-end logistics solutions including warehousing, inventory management,
                and multi-stop delivery routing for complex operations.
              </p>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li>• Warehouse management</li>
                <li>• Inventory tracking</li>
                <li>• Multi-stop routing</li>
                <li>• API integration</li>
              </ul>
              <Link href="/contact" className="btn">Contact Sales</Link>
            </div>

            {/* Enterprise Solutions */}
            <div className="bg-white rounded-xl border border-primary/30 hover:border-primary/50 hover:shadow-lg transition-all duration-300 p-8">
              <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">🏢</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Enterprise Solutions</h3>
              <p className="text-gray-700 mb-6">
                Custom enterprise-grade delivery solutions with dedicated account management,
                SLA guarantees, and scalable infrastructure for large operations.
              </p>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li>• Dedicated support</li>
                <li>• SLA guarantees</li>
                <li>• Custom integrations</li>
                <li>• Volume discounts</li>
              </ul>
              <Link href="/contact" className="btn">Enterprise Inquiry</Link>
            </div>

            {/* Technology Integration */}
            <div className="bg-white rounded-xl border border-primary/30 hover:border-primary/50 hover:shadow-lg transition-all duration-300 p-8">
              <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">💻</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Technology Integration</h3>
              <p className="text-gray-700 mb-6">
                Seamless integration with your existing systems through APIs, webhooks,
                and custom development for automated delivery workflows.
              </p>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li>• RESTful APIs</li>
                <li>• Webhook notifications</li>
                <li>• Custom dashboards</li>
                <li>• Real-time sync</li>
              </ul>
              <Link href="/contact" className="btn">Technical Support</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-white via-gray-50 to-white text-gray-900">
        <div className="container-max text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Scale Your Delivery Operations?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Whether you need 5 riders or 500, our flexible solutions adapt to your business needs.
            Contact our team to discuss your requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg">
              Get Started Today
            </Link>
            <Link href="/join-rider" className="btn border-2 border-primary text-primary hover:bg-primary hover:text-white">
              Join as Rider
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}