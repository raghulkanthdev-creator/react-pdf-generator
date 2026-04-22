import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const Home = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 3500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-50 bg-dark flex items-center justify-center"
          >
            <div className="text-center">
              {/* Glitch Logo */}
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ 
                  scale: 1, 
                  opacity: 1,
                  x: [0, -2, 2, -2, 2, 0],
                }}
                transition={{ 
                  duration: 0.8,
                  x: {
                    repeat: Infinity,
                    repeatDelay: 0.5,
                    times: [0, 0.2, 0.4, 0.6, 0.8, 1],
                    duration: 0.3
                  }
                }}
                className="mb-8"
              >
                <h1 className="text-7xl md:text-9xl font-black gradient-text tracking-tighter">
                  GC
                </h1>
              </motion.div>

              {/* Particle waves */}
              <div className="flex gap-2 justify-center mb-8">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ 
                      height: [0, Math.random() * 60 + 20, 0],
                      opacity: [0, 0.8, 0]
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.1,
                      ease: "easeInOut"
                    }}
                    className="w-1 bg-gradient-to-t from-purple to-teal rounded-full"
                  />
                ))}
              </div>

              {/* Loading text */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-gray-500 text-sm tracking-widest uppercase"
              >
                Loading Excellence
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={!loading ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="text-center px-6 max-w-5xl mx-auto"
      >
        {/* Tagline */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={!loading ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight"
        >
          <span className="gradient-text">If it's boring,</span>
          <br />
          <span className="text-white">it's not us</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={!loading ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-xl md:text-2xl text-gray-400 font-light tracking-wide mb-12"
        >
          Digital Excellence. <span className="gradient-text font-medium">Unleashed.</span>
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={!loading ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <motion.button
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 0 40px rgba(139, 92, 246, 0.4)'
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/packages')}
            className="relative px-10 py-4 bg-gradient-to-r from-purple to-teal rounded-full font-semibold text-lg tracking-wide overflow-hidden group"
          >
            <span className="relative z-10">Explore Packages</span>
            <div className="absolute inset-0 bg-gradient-to-r from-teal to-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>
        </motion.div>

        {/* Floating decorative elements */}
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute -top-20 -right-20 w-64 h-64 border border-purple/20 rounded-full pointer-events-none"
        />
        <motion.div
          animate={{ 
            rotate: -360,
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            rotate: { duration: 25, repeat: Infinity, ease: "linear" },
            scale: { duration: 5, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute -bottom-32 -left-32 w-96 h-96 border border-teal/20 rounded-full pointer-events-none"
        />
      </motion.div>
    </div>
  )
}

export default Home
