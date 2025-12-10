'use client'
import { motion } from 'framer-motion'
import { useLanguage } from '@/components/LanguageProvider'
import { Mail, Phone, MapPin, Send, Clock, Facebook, Youtube, Instagram } from 'lucide-react'
import { useState } from 'react'
import { socialLinks } from '@/lib/data'

export default function ContactPage() {
  const { t, language } = useLanguage()
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Message sent! We will contact you soon.')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <main className="min-h-screen">
      <section className="relative py-20 text-white overflow-hidden">
        {/* Base gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-prosperity-blue to-prosperity-green" />
        
        {/* Animated brand pattern overlay */}
        <motion.div 
          className="absolute inset-0 bg-[url('/brand.jpg')] bg-repeat opacity-15"
          initial={{ scale: 1, opacity: 0.15 }}
          animate={{ scale: 1.1, opacity: 0.25 }}
          transition={{ 
            duration: 25, 
            repeat: Infinity, 
            repeatType: "reverse",
            ease: "easeInOut" 
          }}
        />
        
        {/* Animated gradient orbs */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-0 left-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl"
            animate={{ 
              x: [0, 100, 0],
              y: [0, 50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-prosperity-green/15 rounded-full blur-3xl"
            animate={{ 
              x: [0, -100, 0],
              y: [0, -50, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Decorative element */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100px" }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="h-1.5 bg-white rounded-full mx-auto"
            />
            
            <h1 className="text-5xl md:text-6xl font-bold drop-shadow-2xl mb-6">
              {t.nav.contact}
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              {language === 'am' 
                ? 'እኛን ያግኙን - ለማንኛውም ጥያቄ እና አስተያየት ዝግጁ ነን'
                : 'Get In Touch - We\'re here for any questions and feedback'}
            </p>
            
            {/* Decorative element */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100px" }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="h-1.5 bg-white rounded-full mx-auto"
            />
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-4xl font-bold mb-2">
                  {language === 'am' ? 'እኛን ያግኙን' : 'Get In Touch'}
                </h2>
                <p className="text-gray-600 text-lg">
                  {language === 'am' 
                    ? 'ለማንኛውም ጥያቄ፣ አስተያየት ወይም ድጋፍ እኛን ያግኙን'
                    : 'Reach out for any questions, feedback, or support'}
                </p>
              </div>
              
              <div className="space-y-6">
                {/* Address Card */}
                <motion.div 
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="flex items-start gap-4 p-6 bg-gradient-to-br from-blue-50 to-white rounded-2xl border border-blue-100 shadow-md hover:shadow-lg transition-all"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-prosperity-blue to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <MapPin className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">
                      {language === 'am' ? 'አድራሻ' : 'Address'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'am' 
                        ? 'የየካ ክ/ከተማ፣ ወረዳ 08\nአዲስ አበባ፣ ኢትዮጵያ'
                        : 'Yeka Sub-City, Woreda 08\nAddis Ababa, Ethiopia'}
                    </p>
                  </div>
                </motion.div>

                {/* Phone Card */}
                <motion.a
                  href="tel:+251913200705"
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="flex items-start gap-4 p-6 bg-gradient-to-br from-green-50 to-white rounded-2xl border border-green-100 shadow-md hover:shadow-lg transition-all"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-prosperity-green to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Phone className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">
                      {language === 'am' ? 'ስልክ' : 'Phone'}
                    </h3>
                    <p className="text-gray-700">+251 913 200 705</p>
                    <p className="text-sm text-gray-500 mt-1">
                      {language === 'am' ? 'ለመደወል ጠቅ ያድርጉ' : 'Click to call'}
                    </p>
                  </div>
                </motion.a>

                {/* Email Card */}
                <motion.a
                  href="mailto:info@yekaworeda08.et"
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="flex items-start gap-4 p-6 bg-gradient-to-br from-yellow-50 to-white rounded-2xl border border-yellow-100 shadow-md hover:shadow-lg transition-all"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-prosperity-yellow to-prosperity-orange rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Mail className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">
                      {language === 'am' ? 'ኢሜይል' : 'Email'}
                    </h3>
                    <p className="text-gray-700">info@yekaworeda08.et</p>
                    <p className="text-sm text-gray-500 mt-1">
                      {language === 'am' ? 'ለመላክ ጠቅ ያድርጉ' : 'Click to email'}
                    </p>
                  </div>
                </motion.a>

                {/* Office Hours Card */}
                <motion.div 
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="flex items-start gap-4 p-6 bg-gradient-to-br from-purple-50 to-white rounded-2xl border border-purple-100 shadow-md hover:shadow-lg transition-all"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Clock className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">
                      {language === 'am' ? 'የስራ ሰዓት' : 'Office Hours'}
                    </h3>
                    <p className="text-gray-700">
                      {language === 'am' 
                        ? 'ሰኞ - አርብ: 8:30 ጠዋት - 5:00 ከሰዓት'
                        : 'Monday - Friday: 8:30 AM - 5:00 PM'}
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Social Media Links */}
              <div className="pt-6">
                <h3 className="font-bold text-lg mb-4">
                  {language === 'am' ? 'በማህበራዊ ሚዲያ ይከተሉን' : 'Follow Us'}
                </h3>
                <div className="flex gap-4">
                  <motion.a
                    href={socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-12 h-12 bg-[#3b5998] rounded-xl flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all"
                  >
                    <Facebook className="w-6 h-6" />
                  </motion.a>
                  <motion.a
                    href={socialLinks.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-12 h-12 bg-[#FF0000] rounded-xl flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all"
                  >
                    <Youtube className="w-6 h-6" />
                  </motion.a>
                  <motion.a
                    href={socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all"
                  >
                    <Instagram className="w-6 h-6" />
                  </motion.a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <form onSubmit={handleSubmit} className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-2xl border border-gray-100">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold mb-2">
                    {language === 'am' ? 'መልዕክት ይላኩ' : 'Send Us a Message'}
                  </h2>
                  <p className="text-gray-600">
                    {language === 'am' 
                      ? 'ቅጹን ይሙሉ እና በቅርቡ እናገኝዎታለን'
                      : 'Fill out the form and we\'ll get back to you soon'}
                  </p>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold mb-2 text-gray-700">
                      {language === 'am' ? 'ስም' : 'Name'}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={language === 'am' ? 'ሙሉ ስምዎን ያስገቡ' : 'Enter your full name'}
                      className="w-full px-4 py-4 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-prosperity-blue focus:border-prosperity-blue transition-all bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-2 text-gray-700">
                      {language === 'am' ? 'ኢሜይል' : 'Email'}
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={language === 'am' ? 'ኢሜይልዎን ያስገቡ' : 'Enter your email address'}
                      className="w-full px-4 py-4 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-prosperity-blue focus:border-prosperity-blue transition-all bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-2 text-gray-700">
                      {language === 'am' ? 'መልዕክት' : 'Message'}
                    </label>
                    <textarea
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={language === 'am' ? 'መልዕክትዎን እዚህ ይፃፉ...' : 'Write your message here...'}
                      className="w-full px-4 py-4 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-prosperity-blue focus:border-prosperity-blue transition-all bg-white resize-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-prosperity-blue to-prosperity-green text-white px-6 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-all"
                  >
                    <Send className="w-5 h-5" />
                    {language === 'am' ? 'መልዕክት ላክ' : 'Send Message'}
                  </motion.button>
                  
                  <p className="text-sm text-gray-500 text-center">
                    {language === 'am' 
                      ? 'በ24 ሰዓት ውስጥ እንመልስልዎታለን'
                      : 'We\'ll respond within 24 hours'}
                  </p>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  )
}
