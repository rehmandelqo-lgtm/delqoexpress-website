'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

export default function CTA() {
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

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-primary/20 to-primary/10 text-charcoal-900">
      <div className="container-max">
        <div className={`text-center mb-12 transform transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-white via-yellow-200 to-white bg-clip-text text-transparent drop-shadow-lg">
            Ready to Transform Your Operations?
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Join 5+ companies that trust DelqoExpress for reliable, professional delivery services. Get started today.
          </p>
        </div>

        <div className={`flex flex-col sm:flex-row gap-4 justify-center mb-16 transform transition-all duration-700 delay-200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <Link href="/contact" className="bg-white text-foreground hover:bg-gray-100 font-bold py-4 px-10 rounded-lg transition-colors text-lg shadow-lg hover:shadow-xl text-center">
            Start Your Partnership
          </Link>
          <Link href="/join-rider" className="border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold py-4 px-10 rounded-lg transition-all text-lg text-center">
            Join as Rider
          </Link>
        </div>

        <div className={`grid md:grid-cols-3 gap-8 max-w-3xl mx-auto border-t border-gray-700 pt-12 transform transition-all duration-700 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="text-center">
            <div className="text-2xl mb-2">📞</div>
            <div className="text-sm font-semibold">+971 56 515 3360</div>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-2">✉️</div>
            <div className="text-sm font-semibold">delqoexpress@gmail.com</div>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-2">💬</div>
            <div className="text-sm font-semibold">24/7 Live Chat</div>
          </div>
        </div>
      </div>
    </section>
  )
}
