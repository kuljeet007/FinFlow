import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Download, Smartphone, CreditCard, Shield, CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

const AdditionalSections = () => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "60%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0])
  const benefits = [
    {
      icon: Download,
      title: "Download the slice app",
      description: "Get started in minutes with our mobile-first approach",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Smartphone,
      title: "Mobile-first banking",
      description: "Bank on the go with our intuitive mobile app",
      color: "from-green-500 to-green-600"
    },
    {
      icon: CreditCard,
      title: "Virtual card instantly",
      description: "Get your virtual card immediately after account opening",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Shield,
      title: "Bank-grade security",
      description: "Your money is protected with enterprise-grade security",
      color: "from-pink-500 to-pink-600"
    }
  ]

  const steps = [
    {
      step: "1",
      title: "Download the app",
      description: "Get the slice app from Play Store or App Store"
    },
    {
      step: "2", 
      title: "Complete KYC",
      description: "Verify your identity with minimal documents"
    },
    {
      step: "3",
      title: "Start banking",
      description: "Begin your journey with transparent banking"
    }
  ]

  return (
    <>
      {/* Benefits Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Parallax Background */}
        <motion.div 
          style={{ y }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-blue-50 via-gray-50 to-white"></div>
          <div className="absolute top-20 left-20 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"></div>
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why choose FinFlow?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience banking that puts you first with transparent fees, 
              instant services, and customer support that actually helps.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-16 h-16 bg-gradient-to-r ${benefit.color} rounded-xl flex items-center justify-center mb-6 mx-auto`}
                >
                  <benefit.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Parallax Background */}
        <motion.div 
          style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "40%"]) }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white via-blue-50 to-white"></div>
          <div className="absolute top-10 left-10 w-72 h-72 bg-green-200/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl"></div>
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              How it works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Getting started with FinFlow is simple and straightforward. 
              No hidden fees, no complicated processes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <span className="text-3xl font-bold text-white">{step.step}</span>
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden bg-gradient-to-b from-blue-600 via-purple-600 to-blue-800">
        {/* Parallax Background */}
        <motion.div 
          style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "50%"]) }}
          className="absolute inset-0"
        >
          <div className="absolute top-10 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to experience better banking?
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              Join millions of users who have made the switch to transparent, 
              customer-first banking with FinFlow.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 px-8 py-4 rounded-full text-xl font-semibold shadow-xl hover:shadow-2xl transition-all inline-flex items-center space-x-3"
            >
              <Link to="/contact" className="flex items-center space-x-3">
                <span>Get FinFlow now</span>
                <CheckCircle className="w-6 h-6" />
              </Link>
            </motion.button>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default AdditionalSections
