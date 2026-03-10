'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

export default function Services() {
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

  const services = [
    {
      title: 'Fleet Management',
      description: 'Professional rider supply with real-time tracking and management dashboard.',
      features: ['Real-time GPS tracking', 'Performance analytics', '24/7 monitoring'],
      icon: '🚗',
    },
    {
      title: 'Rider Supply',
      description: 'Vetted, trained, and insured riders ready to scale with your business needs.',
      features: ['Background checked riders', 'Professional training', 'Flexible scaling'],
      icon: '👤',
    },
    {
      title: 'Express Delivery',
      description: 'Lightning-fast delivery solutions for time-critical business operations.',
      features: ['Same-day delivery', 'Priority routing', 'Express handling'],
      icon: '⚡',
    },
  ]

  return (
    <section ref={ref} className="py-20 bg-white border-t border-gray-200">
      <div className="container-max">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
            <span className="text-sm font-bold text-primary">🎯 Services</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent drop-shadow-lg">
            Enterprise-Grade Solutions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive delivery services designed for businesses of all sizes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {services.map((service, idx) => (
            <div
              key={idx}
              className={`bg-white rounded-xl p-8 border border-gray-200 hover:border-primary/50 hover:shadow-lg transition-all duration-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: isVisible ? `${idx * 100}ms` : '0',
              }}
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, fidx) => (
                  <li key={fidx} className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={`grid lg:grid-cols-2 gap-12 items-center mb-16 transform transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div>
            <h3 className="text-3xl font-bold text-foreground mb-6">Fleet Management</h3>
            <p className="text-lg text-gray-600 mb-8">
              Professional rider supply with real-time tracking and management dashboard.
            </p>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-primary/10 rounded-xl blur-2xl"></div>
              <Image
                src="/images/modern-fleet-management-dashboard-with-motorcycles.jpg"
                alt="Fleet Management Dashboard"
                width={500}
                height={400}
                className="relative w-full h-auto rounded-xl shadow-lg"
              />
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-foreground mb-4">Ready to Scale Your Operations?</h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl">
              Join 5+ companies that trust DelqoExpress for their delivery needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-start">
              <button className="btn">Start Your Partnership</button>
              <button className="btn-ghost">Learn More</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
