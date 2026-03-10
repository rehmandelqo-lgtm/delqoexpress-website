'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
      <nav className="container-max flex items-center justify-between h-20">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="text-xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">DelqoExpress</span>
          </Link>
        </div>

        <div className="hidden lg:flex items-center gap-8">
          <Link href="/" className="font-medium hover:text-primary transition-colors">
            Home
          </Link>
          <Link href="/about" className="font-medium hover:text-primary transition-colors">
            About
          </Link>
          <Link href="/blog" className="font-medium hover:text-primary transition-colors">
            Blog
          </Link>
          <Link href="/contact" className="font-medium hover:text-primary transition-colors">
            Contact
          </Link>
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <Link href="/join-rider" className="btn-ghost text-sm">Join as Rider</Link>
          <Link href="/contact" className="btn text-sm">Get Started</Link>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 hover:bg-gray-100 rounded-lg text-gray-700"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 p-4 space-y-4">
          <Link href="/" className="block font-medium hover:text-primary transition-colors text-gray-700 py-2">
            Home
          </Link>
          <Link href="/about" className="block font-medium hover:text-primary transition-colors text-gray-700 py-2">
            About
          </Link>
          <Link href="/blog" className="block font-medium hover:text-primary transition-colors text-gray-700 py-2">
            Blog
          </Link>
          <Link href="/contact" className="block font-medium hover:text-primary transition-colors text-gray-700 py-2">
            Contact
          </Link>
          <Link href="/join-rider" className="block w-full btn-ghost py-2 text-center">Join as Rider</Link>
          <Link href="/contact" className="block w-full btn py-2 text-center">Get Started</Link>
        </div>
      )}
    </header>
  )
}
