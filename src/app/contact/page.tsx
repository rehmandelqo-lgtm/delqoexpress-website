import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Contact Us - DelqoExpress',
  description: 'Get in touch with DelqoExpress for any inquiries or partnership opportunities.',
}

export default function Contact() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <section className="pt-32 pb-20 bg-gradient-to-br from-gray-50 via-white to-gray-50">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Form */}
            <div>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <span className="text-sm font-bold text-primary">✉️ Let's Build Something Great Together</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-white via-yellow-200 to-white bg-clip-text text-transparent drop-shadow-lg">Contact Us</h1>
              <p className="text-lg text-gray-700 mb-8">
                We&#8217;re here to help your business scale. Send us a message and our team
                will get back to you within 24 hours.
              </p>

              <form className="space-y-6 bg-white p-8 rounded-xl border-2 border-gray-200 shadow-lg">
                <div>
                  <label className="block font-semibold text-gray-900 mb-2">Full Name *</label>
                  <input type="text" placeholder="John Doe" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary bg-white text-gray-900 placeholder-gray-400" required />
                </div>
                <div>
                  <label className="block font-semibold text-gray-900 mb-2">Email *</label>
                  <input type="email" placeholder="john@example.com" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary bg-white text-gray-900 placeholder-gray-400" required />
                </div>
                <div>
                  <label className="block font-semibold text-gray-900 mb-2">Phone</label>
                  <input type="tel" placeholder="+971 56 515 3360" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary bg-white text-gray-900 placeholder-gray-400" />
                </div>
                <div>
                  <label className="block font-semibold text-gray-900 mb-2">Company</label>
                  <input type="text" placeholder="Your Company" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary bg-white text-gray-900 placeholder-gray-400" />
                </div>
                <div>
                  <label className="block font-semibold text-gray-900 mb-2">Message *</label>
                  <textarea placeholder="Tell us about your delivery needs..." className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary bg-white text-gray-900 placeholder-gray-400 h-32 resize-none" required></textarea>
                </div>
                <button type="submit" className="btn w-full">Send Message</button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-white p-8 rounded-xl border-2 border-gray-200 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">📞</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Phone</div>
                      <div className="text-gray-600">+971 56 515 3360</div>
                      <div className="text-sm text-gray-500">Available 24/7</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">✉️</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Email</div>
                      <div className="text-gray-600">delqoexpress@gmail.com</div>
                      <div className="text-sm text-gray-500">Response within 24 hours</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">📍</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Address</div>
                      <div className="text-gray-600">Al Qussais Ind Area 3</div>
                      <div className="text-gray-600">Warehouse 11 Street 7a</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-xl">💬</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Live Chat</div>
                      <div className="text-gray-600">Chat with our support team</div>
                      <div className="text-sm text-gray-500">Available during business hours</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary to-primary-dark text-white p-8 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-3">Quick Response Time</h3>
                <p className="mb-4 opacity-90">
                  Need immediate assistance? Our team is ready to help with your delivery requirements.
                </p>
                <div className="flex items-center gap-2 font-semibold">
                  <span>✓</span>
                  <span>Average response: 2 hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
