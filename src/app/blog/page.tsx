'use client'

import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { useState } from 'react'

const blogPosts = [
  {
    slug: 'scaling-delivery-operations-2024',
    title: 'Scaling Delivery Operations in 2024: A Complete Guide',
    excerpt: 'Learn how leading companies are scaling their delivery operations with professional motorbike services. Discover strategies, best practices, and key metrics for success.',
    date: 'January 15, 2024',
    author: 'Sarah Chen',
    category: 'Business Strategy',
    image: '📈',
    readTime: '8 min read',
    featured: true,
  },
  {
    slug: 'rider-safety-protocols-2024',
    title: 'Advanced Safety Protocols for Professional Riders',
    excerpt: 'Comprehensive overview of our enhanced safety measures, training programs, and insurance coverage that keeps our riders protected on every delivery.',
    date: 'January 10, 2024',
    author: 'Marcus Rodriguez',
    category: 'Safety',
    image: '🛡️',
    readTime: '6 min read',
  },
  {
    slug: 'urban-logistics-trends-2024',
    title: 'Urban Logistics Trends Shaping the Future',
    excerpt: 'Explore the latest trends in urban logistics, from electric vehicles to AI-powered route optimization, and how they\'re transforming delivery services.',
    date: 'January 5, 2024',
    author: 'Dr. Emily Watson',
    category: 'Industry Insights',
    image: '🏙️',
    readTime: '10 min read',
  },
  {
    slug: 'rider-success-story-james',
    title: 'From Unemployed to Top Performer: James\'s Journey',
    excerpt: 'Meet James, one of our top-performing riders who transformed his career through DelqoExpress. Learn about his journey, challenges, and success.',
    date: 'December 28, 2023',
    author: 'Lisa Park',
    category: 'Success Stories',
    image: '👨‍🚀',
    readTime: '5 min read',
  },
  {
    slug: 'technology-behind-delgoexpress',
    title: 'The Technology Behind DelqoExpress Operations',
    excerpt: 'Dive deep into the technology stack that powers our operations, from real-time tracking to AI-powered dispatch systems and mobile applications.',
    date: 'December 20, 2023',
    author: 'Alex Kumar',
    category: 'Technology',
    image: '💻',
    readTime: '12 min read',
  },
  {
    slug: 'sustainable-delivery-practices',
    title: 'Building Sustainable Delivery Practices',
    excerpt: 'How DelqoExpress is leading the charge in sustainable delivery practices, reducing carbon footprint while maintaining efficiency and reliability.',
    date: 'December 15, 2023',
    author: 'Green Team',
    category: 'Sustainability',
    image: '🌱',
    readTime: '7 min read',
  },
]

const categories = ['All', 'Business Strategy', 'Safety', 'Industry Insights', 'Success Stories', 'Technology', 'Sustainability']

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredPosts = selectedCategory === 'All'
    ? blogPosts
    : blogPosts.filter(post => post.category === selectedCategory)

  const featuredPost = blogPosts.find(post => post.featured)
  const latestPosts = filteredPosts.filter(post => !post.featured)

  return (
    <main className="min-h-screen">
      <Navigation />
      <section className="pt-32 pb-20 bg-gradient-to-br from-white via-gray-50 to-gray-100">
        <div className="container-max">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-primary via-yellow-400 to-primary bg-clip-text text-transparent drop-shadow-lg">
              Insights, Stories & Industry Updates
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Stay updated with the latest trends in delivery services, rider success stories, and insights from the DelqoExpress team.
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Featured Article */}
          {featuredPost && (
            <div className="mb-16">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <span className="text-sm font-bold text-primary">Featured Article</span>
              </div>
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <Link href={`/blog/${featuredPost.slug}`}>
                  <div className="md:flex">
                    <div className="md:w-1/3 p-8 flex items-center justify-center">
                      <span className="text-8xl">{featuredPost.image}</span>
                    </div>
                    <div className="md:w-2/3 p-8">
                      <div className="flex items-center gap-2 mb-4">
                        <span className="text-xs font-bold text-white bg-primary rounded-full px-3 py-1">
                          {featuredPost.category}
                        </span>
                        <span className="text-sm text-gray-500">{featuredPost.readTime}</span>
                      </div>
                      <h2 className="text-3xl font-bold text-foreground mb-4">{featuredPost.title}</h2>
                      <p className="text-gray-600 mb-4">{featuredPost.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                          By {featuredPost.author} • {featuredPost.date}
                        </div>
                        <span className="text-primary font-semibold hover:underline">Read more →</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          )}

          {/* Latest Articles */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-8">Latest Articles</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {latestPosts.map((post, idx) => (
                <Link key={idx} href={`/blog/${post.slug}`}>
                  <div className="bg-white rounded-xl hover:shadow-lg transition-shadow overflow-hidden">
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-4">
                        <span className="text-xs font-bold text-white bg-primary rounded-full px-3 py-1">
                          {post.category}
                        </span>
                        <span className="text-sm text-gray-500">{post.readTime}</span>
                      </div>
                      <div className="text-4xl mb-4">{post.image}</div>
                      <h3 className="text-xl font-bold text-foreground mb-3">{post.title}</h3>
                      <p className="text-gray-600 text-sm mb-4">{post.excerpt}</p>
                      <div className="text-sm text-gray-500">
                        By {post.author} • {post.date}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container-max text-center">
          <h3 className="text-2xl font-bold mb-4">Stay Updated with DelqoExpress</h3>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">
            Get the latest insights on logistics, industry trends, and DelqoExpress updates delivered to your inbox.
          </p>
          <div className="flex gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-primary"
            />
            <button className="btn">Subscribe</button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
