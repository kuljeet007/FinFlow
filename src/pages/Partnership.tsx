import React from 'react'
import { motion } from 'framer-motion'
import { Handshake, Building2, Users, Zap, CheckCircle, ArrowRight } from 'lucide-react'

const Partnership = () => {
  const partnershipTypes = [
    {
      title: 'Technology Partners',
      description: 'Integrate with our APIs and build innovative financial solutions',
      icon: Zap,
      benefits: [
        'Access to FinFlow APIs',
        'Technical support',
        'Co-marketing opportunities',
        'Revenue sharing model'
      ]
    },
    {
      title: 'Business Partners',
      description: 'Expand your business with our financial services',
      icon: Building2,
      benefits: [
        'White-label solutions',
        'Custom integrations',
        'Dedicated support',
        'Flexible pricing'
      ]
    },
    {
      title: 'Channel Partners',
      description: 'Resell our services and earn commissions',
      icon: Users,
      benefits: [
        'Attractive commission rates',
        'Marketing materials',
        'Training programs',
        'Ongoing support'
      ]
    }
  ]

  const successStories = [
    {
      company: 'TechCorp Solutions',
      industry: 'Fintech',
      result: 'Increased user base by 300%',
      description: 'Integrated FinFlow APIs to offer seamless banking services to their customers.'
    },
    {
      company: 'RetailMax',
      industry: 'E-commerce',
      result: 'Reduced payment processing costs by 40%',
      description: 'Partnered with FinFlow to streamline their payment infrastructure.'
    },
    {
      company: 'StartupHub',
      industry: 'Incubator',
      result: 'Launched 50+ fintech startups',
      description: 'Used FinFlow\'s platform to help startups build financial products quickly.'
    }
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
              <Handshake className="w-8 h-8 text-blue-600" />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Partner With Us
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join our ecosystem and build the future of financial services together.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Partnership Types */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="max-w-6xl mx-auto px-6 pb-20"
      >
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Partnership Opportunities</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {partnershipTypes.map((type, index) => (
              <motion.div
                key={type.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow"
              >
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                    <type.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{type.title}</h3>
                  <p className="text-gray-600">{type.description}</p>
                </div>
                
                <ul className="space-y-3 mb-6">
                  {type.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
                
                <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors">
                  Learn More
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Success Stories */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Success Stories</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {successStories.map((story, index) => (
              <motion.div
                key={story.company}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                className="bg-white rounded-2xl shadow-xl p-6"
              >
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">{story.company}</h3>
                  <p className="text-sm text-blue-600 font-medium">{story.industry}</p>
                </div>
                <div className="mb-4">
                  <div className="text-2xl font-bold text-green-600 mb-2">{story.result}</div>
                  <p className="text-gray-600 text-sm">{story.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center text-white"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to Partner With Us?</h2>
          <p className="text-xl mb-6 opacity-90">
            Join hundreds of companies already building with FinFlow
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center">
              Become a Partner
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              Download Partner Kit
            </button>
          </div>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="mt-12 bg-white rounded-2xl shadow-xl p-8 text-center"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Partnership Contact</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">General Partnerships</h4>
              <p className="text-gray-600">partnerships@finflow.com</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Technical Integration</h4>
              <p className="text-gray-600">api@finflow.com</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Business Development</h4>
              <p className="text-gray-600">business@finflow.com</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Partnership
