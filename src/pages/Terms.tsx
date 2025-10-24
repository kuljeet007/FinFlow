import React from 'react'
import { motion } from 'framer-motion'
import { FileText, CheckCircle, AlertCircle, Scale, Users } from 'lucide-react'

const Terms = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="pt-20 pb-16"
      >
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6"
            >
              <FileText className="w-8 h-8 text-blue-600" />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Terms of Service
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Please read these terms carefully before using FinFlow services.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="max-w-4xl mx-auto px-6 pb-20"
      >
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-green-600 mt-1" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">Acceptance of Terms</h2>
                <p className="text-gray-600 leading-relaxed">
                  By accessing and using FinFlow services, you accept and agree to be bound by the terms 
                  and provision of this agreement. If you do not agree to abide by the above, please 
                  do not use this service.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <Users className="w-6 h-6 text-blue-600 mt-1" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">User Responsibilities</h2>
                <p className="text-gray-600 leading-relaxed">
                  You are responsible for maintaining the confidentiality of your account and password. 
                  You agree to accept responsibility for all activities that occur under your account 
                  or password. You must be at least 18 years old to use our services.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <AlertCircle className="w-6 h-6 text-orange-600 mt-1" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">Prohibited Uses</h2>
                <p className="text-gray-600 leading-relaxed">
                  You may not use our service for any unlawful purpose or to solicit others to perform 
                  unlawful acts. You may not violate any international, federal, provincial, or state 
                  regulations, rules, laws, or local ordinances.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <Scale className="w-6 h-6 text-purple-600 mt-1" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">Limitation of Liability</h2>
                <p className="text-gray-600 leading-relaxed">
                  In no event shall FinFlow, nor its directors, employees, partners, agents, suppliers, 
                  or affiliates, be liable for any indirect, incidental, special, consequential, or 
                  punitive damages arising out of your access to or use of our services.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 p-6 bg-blue-50 rounded-xl">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Contact Information</h3>
            <p className="text-gray-600">
              If you have any questions about these Terms of Service, please contact us at 
              <a href="mailto:legal@finflow.com" className="text-blue-600 hover:underline ml-1">
                legal@finflow.com
              </a>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Terms
