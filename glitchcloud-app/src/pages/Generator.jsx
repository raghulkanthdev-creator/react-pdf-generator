import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

const packages = [
  { name: 'Visibility Plan', price: '₹22,000', features: ['4 Reels + 4 Posters', 'Story Hooks', 'Growth Report'] },
  { name: 'Expansion Plan', price: '₹28,000', features: ['6 Reels + 6 Posters', 'Story Strategy', 'Competitor Monitoring', 'Ad Setup'] },
  { name: 'Domination Plan', price: '₹35,000', features: ['8 Reels + 6 Posters', '2 Cinematic Reels', 'Story Domination', 'Competitor Analysis', 'Ad Optimization'] },
]

const Generator = () => {
  const [formData, setFormData] = useState({
    clientName: '',
    packageType: packages[0].name,
    duration: '1 month',
    price: '₹22,000',
    notes: '',
  })
  const previewRef = useRef(null)

  const handlePackageChange = (e) => {
    const pkg = packages.find(p => p.name === e.target.value)
    setFormData({
      ...formData,
      packageType: pkg.name,
      price: pkg.price,
    })
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const generatePDF = async () => {
    const element = previewRef.current
    if (!element) return

    try {
      const canvas = await html2canvas(element, { 
        scale: 2,
        useCORS: true,
        backgroundColor: '#111111'
      })
      
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      })

      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = pdf.internal.pageSize.getHeight()
      
      // Add watermark
      pdf.setTextColor(200, 200, 200, 5)
      pdf.setFontSize(120)
      pdf.text('G', pdfWidth / 2, pdfHeight / 2, { align: 'center', angle: -15 })

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
      pdf.save(`GlitchCloud_Package_${formData.clientName.replace(/\s+/g, '_') || 'Client'}.pdf`)
    } catch (error) {
      console.error('PDF generation error:', error)
    }
  }

  const selectedPkg = packages.find(p => p.name === formData.packageType)

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-black mb-4">
            Package <span className="gradient-text">Generator</span>
          </h1>
          <p className="text-gray-400">Create professional PDF proposals for your clients</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass rounded-2xl p-8 border border-white/10">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Client Name</label>
                  <input
                    type="text"
                    name="clientName"
                    value={formData.clientName}
                    onChange={handleChange}
                    placeholder="Enter client name"
                    className="w-full bg-card border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Package Type</label>
                  <select
                    name="packageType"
                    value={formData.packageType}
                    onChange={handlePackageChange}
                    className="w-full bg-card border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple transition-colors"
                  >
                    {packages.map(pkg => (
                      <option key={pkg.name} value={pkg.name}>{pkg.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Duration</label>
                  <input
                    type="text"
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    placeholder="e.g., 1 month, 3 months"
                    className="w-full bg-card border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Price</label>
                  <input
                    type="text"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    className="w-full bg-card border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Notes</label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Additional notes or terms..."
                    rows={4}
                    className="w-full bg-card border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple transition-colors resize-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(139, 92, 246, 0.4)' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={generatePDF}
                  className="w-full py-4 bg-gradient-to-r from-purple to-teal rounded-lg font-semibold text-lg"
                >
                  Download PDF
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Preview Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="sticky top-32">
              <p className="text-sm text-gray-500 mb-4 text-center">Live Preview</p>
              <div 
                ref={previewRef}
                className="bg-card rounded-xl overflow-hidden border border-white/10 soft-shadow relative"
                style={{ transform: 'scale(0.9)', transformOrigin: 'top center' }}
              >
                {/* Watermark */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                  <span className="text-[200px] font-black text-white/5 rotate-12 select-none">G</span>
                </div>

                <div className="relative z-10 p-8">
                  {/* Header */}
                  <div className="text-center mb-8 pb-6 border-b border-white/10">
                    <h2 className="text-3xl font-black gradient-text mb-1">GlitchCloud</h2>
                    <p className="text-xs text-gray-500 uppercase tracking-widest">If it's boring, it's not us</p>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-center mb-6">SERVICE AGREEMENT</h3>

                  {/* Client Details */}
                  <div className="mb-6 space-y-2">
                    <p className="text-sm"><span className="text-gray-500">Client:</span> <span className="text-white font-medium">{formData.clientName || '---'}</span></p>
                    <p className="text-sm"><span className="text-gray-500">Package:</span> <span className="text-white font-medium">{formData.packageType}</span></p>
                    <p className="text-sm"><span className="text-gray-500">Duration:</span> <span className="text-white font-medium">{formData.duration}</span></p>
                  </div>

                  {/* Package Card */}
                  <div className="bg-dark/50 rounded-lg p-6 mb-6 border border-white/5">
                    <h4 className="font-bold mb-4 gradient-text">{formData.packageType}</h4>
                    <ul className="space-y-2">
                      {selectedPkg?.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                          <svg className="w-4 h-4 text-teal flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price */}
                  <div className="text-center py-6 border-t border-white/10">
                    <p className="text-gray-500 text-sm mb-1">Total Investment</p>
                    <p className="text-4xl font-black gradient-text">{formData.price}</p>
                  </div>

                  {/* Notes */}
                  {formData.notes && (
                    <div className="mt-6 pt-6 border-t border-white/10">
                      <p className="text-sm text-gray-400 whitespace-pre-wrap">{formData.notes}</p>
                    </div>
                  )}

                  {/* Footer */}
                  <div className="mt-8 pt-6 border-t border-white/10 text-center">
                    <p className="text-xs text-gray-600">© 2024 GlitchCloud. All rights reserved.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Generator
