import React from 'react'
import { motion } from 'framer-motion'
import { CreditCard, Mail, Phone, MapPin, ExternalLink, Shield, Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react'
import { Link } from 'react-router-dom'

const Footer = () => {
  const legalLinks = [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Customer Service', href: '/contact' },
    { name: 'Banking Terms', href: '/banking-terms' },
    { name: 'Pricing', href: '/pricing' }
  ]

  const companyLinks = [
    { name: 'Careers', href: '/careers' },
    { name: 'Help Center', href: '/help' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'Blog', href: '/blog' },
    { name: 'Partnership', href: '/partnership' }
  ]

  const productLinks = [
    { name: 'Personal Banking', href: '/services' },
    { name: 'Business Banking', href: '/services' },
    { name: 'Loans & Credit', href: '/services' },
    { name: 'Mobile App', href: '/services' },
    { name: 'Online Banking', href: '/services' }
  ]

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com/finflow' },
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/finflow' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/company/finflow' },
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/finflow' },
    { name: 'YouTube', icon: Youtube, href: 'https://youtube.com/finflow' }
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
                <span className="text-3xl font-bold">FinFlow</span>
              </div>
              
              <p className="text-gray-300 leading-relaxed">
                FinFlow Digital Banking Solutions Ltd.
                <br />
                Revolutionizing banking with AI-powered financial services.
              </p>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-gray-300">
                  <MapPin className="w-5 h-5" />
                  <span className="text-sm">
                    FinFlow Tower, Bandra Kurla Complex,
                    <br />
                    Mumbai, Maharashtra 400051, India
                  </span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <span className="text-sm">CIN: U65100MH2020PLC123456</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <span className="text-sm">RBI License: 123456789</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Legal Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-xl font-semibold">Legal & Compliance</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {legalLinks.map((link, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 5 }}
                    className="text-gray-300 hover:text-white transition-colors text-sm flex items-center space-x-2"
                  >
                    <Link to={link.href} className="flex items-center space-x-2">
                      <span>{link.name}</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Company Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-xl font-semibold">Company</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {companyLinks.map((link, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 5 }}
                    className="text-gray-300 hover:text-white transition-colors text-sm flex items-center space-x-2"
                  >
                    <Link to={link.href} className="flex items-center space-x-2">
                      <span>{link.name}</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Product Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-xl font-semibold">Products & Services</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {productLinks.map((link, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 5 }}
                    className="text-gray-300 hover:text-white transition-colors text-sm flex items-center space-x-2"
                  >
                    <Link to={link.href} className="flex items-center space-x-2">
                      <span>{link.name}</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 py-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-6">
              <motion.a
                href="tel:+918000123456"
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>+91 8000 123 456</span>
              </motion.a>
              
              <motion.a
                href="mailto:support@finflow.com"
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>support@finflow.com</span>
              </motion.a>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-gray-300">
                <Shield className="w-5 h-5" />
                <span className="text-sm">256 Bit SSL Security</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <span className="text-sm">PCI DSS Compliant</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <span className="text-sm">ISO 27001 Certified</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 py-6"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2024 FinFlow Digital Banking Solutions Ltd. All Rights Reserved.
              <br />
              Licensed by Reserve Bank of India | Member of DICGC | SEBI Registered
            </p>
            
            <div className="flex items-center space-x-4">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center"
              >
                <CreditCard className="w-4 h-4 text-white" />
              </motion.div>
              <span className="text-gray-400 text-sm">Made with ❤️ in India</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer