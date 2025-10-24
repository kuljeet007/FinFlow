import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { TrendingUp, Clock, Shield, X, Check } from 'lucide-react'

const Features = () => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0])
  const features = [
    {
      id: 1,
      title: "Interest earned at 100% RBI repo rate",
      subtitle: "Say Yes to",
      negativeTitle: "Interest earned with asterisks",
      negativeSubtitle: "Say no to",
      description: "Most traditional savings accounts give you just 50% of the RBI repo rate—we give you 100%. No misleading numbers, no fine print. You earn the same flat interest on every rupee you save, whether it's ₹100 or ₹10 lakh.",
      icon: TrendingUp,
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600"
    },
    {
      id: 2,
      title: "Earning interest daily",
      subtitle: "Say Yes to",
      negativeTitle: "Earning interest quarterly",
      negativeSubtitle: "Say no to",
      description: "Don't wait months to see your money grow. Get interest credited daily and watch your money compound, faster—every single day. No delays. No waiting.",
      icon: Clock,
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      iconColor: "text-green-600"
    },
    {
      id: 3,
      title: "Fixed deposit interest up to 7.75% P.A.",
      subtitle: "Say Yes to",
      negativeTitle: "Confusion on investing money",
      negativeSubtitle: "Say no to",
      description: "Earn interest as high as 7.75% p.a. Book and withdraw instantly. Deposits insured up to ₹5 lakhs by DICGC, a subsidiary of the RBI.",
      icon: Shield,
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600"
    }
  ]

  return (
    <section ref={containerRef} id="features" className="py-20 relative overflow-hidden -mt-20 pt-32">
      {/* Parallax Background */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50 via-white to-blue-50"></div>
        <div className="absolute top-20 left-20 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-200/20 rounded-full blur-3xl"></div>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {features.map((feature, index) => (
          <motion.div
            key={feature.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
            className={`mb-32 ${index % 2 === 0 ? '' : 'lg:flex-row-reverse'} lg:flex items-center gap-16`}
          >
            {/* Content */}
            <motion.div 
              style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "20%"]) }}
              className="flex-1 space-y-8"
            >
              {/* Negative Feature */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <div className="flex items-center space-x-3">
                  <X className="w-8 h-8 text-red-500" />
                  <span className="text-lg font-semibold text-gray-600">{feature.negativeSubtitle}</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-gray-800">
                  {feature.negativeTitle}
                </h3>
              </motion.div>

              {/* Positive Feature */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <div className="flex items-center space-x-3">
                  <Check className="w-8 h-8 text-green-500" />
                  <span className="text-lg font-semibold text-gray-600">{feature.subtitle}</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-gradient">
                  {feature.title}
                </h3>
              </motion.div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
                className="text-lg text-gray-600 leading-relaxed"
              >
                {feature.description}
              </motion.p>
            </motion.div>

            {/* Visual Element */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]) }}
              className="flex-1 flex justify-center"
            >
              <div className={`relative w-80 h-80 ${feature.bgColor} rounded-3xl flex items-center justify-center shadow-2xl`}>
                {/* Background Pattern */}
                <div className="absolute inset-0 overflow-hidden rounded-3xl">
                  <motion.div
                    animate={{ 
                      rotate: 360,
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    className="absolute top-10 left-10 w-20 h-20 bg-white/30 rounded-full blur-sm"
                  />
                  <motion.div
                    animate={{ 
                      rotate: -360,
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ 
                      duration: 25,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    className="absolute bottom-10 right-10 w-24 h-24 bg-white/20 rounded-full blur-sm"
                  />
                </div>

                {/* Main Icon */}
                <motion.div
                  animate={{ 
                    y: [-10, 10, -10],
                    rotate: [0, 5, 0]
                  }}
                  transition={{ 
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className={`w-32 h-32 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center shadow-xl`}
                >
                  <feature.icon className={`w-16 h-16 ${feature.iconColor.replace('text-', 'text-white')}`} />
                </motion.div>

                {/* Floating Elements */}
                <motion.div
                  animate={{ 
                    y: [-15, 15, -15],
                    x: [-10, 10, -10]
                  }}
                  transition={{ 
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute top-8 right-8 w-12 h-12 bg-white/80 rounded-full flex items-center justify-center shadow-lg"
                >
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </motion.div>

                <motion.div
                  animate={{ 
                    y: [15, -15, 15],
                    x: [10, -10, 10]
                  }}
                  transition={{ 
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute bottom-8 left-8 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center shadow-lg"
                >
                  <Shield className="w-5 h-5 text-blue-600" />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Features
