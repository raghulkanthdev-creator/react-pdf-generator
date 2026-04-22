import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const packages = [
  {
    id: 1,
    name: 'Visibility Plan',
    subtitle: 'Perfect for emerging brands',
    price: '₹22,000',
    features: [
      '4 Reels + 4 Posters',
      'Story Hooks',
      'Growth Report',
    ],
    gradient: 'from-purple-500 to-purple-600',
  },
  {
    id: 2,
    name: 'Expansion Plan',
    subtitle: 'Scale your presence',
    price: '₹28,000',
    features: [
      '6 Reels + 6 Posters',
      'Story Strategy',
      'Competitor Monitoring',
      'Ad Setup',
    ],
    gradient: 'from-purple-500 to-teal-500',
  },
  {
    id: 3,
    name: 'Domination Plan',
    subtitle: 'Market leadership',
    price: '₹35,000',
    features: [
      '8 Reels + 6 Posters',
      '2 Cinematic Reels',
      'Story Domination',
      'Competitor Analysis',
      'Ad Optimization',
    ],
    gradient: 'from-teal-500 to-teal-600',
  },
]

const PackageCard = ({ pkg, index }) => {
  const [flipped, setFlipped] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.2,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      className="perspective-1000"
      style={{ zIndex: 3 - index }}
    >
      <motion.div
        className="relative w-full h-80 cursor-pointer transform-style-3d"
        animate={{ 
          rotateY: flipped ? 180 : 0,
          y: flipped ? 0 : [0, -10, 0],
        }}
        transition={{ 
          rotateY: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }}
        onClick={() => setFlipped(!flipped)}
      >
        {/* Front of card */}
        <div className="absolute inset-0 backface-hidden">
          <motion.div
            whileHover={{ 
              y: -15,
              boxShadow: '0 20px 60px rgba(139, 92, 246, 0.2), 0 0 40px rgba(20, 184, 166, 0.1)'
            }}
            className="h-full rounded-2xl bg-card border border-white/10 p-8 soft-shadow flex flex-col justify-center items-center text-center backdrop-blur-xl"
          >
            <motion.div
              className={`w-16 h-16 rounded-full bg-gradient-to-br ${pkg.gradient} mb-6 flex items-center justify-center`}
              whileHover={{ scale: 1.1, rotate: 180 }}
              transition={{ duration: 0.4 }}
            >
              <span className="text-2xl font-bold">{pkg.id}</span>
            </motion.div>
            
            <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-purple to-teal bg-clip-text text-transparent">
              {pkg.name}
            </h3>
            <p className="text-gray-500 text-sm">{pkg.subtitle}</p>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 text-xs text-gray-600 uppercase tracking-widest"
            >
              Click to reveal
            </motion.p>
          </motion.div>
        </div>

        {/* Back of card */}
        <div className="absolute inset-0 backface-hidden rotate-y-180">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full rounded-2xl bg-card border border-white/10 p-8 soft-shadow backdrop-blur-xl overflow-hidden relative"
          >
            {/* Gradient accent */}
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${pkg.gradient}`} />
            
            <div className="h-full flex flex-col">
              <h3 className="text-xl font-bold mb-1 bg-gradient-to-r from-purple to-teal bg-clip-text text-transparent">
                {pkg.name}
              </h3>
              
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                className="my-4"
              >
                <span className="text-4xl font-black gradient-text">{pkg.price}</span>
              </motion.div>

              <div className="flex-1 flex flex-col justify-center">
                <ul className="space-y-3">
                  {pkg.features.map((feature, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="flex items-center gap-3 text-sm text-gray-300"
                    >
                      <svg className={`w-5 h-5 text-${pkg.gradient.split('-')[1]}-500 flex-shrink-0`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </div>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={(e) => {
                  e.stopPropagation()
                  // Handle package selection
                }}
                className={`mt-4 w-full py-3 rounded-lg bg-gradient-to-r ${pkg.gradient} font-semibold text-sm`}
              >
                Select Plan
              </motion.button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}

const Packages = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-black mb-4">
            Choose Your <span className="gradient-text">Path</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Three tiers of excellence. Each designed to elevate your brand to new heights.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-6">
          {packages.map((pkg, index) => (
            <PackageCard key={pkg.id} pkg={pkg} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-20"
        >
          <p className="text-gray-500 mb-4">Need a custom solution?</p>
          <a href="/generator" className="gradient-text font-medium hover:underline">
            Create a custom package →
          </a>
        </motion.div>
      </div>
    </div>
  )
}

export default Packages
