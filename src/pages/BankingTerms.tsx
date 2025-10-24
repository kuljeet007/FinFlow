import React from 'react'
import { motion } from 'framer-motion'
import { Building2, CreditCard, Calculator, Clock, DollarSign } from 'lucide-react'

const BankingTerms = () => {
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
              <Building2 className="w-8 h-8 text-blue-600" />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Banking Terms & Conditions
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Important terms and conditions for your FinFlow banking services.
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
                <CreditCard className="w-6 h-6 text-blue-600 mt-1" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">Account Opening</h2>
                <p className="text-gray-600 leading-relaxed">
                  To open a FinFlow account, you must provide valid identification documents, proof of address, 
                  and meet our KYC requirements. We reserve the right to verify all information provided 
                  and may request additional documentation.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <DollarSign className="w-6 h-6 text-green-600 mt-1" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">Interest Rates</h2>
                <p className="text-gray-600 leading-relaxed">
                  Interest rates are subject to change based on RBI guidelines and market conditions. 
                  Current rates are available on our website and mobile app. Interest is calculated 
                  daily and credited monthly to your account.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <Calculator className="w-6 h-6 text-purple-600 mt-1" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">Fees & Charges</h2>
                <p className="text-gray-600 leading-relaxed">
                  We may charge fees for certain services including but not limited to account maintenance, 
                  transaction fees, and penalty charges. All fees are clearly disclosed in our fee schedule 
                  available on our website.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <Clock className="w-6 h-6 text-orange-600 mt-1" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">Transaction Limits</h2>
                <p className="text-gray-600 leading-relaxed">
                  Daily and monthly transaction limits apply to all accounts. These limits are set based 
                  on your account type and verification level. You can request limit increases through 
                  our mobile app or by contacting customer service.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 p-6 bg-blue-50 rounded-xl">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Important Notice</h3>
            <p className="text-gray-600">
              These terms are subject to change. We will notify you of any significant changes through 
              email, SMS, or our mobile app. Continued use of our services constitutes acceptance of 
              the updated terms.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default BankingTerms
