'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useLanguage } from './LanguageProvider'
import { ArrowRight, Sparkles, Users, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export default function Hero() {
  const { t } = useLanguage()

  const floatingIcons = [
    { Icon: Sparkles, delay: 0, position: 'top-20 left-10' },
    { Icon: Users, delay: 0.2, position: 'top-40 right-20' },
    { Icon: TrendingUp, delay: 0.4, position: 'bottom-40 left-20' },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Brand pattern background - FULL VISIBILITY */}
      <motion.div 
        className="absolute inset-0 bg-[url('/brand.jpg')] bg-cover bg-center"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
      />
      
      {/* Smart gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
      
      {/* Radial gradient for center focus */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/20 to-black/40" />
      
      {/* Animated floating particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Floating icons */}
      {floatingIcons.map(({ Icon, delay, position }, index) => (
        <motion.div
          key={index}
          className={`absolute ${position} hidden lg:block`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.3, scale: 1 }}
          transition={{ delay, duration: 0.8 }}
        >
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay }}
          >
            <Icon className="w-12 h-12 text-white" />
          </motion.div>
        </motion.div>
      ))}
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Logo with enhanced animation */}
          <div className="flex justify-center mb-8">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1, type: "spring" }}
              className="relative"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-40 h-40 bg-white rounded-full p-3 shadow-2xl flex items-center justify-center relative"
              >
                {/* Glow effect */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-prosperity-yellow to-prosperity-blue opacity-20 blur-xl" />
                <Image 
                  src="/logo.jpg" 
                  alt="Prosperity Party Logo" 
                  width={140} 
                  height={140}
                  className="rounded-full relative z-10"
                  priority
                />
              </motion.div>
              {/* Orbiting ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-4 border-white/30 rounded-full"
                style={{ padding: '10px' }}
              />
            </motion.div>
          </div>

          {/* Title with stagger animation */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white drop-shadow-2xl"
          >
            {t.hero.title}
          </motion.h1>
          
          {/* Subtitle with typewriter effect */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl md:text-2xl lg:text-3xl text-white/95 max-w-4xl mx-auto leading-relaxed font-light"
          >
            {t.hero.subtitle}
          </motion.p>

          {/* Enhanced CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
          >
            <Link 
              href="/about" 
              className="group relative bg-white text-prosperity-blue px-10 py-5 rounded-full font-bold text-lg flex items-center gap-3 hover:shadow-2xl transition-all transform hover:scale-105 overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-prosperity-yellow to-prosperity-blue opacity-0 group-hover:opacity-10 transition-opacity" />
              <span className="relative">{t.hero.cta}</span>
              <ArrowRight className="relative group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/contact" 
              className="group bg-white/10 backdrop-blur-sm border-2 border-white text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white hover:text-prosperity-blue transition-all transform hover:scale-105"
            >
              {t.nav.contact}
            </Link>
          </motion.div>

          {/* Scroll indicator with enhanced animation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex flex-col items-center gap-2"
            >
              <span className="text-white text-sm font-medium">Scroll</span>
              <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
                <motion.div
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="w-1 h-3 bg-white rounded-full mt-2"
                />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
