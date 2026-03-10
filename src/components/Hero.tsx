'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-white via-blue-50 to-indigo-50 min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"></div>

      <div className="container-max relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-8">
            <div className={`transform transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
                <span className="text-sm font-bold text-primary">✨ Trusted Delivery Partner</span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-6 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent drop-shadow-lg">
                Professional Delivery Solutions
              </h1>

              <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mb-8">
                World-class rider supply for businesses that demand excellence. Fast, reliable, and trusted by industry leaders like Uber, DoorDash, and Amazon.
              </p>
            </div>

            <div className={`gap-4 flex flex-col sm:flex-row transform transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <Link href="/contact" className="btn bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg text-lg px-8 py-4 text-center">Get Started Today</Link>
            </div>

            <div className={`grid grid-cols-3 gap-8 pt-12 border-t border-gray-200 transform transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="text-center">
                <div className="text-4xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">1000+</div>
                <div className="text-sm text-gray-600 font-semibold">Active Riders</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">5+</div>
                <div className="text-sm text-gray-600 font-semibold">Partner Companies</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">99.9%</div>
                <div className="text-sm text-gray-600 font-semibold">Reliability</div>
              </div>
            </div>
          </div>

          <div className={`relative transform transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-primary/10 rounded-2xl blur-2xl"></div>
              <Image
                src="/images/professional-motorbike-rider-in-delgoexpress-unifo.jpg"
                alt="Professional DelqoExpress Rider"
                width={600}
                height={600}
                className="relative w-full h-auto rounded-2xl shadow-2xl"
                priority
              />
            </div>

            {/* Floating cards */}
            <div className="absolute -top-8 -left-10 bg-white border border-primary/30 rounded-xl p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                <div className="font-bold text-gray-900">24/7 Support</div>
                <div className="text-sm text-gray-600">Always available</div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-8 -right-10 bg-white border border-primary/30 rounded-xl p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                <div className="font-bold text-gray-900">Fully Insured</div>
                <div className="text-sm text-gray-600">Complete coverage</div>
                </div>
              </div>
            </div>

            <div className="absolute top-1/2 -right-4 w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-black">4.9</div>
                <div className="text-xs font-bold">Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
