import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import Stats from '@/components/Stats'

export const metadata = {
  title: 'About Us - DelqoExpress',
  description: 'Learn more about DelqoExpress and our mission to provide premium delivery services.',
}

export default function About() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero + stats */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container-max text-center">
          <h1 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent drop-shadow-lg">
            About DelqoExpress
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
            We're committed to revolutionizing the delivery industry with professional, reliable, and scalable solutions.
          </p>
        </div>
      </section>

      <Stats />

      {/* Our story */}
      <section className="py-20 bg-gray-50">
        <div className="container-max grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-6 drop-shadow-lg">Our Story</h2>
            <p className="text-gray-600 mb-4">
              DelqoExpress was born from a simple observation: businesses needed reliable,
              professional delivery services, but the market was fragmented and inconsistent.
              Traditional delivery services couldnt scale, and individual riders lacked the
              infrastructure to serve enterprise clients.
            </p>
            <p className="text-gray-600 mb-4">
              We saw an opportunity to create something different. By building a network of vetted,
              trained, and insured professional riders, we could offer businesses the reliability they
              needed while providing riders with stable, well-paying opportunities.
            </p>
            <p className="text-gray-600">
              Today, were proud to serve over 5+ partner companies across 7+ major cities, with a
              fleet of 1000+ active riders who share our commitment to excellence and reliability.
            </p>
          </div>
          <div>
            <img
              src="https://source.unsplash.com/featured/?delivery,team"
              alt="DelqoExpress professional team"
              className="rounded-xl shadow-lg w-full"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container-max grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4 drop-shadow">Our Mission</h3>
            <p className="text-gray-700">
              To provide businesses with reliable, scalable delivery services while creating
              meaningful employment opportunities for professional riders. We bridge the gap
              between demand and supply with technology, training, and trust.
            </p>
          </div>
          <div>
            <h3 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4 drop-shadow">Our Vision</h3>
            <p className="text-gray-700">
              To become the global standard for professional delivery services, enabling businesses
              worldwide to scale their operations with confidence while empowering riders with
              sustainable careers.
            </p>
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="py-20 bg-white">
        <div className="container-max text-center mb-12">
          <h2 className="text-4xl font-black bg-gradient-to-r from-primary via-yellow-400 to-primary bg-clip-text text-transparent drop-shadow-lg">Our Core Values</h2>
          <p className="text-gray-700 max-w-2xl mx-auto mt-4">
            These principles guide every decision we make and every service we deliver.
          </p>
        </div>
        <div className="container-max grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="p-6 bg-slate-700 rounded-xl border border-primary/20 hover:border-primary/50 shadow hover:shadow-lg transition">
            <div className="text-4xl mb-4">🛡️</div>
            <h4 className="font-semibold text-white mb-2">Reliability</h4>
            <p className="text-gray-300">
              Every rider is vetted, trained, and insured. We deliver on our promises, every single
              time.
            </p>
          </div>
          <div className="p-6 bg-slate-700 rounded-xl border border-primary/20 hover:border-primary/50 shadow hover:shadow-lg transition">
            <div className="text-4xl mb-4">⚡</div>
            <h4 className="font-semibold text-white mb-2">Speed</h4>
            <p className="text-gray-300">
              Fast deployment, quick response times, and efficient service delivery across all
              operations.
            </p>
          </div>
          <div className="p-6 bg-slate-700 rounded-xl border border-primary/20 hover:border-primary/50 shadow hover:shadow-lg transition">
            <div className="text-4xl mb-4">🤝</div>
            <h4 className="font-semibold text-white mb-2">Partnership</h4>
            <p className="text-gray-300">
              We work as an extension of your team, understanding your business needs and adapting
              accordingly.
            </p>
          </div>
          <div className="p-6 bg-slate-700 rounded-xl border border-primary/20 hover:border-primary/50 shadow hover:shadow-lg transition">
            <div className="text-4xl mb-4">📈</div>
            <h4 className="font-semibold text-white mb-2">Scale</h4>
            <p className="text-gray-300">
              From startups to enterprises, we scale our services to match your growth and expansion
              needs.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
