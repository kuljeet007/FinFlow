import React from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, CreditCard, Smartphone, Shield, TrendingUp, Clock, Users } from 'lucide-react'
import { Link } from 'react-router-dom'

const Services = () => {
  const services = [
    {
      icon: CreditCard,
      title: "Digital Banking",
      description: "Complete digital banking solutions with instant account opening and virtual cards",
      features: ["Instant account opening", "Virtual debit cards", "Mobile banking app", "Real-time transactions"]
    },
    {
      icon: TrendingUp,
      title: "Investment Services",
      description: "Smart investment solutions with AI-powered recommendations and portfolio management",
      features: ["AI investment advisor", "Portfolio tracking", "Risk assessment", "Automated investing"]
    },
    {
      icon: Shield,
      title: "Security Solutions",
      description: "Advanced security features to protect your financial data and transactions",
      features: ["Biometric authentication", "Fraud detection", "Encrypted transactions", "24/7 monitoring"]
    },
    {
      icon: Clock,
      title: "Instant Loans",
      description: "Quick loan approval and disbursement with competitive interest rates",
      features: ["Instant approval", "Competitive rates", "Flexible repayment", "No hidden charges"]
    },
    {
      icon: Smartphone,
      title: "Mobile Payments",
      description: "Seamless mobile payment solutions for all your daily transactions",
      features: ["QR code payments", "Contactless payments", "Bill payments", "Money transfers"]
    },
    {
      icon: Users,
      title: "Business Banking",
      description: "Comprehensive banking solutions for businesses of all sizes",
      features: ["Business accounts", "Merchant services", "Payroll management", "Business loans"]
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Home
            </Link>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Our <span className="text-gradient">Services</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive financial solutions designed to meet all your banking needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mb-6">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              Join millions of users who trust FinFlow for their financial needs
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 px-8 py-4 rounded-full text-xl font-semibold shadow-xl hover:shadow-2xl transition-all"
            >
              Get Started Today
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Services
