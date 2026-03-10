'use client'

import { useEffect, useState, useRef } from 'react'

function useCountUp(end: number, duration: number = 2000) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
        observer.unobserve(entry.target)
      }
    })

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    let startTime: number
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      setCount(Math.floor(progress * end))

      if (progress < 1) requestAnimationFrame(animate)
    }

    requestAnimationFrame(animate)
  }, [isVisible, end, duration])

  return { count, ref }
}

function StatCard({ icon, number, label }: { icon: string; number: number | string; label: string }) {
  const { count, ref } = useCountUp(typeof number === 'number' ? number : 0)

  return (
    <div
      ref={ref}
      className="text-center p-6 rounded-xl border border-gray-200 hover:border-primary/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
    >
      <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
        <span className="text-2xl">{icon}</span>
      </div>
      <div className="text-4xl md:text-5xl font-black text-primary mb-2">
        {typeof number === 'string' ? number : `${count}+`}
      </div>
      <p className="text-gray-400 font-semibold">{label}</p>
    </div>
  )
}

export default function Stats() {
  return (
    <section className="py-20 bg-gradient-to-br from-background-dark via-white to-background">
      <div className="container-max">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-bold text-primary">📊 Proven Results</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-primary via-yellow-400 to-primary bg-clip-text text-transparent drop-shadow-lg">
            Numbers That Speak Volumes
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Our track record of excellence speaks for itself. These metrics represent our commitment to delivering world-class service.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <StatCard icon="👥" number={1000} label="Active Riders" />
          <StatCard icon="🏢" number={5} label="Partner Companies" />
          <StatCard icon="⏱️" number={99} label="On-Time Delivery %" />
          <StatCard icon="🎖️" number="24/7" label="Support Available (24/7)" />
          <StatCard icon="🗺️" number={5} label="Cities Covered" />
          <StatCard icon="⚡" number={15} label="Avg Response (min)" />
        </div>

          <div className="text-center text-sm text-gray-600 font-semibold">
          Trusted by industry leaders • 5-star rated service • ISO certified operations
        </div>
      </div>
    </section>
  )
}
