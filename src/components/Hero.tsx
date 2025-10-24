import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'

const Hero = () => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50 via-white to-blue-50"></div>
        
        {/* Realistic Banking Elements */}
        <motion.div
          animate={{ 
            y: [-20, 20, -20],
            rotate: [0, 5, 0]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 left-10 w-40 h-24 bg-white/95 rounded-2xl shadow-xl border border-gray-200 overflow-hidden"
        >
          {/* Realistic Credit Card */}
          <div className="h-full bg-gradient-to-br from-slate-700 to-slate-900 p-4 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div className="w-8 h-5 bg-white/10 rounded-sm"></div>
              <div className="w-6 h-4 bg-white/10 rounded-sm"></div>
            </div>
            <div className="space-y-2">
              <div className="h-2 bg-white/20 rounded w-full"></div>
              <div className="h-2 bg-white/20 rounded w-3/4"></div>
              <div className="flex justify-between items-center">
                <div className="h-2 bg-white/20 rounded w-1/3"></div>
                <div className="w-8 h-6 bg-white/10 rounded-sm"></div>
              </div>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          animate={{ 
            y: [20, -20, 20],
            rotate: [0, -5, 0]
          }}
          transition={{ 
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/3 right-10 w-28 h-28 bg-white/95 rounded-2xl shadow-xl border border-gray-200 overflow-hidden"
        >
          {/* Bank Building with Columns */}
          <div className="w-full h-full bg-gradient-to-b from-blue-600 to-blue-800 rounded-2xl p-3 flex flex-col justify-between">
            <div className="h-2 bg-white/20 rounded w-full"></div>
            <div className="flex justify-between space-x-1">
              <div className="w-3 h-8 bg-white/20 rounded"></div>
              <div className="w-3 h-8 bg-white/20 rounded"></div>
              <div className="w-3 h-8 bg-white/20 rounded"></div>
              <div className="w-3 h-8 bg-white/20 rounded"></div>
            </div>
            <div className="h-2 bg-white/20 rounded w-full"></div>
          </div>
        </motion.div>

        <motion.div
          animate={{ 
            y: [-15, 15, -15],
            x: [-10, 10, -10]
          }}
          transition={{ 
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-1/4 left-1/4 w-24 h-24 bg-white/95 rounded-2xl shadow-xl border border-gray-200 overflow-hidden"
        >
          {/* Stack of Money/Notes */}
          <div className="w-full h-full bg-gradient-to-b from-green-600 to-green-800 rounded-2xl p-2 flex flex-col justify-center">
            <div className="space-y-1">
              <div className="h-3 bg-white/20 rounded w-full"></div>
              <div className="h-3 bg-white/15 rounded w-full"></div>
              <div className="h-3 bg-white/10 rounded w-full"></div>
            </div>
            <div className="mt-2 flex justify-center">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-white/30 rounded-full"></div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Main Content with Parallax */}
      <motion.div 
        style={{ opacity }}
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="space-y-8"
        >
          {/* Logo */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center justify-center space-x-3"
          >
            <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <div className="w-8 h-8 bg-white rounded-lg"></div>
            </div>
            <span className="text-5xl font-bold text-gradient">FinFlow</span>
          </motion.div>
          
          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <h1 className="text-6xl md:text-8xl font-bold text-gray-900 leading-tight">
              The Future of Banking
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="space-y-4"
          >
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-700">
              Simple. Smart. Secure.
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
              Experience banking that works for you
            </p>
          </motion.div>

          {/* Trust Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex items-center justify-center space-x-3 bg-white/90 rounded-full px-6 py-3 shadow-lg mx-auto w-fit"
          >
            <div className="w-5 h-5 bg-green-500 rounded-full"></div>
            <span className="text-gray-700 font-semibold">Trusted by 25mn+ Users</span>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full text-xl font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              <Link to="/services" className="flex items-center space-x-2">
                <span>Get Started</span>
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                </div>
              </Link>
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Additional Parallax Background Elements */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "30%"]) }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-1/2 left-1/3 w-40 h-40 bg-gradient-to-r from-blue-200/20 to-purple-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/3 w-60 h-60 bg-gradient-to-r from-pink-200/20 to-blue-200/20 rounded-full blur-3xl"></div>
      </motion.div>
    </section>
  )
}

export default Hero