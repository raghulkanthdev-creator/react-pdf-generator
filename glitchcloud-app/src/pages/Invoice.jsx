import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

const Invoice = () => {
  const [invoiceNum, setInvoiceNum] = useState('INV-001')
  const [formData, setFormData] = useState({
    clientName: '',
    description: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    terms: 'Payment due within 30 days. Thank you for your business!',
  })
  const previewRef = useRef(null)

  useEffect(() => {
    const stored = localStorage.getItem('glitchcloud_invoice_num')
    if (stored) {
      setInvoiceNum(stored)
    }
  }, [])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const incrementInvoiceNum = () => {
    const num = parseInt(invoiceNum.split('-')[1]) + 1
    const newNum = `INV-${String(num).padStart(3, '0')}`
    setInvoiceNum(newNum)
    localStorage.setItem('glitchcloud_invoice_num', newNum)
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
      pdf.setTextColor(20, 184, 166, 5)
      pdf.setFontSize(100)
      pdf.text('INVOICE', pdfWidth / 2, pdfHeight / 2, { align: 'center', angle: -15 })

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
      pdf.save(`GlitchCloud_Invoice_${invoiceNum}.pdf`)
      
      incrementInvoiceNum()
    } catch (error) {
      console.error('PDF generation error:', error)
    }
  }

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
            Invoice <span className="gradient-text">Generator</span>
          </h1>
          <p className="text-gray-400">Create professional invoices with auto-incrementing numbers</p>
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
                  <label className="block text-sm font-medium text-gray-400 mb-2">Invoice Number</label>
                  <input
                    type="text"
                    value={invoiceNum}
                    onChange={(e) => setInvoiceNum(e.target.value)}
                    className="w-full bg-card border border-white/10 rounded-lg px-4 py-3 text-teal font-mono focus:outline-none focus:border-teal transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Client Name</label>
                  <input
                    type="text"
                    name="clientName"
                    value={formData.clientName}
                    onChange={handleChange}
                    placeholder="Enter client name"
                    className="w-full bg-card border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-teal transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Service description..."
                    rows={3}
                    className="w-full bg-card border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-teal transition-colors resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Amount</label>
                    <input
                      type="text"
                      name="amount"
                      value={formData.amount}
                      onChange={handleChange}
                      placeholder="₹0.00"
                      className="w-full bg-card border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-teal transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Date</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full bg-card border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-teal transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Terms & Conditions</label>
                  <textarea
                    name="terms"
                    value={formData.terms}
                    onChange={handleChange}
                    rows={3}
                    className="w-full bg-card border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-teal transition-colors resize-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(20, 184, 166, 0.4)' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={generatePDF}
                  className="w-full py-4 bg-gradient-to-r from-teal to-purple rounded-lg font-semibold text-lg"
                >
                  Download Invoice PDF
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
                  <span className="text-[150px] font-black text-teal/5 -rotate-12 select-none">INVOICE</span>
                </div>

                <div className="relative z-10 p-8">
                  {/* Header */}
                  <div className="flex justify-between items-start mb-8 pb-6 border-b border-white/10">
                    <div>
                      <h2 className="text-3xl font-black gradient-text mb-1">GlitchCloud</h2>
                      <p className="text-xs text-gray-500 uppercase tracking-widest">Digital Excellence. Unleashed.</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Invoice</p>
                      <p className="text-2xl font-bold text-teal">{invoiceNum}</p>
                    </div>
                  </div>

                  {/* Bill To */}
                  <div className="mb-8">
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">Bill To</p>
                    <p className="text-lg font-semibold text-white">{formData.clientName || '---'}</p>
                    <p className="text-sm text-gray-400">{formData.date}</p>
                  </div>

                  {/* Line Items */}
                  <div className="bg-dark/50 rounded-lg p-6 mb-6 border border-white/5">
                    <div className="flex justify-between items-center mb-4 pb-4 border-b border-white/5">
                      <span className="text-sm text-gray-400">Description</span>
                      <span className="text-sm text-gray-400">Amount</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-white">{formData.description || '---'}</p>
                      <p className="text-lg font-bold gradient-text">{formData.amount || '₹0.00'}</p>
                    </div>
                  </div>

                  {/* Total */}
                  <div className="text-right py-6 border-t border-white/10">
                    <p className="text-gray-500 text-sm mb-1">Total Due</p>
                    <p className="text-4xl font-black gradient-text">{formData.amount || '₹0.00'}</p>
                  </div>

                  {/* Terms */}
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">Terms & Conditions</p>
                    <p className="text-sm text-gray-400">{formData.terms}</p>
                  </div>

                  {/* Footer */}
                  <div className="mt-8 pt-6 border-t border-white/10 text-center">
                    <p className="text-xs text-gray-600">© 2024 GlitchCloud. All rights reserved.</p>
                    <p className="text-xs text-gray-700 mt-1">Thank you for your business!</p>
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

export default Invoice
