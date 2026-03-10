'use client'

import { useEffect, useRef, useState } from 'react'

export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.1 })

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Operations Director',
      company: 'TechFlow Logistics',
      text: 'DelqoExpress transformed our delivery operations. Their riders are professional, reliable, and their technology integration is seamless. We\'ve seen a 40% improvement in delivery times.',
      avatar: '👩‍💼',
    },
    {
      name: 'Marcus Rodriguez',
      role: 'CEO',
      company: 'UrbanEats',
      text: 'The level of service and professionalism is unmatched. DelqoExpress doesn\'t just provide riders - they provide a complete solution that scales with our business needs.',
      avatar: '👨‍💼',
    },
    {
      name: 'Emily Watson',
      role: 'Head of Logistics',
      company: 'MediCare Express',
      text: 'For medical deliveries, reliability isn\'t optional - it\'s critical. DelqoExpress has never let us down. Their 24/7 support and tracking capabilities give us complete peace of mind.',
      avatar: '👩‍⚕️',
    },
  ]

  return (
    <section ref={ref} className="py-20 bg-white border-t border-gray-200">
      <div className="container-max">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
            <span className="text-sm font-bold text-primary">⭐ Testimonials</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent drop-shadow-lg">
            Trusted by Industry Leaders
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our partners say about working with DelqoExpress.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className={`bg-white rounded-xl p-8 border-2 border-gray-200 hover:border-primary/50 hover:shadow-lg transition-all duration-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: isVisible ? `${idx * 100}ms` : '0',
              }}
            >
              <div className="mb-6">
                <svg className="w-8 h-8 text-primary opacity-60" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 21c3 0 7-1 7-8V5c0-1.25-4.716-5-7-5C1.5 0 1 2.75 1 5v13c0 7 3 8 7 8z" />
                  <path d="M15 21c3 0 7-1 7-8V5c0-1.25-4.716-5-7-5-2.5 0-3 2.75-3 5v13c0 7 3 8 7 8z" />
                </svg>
              </div>
              <p className="text-gray-700 mb-6 font-medium leading-relaxed">{testimonial.text}</p>
              <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                <div className="text-4xl">{testimonial.avatar}</div>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                  <div className="text-sm text-primary font-semibold">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center text-gray-600">
          <p className="font-semibold mb-6">Trusted by 5+ leading companies worldwide</p>
          <div className="flex justify-center gap-12 flex-wrap">
            {['Talabat', 'Careem', 'Noon', 'Keeta', 'Porter', 'Amazon'].map((brand) => (
              <div key={brand} className="text-xl font-bold text-gray-400 hover:text-primary transition-colors">
                {brand}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
