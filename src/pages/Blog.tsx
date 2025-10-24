import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, User, ArrowRight, TrendingUp, Shield, Smartphone } from 'lucide-react'

const Blog = () => {
  const blogPosts = [
    {
      title: 'The Future of Digital Banking in India',
      excerpt: 'Exploring how technology is transforming the banking landscape and what it means for customers.',
      author: 'Rajesh Kumar',
      date: 'Dec 15, 2024',
      category: 'Technology',
      readTime: '5 min read',
      image: 'bg-gradient-to-br from-blue-500 to-purple-600'
    },
    {
      title: '5 Tips for Better Financial Planning',
      excerpt: 'Simple strategies to help you manage your money more effectively and achieve your financial goals.',
      author: 'Priya Sharma',
      date: 'Dec 12, 2024',
      category: 'Finance',
      readTime: '3 min read',
      image: 'bg-gradient-to-br from-green-500 to-blue-600'
    },
    {
      title: 'Understanding RBI Guidelines for Digital Banking',
      excerpt: 'A comprehensive guide to the latest RBI regulations and how they impact digital banking services.',
      author: 'Amit Patel',
      date: 'Dec 10, 2024',
      category: 'Regulations',
      readTime: '7 min read',
      image: 'bg-gradient-to-br from-purple-500 to-pink-600'
    },
    {
      title: 'Mobile Banking Security: Best Practices',
      excerpt: 'Learn how to keep your mobile banking secure with these essential security tips and practices.',
      author: 'Sneha Gupta',
      date: 'Dec 8, 2024',
      category: 'Security',
      readTime: '4 min read',
      image: 'bg-gradient-to-br from-orange-500 to-red-600'
    },
    {
      title: 'FinFlow App Update: New Features Released',
      excerpt: 'Discover the latest features and improvements in our mobile banking app that make banking easier.',
      author: 'FinFlow Team',
      date: 'Dec 5, 2024',
      category: 'Product',
      readTime: '2 min read',
      image: 'bg-gradient-to-br from-teal-500 to-blue-600'
    },
    {
      title: 'Investment Strategies for Young Professionals',
      excerpt: 'Smart investment approaches tailored for young professionals starting their financial journey.',
      author: 'Vikram Singh',
      date: 'Dec 3, 2024',
      category: 'Investment',
      readTime: '6 min read',
      image: 'bg-gradient-to-br from-indigo-500 to-purple-600'
    }
  ]

  const categories = [
    { name: 'All', count: 6, icon: TrendingUp },
    { name: 'Technology', count: 1, icon: Smartphone },
    { name: 'Finance', count: 1, icon: TrendingUp },
    { name: 'Security', count: 1, icon: Shield },
    { name: 'Product', count: 1, icon: Smartphone },
    { name: 'Investment', count: 1, icon: TrendingUp }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="pt-20 pb-16"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6"
            >
              <TrendingUp className="w-8 h-8 text-blue-600" />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              FinFlow Blog
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Stay updated with the latest insights on banking, finance, and technology.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="max-w-6xl mx-auto px-6 pb-8"
      >
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((category, index) => (
            <motion.button
              key={category.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all ${
                category.name === 'All'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              <category.icon className="w-4 h-4" />
              <span>{category.name}</span>
              <span className="text-xs opacity-75">({category.count})</span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Blog Posts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="max-w-6xl mx-auto px-6 pb-20"
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow"
            >
              <div className={`h-48 ${post.image} flex items-center justify-center`}>
                <div className="text-white text-center">
                  <div className="text-2xl font-bold mb-2">{post.category}</div>
                  <div className="text-sm opacity-90">Featured Article</div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span className="mr-4">{post.date}</span>
                  <User className="w-4 h-4 mr-2" />
                  <span>{post.author}</span>
                </div>
                
                <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {post.title}
                </h2>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{post.readTime}</span>
                  <button className="flex items-center text-blue-600 hover:text-blue-700 font-semibold">
                    Read More
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-16 bg-white rounded-2xl shadow-xl p-8 text-center"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Stay Updated</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Subscribe to our newsletter and never miss the latest insights on banking and finance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors">
              Subscribe
            </button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Blog
