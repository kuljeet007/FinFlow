import React from 'react'
import { motion } from 'framer-motion'
import { Shield, Eye, Lock, Database, UserCheck } from 'lucide-react'

const Privacy = () => {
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
              <Shield className="w-8 h-8 text-blue-600" />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Privacy Policy
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Your privacy is our priority. Learn how we protect and handle your personal information.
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
                <Eye className="w-6 h-6 text-blue-600 mt-1" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">Information We Collect</h2>
                <p className="text-gray-600 leading-relaxed">
                  We collect information you provide directly to us, such as when you create an account, 
                  use our services, or contact us for support. This includes your name, email address, 
                  phone number, and banking information necessary to provide our services.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <Lock className="w-6 h-6 text-green-600 mt-1" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">How We Use Your Information</h2>
                <p className="text-gray-600 leading-relaxed">
                  We use your information to provide, maintain, and improve our services, process transactions, 
                  send you technical notices and support messages, and communicate with you about products, 
                  services, and promotional offers.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <Database className="w-6 h-6 text-purple-600 mt-1" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">Data Security</h2>
                <p className="text-gray-600 leading-relaxed">
                  We implement appropriate security measures to protect your personal information against 
                  unauthorized access, alteration, disclosure, or destruction. We use industry-standard 
                  encryption and security protocols to safeguard your data.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <UserCheck className="w-6 h-6 text-orange-600 mt-1" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">Your Rights</h2>
                <p className="text-gray-600 leading-relaxed">
                  You have the right to access, update, or delete your personal information. You can also 
                  opt out of certain communications from us. Contact us if you have any questions about 
                  your privacy rights or this policy.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 p-6 bg-blue-50 rounded-xl">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Last Updated</h3>
            <p className="text-gray-600">This privacy policy was last updated on December 1, 2024.</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Privacy
