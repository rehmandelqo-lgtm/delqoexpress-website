'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const dynamic = 'force-dynamic'

export default function GetHire() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dob: '',
    address: '',
    city: '',
    state: '',
    zip: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/10 to-primary/5">
          <div className="container-max text-center">
            <h1 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent drop-shadow-lg">
              Start Your Career as a Professional Rider
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join hundreds of professional riders earning competitive wages while serving leading businesses. Experience the stability, support, and growth opportunities that make DelqoExpress the premier choice for riders.
            </p>
          </div>
        </section>

        {/* Why Choose DelqoExpress */}
        <section className="py-20 bg-white">
          <div className="container-max">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-primary via-yellow-400 to-primary bg-clip-text text-transparent drop-shadow-lg">
                Why Choose DelqoExpress?
              </h2>
              <p className="text-lg text-gray-600">We're not just another delivery company. We're building careers and supporting our riders every step of the way.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: '💰', title: 'Timely Salary', desc: 'Competitive wages paid monthly via direct deposit or cash' },
                { icon: '🛡️', title: 'Full Insurance Coverage', desc: 'Comprehensive health, bike, and liability insurance included' },
                { icon: '⏰', title: 'Flexible Schedule', desc: 'Choose your own hours and work when it suits your lifestyle' },
                { icon: '👥', title: 'Professional Support', desc: '24/7 support team and dedicated rider success managers' },
                { icon: '🏍️', title: 'Provide New Bikes', desc: 'Access to new, well-maintained motorcycles' },
                { icon: '🏆', title: 'Recognition Program', desc: 'Monthly awards, bonuses, and recognition for top performers' },
              ].map((item, idx) => (
                <div key={idx} className="p-8 rounded-xl border border-gray-200 hover:border-primary/50 hover:shadow-lg transition-all">
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ready to Join - Requirements with Image */}
        <section className="py-20 bg-white">
          <div className="container-max">
            <div className="mb-16">
              <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6">
                Ready to <span className="text-primary">Join?</span>
              </h2>
              <p className="text-lg text-gray-600">We maintain high standards to ensure the safety and professionalism that our clients expect. Here's what you need to get started:</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="text-3xl">📋</div>
                  <div>
                    <p className="font-semibold">Valid motorcycle license and clean driving record</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-3xl">📱</div>
                  <div>
                    <p className="font-semibold">Smartphone with GPS capability</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-3xl">✅</div>
                  <div>
                    <p className="font-semibold">21+ years old with legal work authorization</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-3xl">🔍</div>
                  <div>
                    <p className="font-semibold">Pass background check and drug screening</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-3xl">🎓</div>
                  <div>
                    <p className="font-semibold">Complete safety training program</p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5 h-96 flex items-center justify-center">
                <div className="text-6xl">🏍️</div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-white">
          <div className="container-max">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6">
                What Our <span className="text-primary">Riders Say</span>
              </h2>
              <p className="text-lg text-gray-600">Don't just take our word for it. Hear from riders who have built successful careers with DelqoExpress.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: 'James Rodriguez',
                  role: 'Top Performer - 2 years with DelqoExpress',
                  quote: 'DelqoExpress changed my life. I went from struggling to find steady work to earning more than I ever thought possible. The support team treats us like family.'
                },
                {
                  name: 'Maria Santos',
                  role: 'Team Lead - 3 years with DelqoExpress',
                  quote: 'The flexibility to choose my schedule while having the security of steady income has been incredible. I\'ve been able to support my family and grow my career.'
                },
                {
                  name: 'David Chen',
                  role: 'Senior Rider - 1.5 years with DelqoExpress',
                  quote: 'Professional environment, fair pay, and real opportunities for advancement. This isn\'t just a job - it\'s a career path with a company that invests in its people.'
                },
              ].map((testimonial, idx) => (
                <div key={idx} className="p-8 rounded-xl bg-white border border-gray-200">
                  <div className="mb-4">
                    <div className="text-2xl mb-2">⭐⭐⭐⭐⭐</div>
                  </div>
                  <blockquote className="text-gray-700 mb-6 italic">"{testimonial.quote}"</blockquote>
                  <div className="border-t border-gray-200 pt-4">
                    <p className="font-bold text-foreground text-sm">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Application Form */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
          <div className="container-max max-w-2xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6">
                Ready to Get <span className="text-primary">Started?</span>
              </h2>
              <p className="text-lg text-gray-600">Complete the application below and take the first step toward a rewarding career with DelqoExpress. Our team will review your application and contact you within 24 hours.</p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-200">
              <h3 className="text-2xl font-bold text-foreground mb-2">Rider Application Form</h3>
              <p className="text-gray-600 mb-8">Step 1: Personal Information</p>

              <form onSubmit={(e) => {
                e.preventDefault()
              }}>
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">First Name *</label>
                      <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" required />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name *</label>
                      <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" required />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" required />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Date of Birth * (mm/dd/yyyy)</label>
                    <input type="date" name="dob" value={formData.dob} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" required />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Street Address *</label>
                    <input type="text" name="address" value={formData.address} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" required />
                  </div>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">City *</label>
                      <input type="text" name="city" value={formData.city} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" required />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">State *</label>
                      <input type="text" name="state" value={formData.state} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" required />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">ZIP Code *</label>
                      <input type="text" name="zip" value={formData.zip} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" required />
                    </div>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-4 mt-8 pt-8 border-t border-gray-200">
                  <button type="button" disabled={true} className="flex-1 px-6 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition">
                    Previous
                  </button>
                  <button type="button" className="flex-1 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition">
                    Next Step
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
