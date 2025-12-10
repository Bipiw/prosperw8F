'use client'
import { motion } from 'framer-motion'
import { useLanguage } from './LanguageProvider'
import { socialMediaStats } from '@/lib/data'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function SocialMediaSection() {
  const { t } = useLanguage()

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          {t.social.title}
        </motion.h2>

        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={socialMediaStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="platform" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="followers" fill="#1E90FF" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  )
}
