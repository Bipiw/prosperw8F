'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useLanguage } from './LanguageProvider'
import { executives } from '@/lib/data'
import { Facebook } from 'lucide-react'

export default function ExecutivesSection() {
  const { language, t } = useLanguage()

  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-2 sm:px-3 lg:px-4">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          {t.executives.title}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {executives.map((exec, index) => (
            <motion.div
              key={exec.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group"
            >
              <div className="relative h-64 bg-gradient-to-br from-prosperity-blue to-prosperity-yellow flex items-center justify-center overflow-hidden">
                <Image 
                  src={exec.image} 
                  alt={language === 'am' ? exec.name : exec.nameEn}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">
                  {language === 'am' ? exec.name : exec.nameEn}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  {language === 'am' ? exec.position : exec.positionEn}
                </p>
                
                {exec.facebook && (
                  <a
                    href={exec.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-prosperity-blue hover:text-blue-600 transition"
                  >
                    <Facebook className="w-5 h-5" />
                    <span className="text-sm">Facebook</span>
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
