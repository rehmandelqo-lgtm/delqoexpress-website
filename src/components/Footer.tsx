import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-700">
      {/* Newsletter section */}
      <div className="bg-gray-800 border-b border-gray-700 py-12">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Get Latest Updates</h3>
              <p className="text-gray-300">Subscribe to our newsletter for industry insights and updates.</p>
            </div>
            <div className="flex gap-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-primary"
              />
              <button className="btn">Subscribe</button>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="py-16">
        <div className="container-max">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-black">
                  D
                </div>
                <span className="text-xl font-black text-white">DelqoExpress</span>
              </div>
              <p className="text-gray-400 text-sm mb-6">World-class delivery service provider supplying professional riders to businesses. Fast, reliable, and trusted by industry leaders.</p>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <span>📞</span>
                  <span>+971 56 515 3360</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>✉️</span>
                  <span>delqoexpress@gmail.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>📍</span>
                  <span>Al Qussais Ind Area 3, Warehouse 11 Street 7a</span>
                </div>
              </div>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-bold text-white mb-6">Company</h4>
              <ul className="space-y-3 text-sm">
                <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                <li><Link href="/about" className="hover:text-primary transition-colors">Our Story</Link></li>
                <li><Link href="/join-rider" className="hover:text-primary transition-colors">Join as Rider</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Careers</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Press</Link></li>
                <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-bold text-white mb-6">Services</h4>
              <ul className="space-y-3 text-sm">
                <li><Link href="/services" className="hover:text-primary transition-colors">Fleet Management</Link></li>
                <li><Link href="/services" className="hover:text-primary transition-colors">Rider Supply</Link></li>
                <li><Link href="/services" className="hover:text-primary transition-colors">Express Delivery</Link></li>
                <li><Link href="/services" className="hover:text-primary transition-colors">Logistics Solutions</Link></li>
                <li><Link href="/services" className="hover:text-primary transition-colors">Enterprise</Link></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-bold text-white mb-6">Legal</h4>
              <ul className="space-y-3 text-sm">
                <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Cookie Policy</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Security</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Compliance</Link></li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
            <div>
              <p>© {currentYear} DelqoExpress. All rights reserved.</p>
              <p className="flex items-center gap-2 text-gray-500 text-xs mt-2">
                <span>⚡</span>
                <span>Powered by Mj Innovations</span>
              </p>
            </div>
            <div className="flex gap-6 mt-6 md:mt-0">
              <Link href="#" className="hover:text-primary transition-colors">Facebook</Link>
              <Link href="#" className="hover:text-primary transition-colors">Twitter</Link>
              <Link href="#" className="hover:text-primary transition-colors">LinkedIn</Link>
              <Link href="#" className="hover:text-primary transition-colors">Instagram</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
