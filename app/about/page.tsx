'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useLanguage } from '@/components/LanguageProvider'
import { Target, Award, Heart, Sparkles, Users, TrendingUp } from 'lucide-react'
import Footer from '@/components/Footer'

export default function AboutPage() {
  const { language, t } = useLanguage()

  const visions = [
    { year: '2018', text: t.vision.vision2018, color: 'from-red-500 to-pink-500' },
    { year: '2023', text: t.vision.vision2023, color: 'from-orange-500 to-yellow-500' },
    { year: '2040', text: t.vision.vision2040, color: 'from-blue-500 to-cyan-500' },
  ]

  const principles = [
    t.principles.unity,
    t.principles.reality,
    t.principles.development,
    t.principles.democracy,
    t.principles.people,
    t.principles.law,
  ]

  const values = [
    t.values.transparency,
    t.values.freedom,
    t.values.participation,
    t.values.accountability,
    t.values.dignity,
    t.values.justice,
    t.values.unity,
    t.values.brotherhood,
  ]

  return (
    <main className="min-h-screen">
      {/* Hero Section with Brand Pattern Background */}
      <section className="relative py-20 text-white overflow-hidden">
        {/* Base gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-prosperity-blue via-blue-600 to-prosperity-yellow" />
        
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
            className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-prosperity-yellow/15 rounded-full blur-3xl"
            animate={{ 
              x: [0, -100, 0],
              y: [0, -50, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-blue-400/10 rounded-full blur-3xl"
            animate={{ 
              x: [-50, 50, -50],
              y: [-50, 50, -50],
            }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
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
              {t.nav.about}
            </h1>
            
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

      {/* Party Vision Tree Visualization */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-prosperity-blue/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-prosperity-yellow/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              {language === 'am' ? 'የፓርቲው ራዕይ እና ህልም' : 'Our Vision & Dream'}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {language === 'am'
                ? 'የብልጽግና ፓርቲ ራዕይ እና ግቦች - ለዘላቂ ልማት እና ለዴሞክራሲያዊ አስተዳደር'
                : 'Prosperity Party Vision and Goals - For Sustainable Development and Democratic Governance'}
            </p>
          </motion.div>

          {/* Tree Visualization */}
          <div className="relative">
            {/* Center Hub - Party Dream */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex justify-center mb-16"
            >
              <div className="relative">
                {/* Connecting lines - animated SVG */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ transform: 'scale(1.5)' }}>
                  {/* Left branch line */}
                  <motion.path
                    d="M 400 300 Q 200 300 100 200"
                    stroke="url(#gradient1)"
                    strokeWidth="3"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                  />
                  {/* Right branch line */}
                  <motion.path
                    d="M 400 300 Q 600 300 700 200"
                    stroke="url(#gradient2)"
                    strokeWidth="3"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                  />
                  <defs>
                    <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#1E90FF" />
                      <stop offset="100%" stopColor="#FFD700" />
                    </linearGradient>
                    <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#FFD700" />
                      <stop offset="100%" stopColor="#FF8C00" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Center Image - Party Dream */}
                <div className="relative w-full max-w-2xl mx-auto">
                  <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl bg-white p-4">
                    <Image 
                      src="/dream of party.jpg"
                      alt="Dream of Prosperity Party"
                      fill
                      className="object-contain"
                    />
                  </div>
                  {/* Center badge */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8, type: "spring" }}
                    className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-prosperity-blue to-prosperity-yellow text-white px-8 py-3 rounded-full font-bold shadow-xl"
                  >
                    {language === 'am' ? 'የፓርቲው ህልም' : 'Party Dream'}
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Two-Column Layout: About Party & Vision Timeline */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-24">
              {/* Left Branch - Vision Timeline Image */}
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative"
              >
                {/* Branch connector dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                  className="absolute -top-12 right-0 w-4 h-4 bg-prosperity-blue rounded-full shadow-lg"
                />
                
                {/* Vision Timeline Image - 3D Stacked Boxes */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="relative"
                >
                  {/* Decorative frame */}
                  <div className="absolute -inset-4 bg-gradient-to-br from-prosperity-blue/10 to-prosperity-yellow/10 rounded-3xl blur-xl" />
                  
                  <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-gradient-to-br from-prosperity-blue/20 to-prosperity-yellow/20">
                    <div className="relative h-[500px]">
                      <Image 
                        src="/dream of party.jpg"
                        alt="Vision Timeline - 2040, 2023, 2018"
                        fill
                        className="object-contain p-4"
                      />
                    </div>
                    
                    {/* Bottom label badge */}
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.8 }}
                      className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-prosperity-blue via-prosperity-yellow to-prosperity-orange text-white px-6 py-2 rounded-full font-bold shadow-lg text-sm"
                    >
                      {language === 'am' ? 'ብልጽግናን ይምረቱ!' : 'Let\'s Prosper!'}
                    </motion.div>
                  </div>
                  
                  {/* Floating decorative elements */}
                  <motion.div
                    animate={{ 
                      y: [0, -10, 0],
                      rotate: [0, 5, 0]
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-6 -right-6 w-16 h-16 bg-prosperity-yellow/20 rounded-full blur-xl"
                  />
                  <motion.div
                    animate={{ 
                      y: [0, 10, 0],
                      rotate: [0, -5, 0]
                    }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -bottom-6 -left-6 w-16 h-16 bg-prosperity-blue/20 rounded-full blur-xl"
                  />
                </motion.div>
              </motion.div>

              {/* Right Branch - About Party & Vision Timeline */}
              <motion.div
                initial={{ opacity: 0, x: 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative"
              >
                {/* Branch connector dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                  className="absolute -top-12 left-0 w-4 h-4 bg-prosperity-yellow rounded-full shadow-lg"
                />

                <div className="space-y-8">
                  {/* About Party Image */}
                  <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-prosperity-blue/20">
                    <div className="relative h-[400px]">
                      <Image 
                        src="/about party.jpg"
                        alt="About Prosperity Party"
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-prosperity-blue/80 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <h3 className="text-3xl font-bold mb-2">
                          {language === 'am' ? 'ስለ ፓርቲው' : 'About Party'}
                        </h3>
                        <p className="text-white/90">
                          {language === 'am'
                            ? 'የብልጽግና ፓርቲ መሰረታዊ መርሆዎች እና እሴቶች'
                            : 'Prosperity Party Core Principles and Values'}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Vision Timeline Cards */}
                  <div className="space-y-6">
                    <h3 className="text-3xl font-bold text-center mb-8">
                      {t.vision.title}
                    </h3>
                    
                    {visions.map((vision, index) => (
                      <motion.div
                        key={vision.year}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + index * 0.2 }}
                        className="relative"
                      >
                        {/* Connecting line between steps */}
                        {index < visions.length - 1 && (
                          <div className="absolute left-8 top-full h-6 w-0.5 bg-gradient-to-b from-current to-transparent opacity-30" />
                        )}
                        
                        <div className={`bg-gradient-to-br ${vision.color} rounded-2xl p-6 text-white shadow-xl transform hover:scale-105 transition-transform`}>
                          <div className="flex items-center gap-4">
                            {/* Year badge */}
                            <div className="flex-shrink-0 w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                              <span className="text-2xl font-bold">{vision.year}</span>
                            </div>
                            {/* Vision text */}
                            <div className="flex-1">
                              <p className="text-lg font-medium">{vision.text}</p>
                            </div>
                            {/* Arrow indicator */}
                            <div className="flex-shrink-0">
                              <TrendingUp className="w-8 h-8" />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16">{t.principles.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {principles.map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-lg flex items-center gap-4"
              >
                <Target className="w-8 h-8 text-prosperity-blue flex-shrink-0" />
                <p className="font-medium">{principle}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16">{t.values.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 shadow-lg text-center"
              >
                <Heart className="w-12 h-12 text-prosperity-yellow mx-auto mb-4" />
                <p className="font-medium">{value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  )
}
