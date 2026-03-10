'use client'

import Link from 'next/link'

const featuredPosts = [
  {
    slug: 'scaling-delivery-operations-2024',
    title: 'Scaling Delivery Operations in 2024: A Complete Guide',
    excerpt: 'Learn how leading companies are scaling their delivery operations with professional motorbike services.',
    date: 'January 15, 2024',
    author: 'Sarah Chen',
    category: 'Business Strategy',
    image: '📈',
  },
  {
    slug: 'rider-safety-protocols-2024',
    title: 'Advanced Safety Protocols for Professional Riders',
    excerpt: 'Comprehensive overview of our enhanced safety measures, training programs, and insurance coverage.',
    date: 'January 10, 2024',
    author: 'Marcus Rodriguez',
    category: 'Safety',
    image: '🛡️',
  },
  {
    slug: 'urban-logistics-trends-2024',
    title: 'Urban Logistics Trends Shaping the Future',
    excerpt: 'Explore the latest trends in urban logistics and how they\'re transforming delivery services.',
    date: 'January 5, 2024',
    author: 'Dr. Emily Watson',
    category: 'Industry Insights',
    image: '🏙️',
  },
]

export default function Blog() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="container-max">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-bold text-primary">📚 Latest Insights</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-primary via-yellow-400 to-primary bg-clip-text text-transparent drop-shadow-lg">
            Insights, Stories & Industry Updates
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Stay updated with the latest trends in delivery services, rider success stories, and insights from the DelqoExpress team.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredPosts.map((post, idx) => (
            <Link key={idx} href={`/blog/${post.slug}`}>
              <div className="bg-white rounded-xl border border-gray-200 hover:border-primary/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-2 overflow-hidden cursor-pointer h-full flex flex-col">
                <div className="h-40 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center text-6xl">
                  {post.image}
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-bold text-white bg-primary rounded-full px-3 py-1">
                      {post.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2 flex-grow">
                    {post.excerpt}
                  </p>
                  <div className="text-sm text-gray-500">
                    By {post.author} • {post.date}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link href="/blog" className="btn">
            View All Articles
          </Link>
        </div>
      </div>
    </section>
  )
}
