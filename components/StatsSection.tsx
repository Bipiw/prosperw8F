'use client'
import { motion } from 'framer-motion'
import { useLanguage } from './LanguageProvider'
import { Users, UserCheck, Home } from 'lucide-react'
import { memberStats } from '@/lib/data'

export default function StatsSection() {
  const { t } = useLanguage()

  const stats = [
    { label: t.stats.totalMembers, value: memberStats.total, icon: Users, color: 'from-blue-500 to-blue-600' },
    { label: t.stats.men, value: memberStats.men, icon: UserCheck, color: 'from-green-500 to-green-600' },
    { label: t.stats.women, value: memberStats.women, icon: UserCheck, color: 'from-pink-500 to-pink-600' },
    { label: t.stats.families, value: memberStats.families, icon: Home, color: 'from-orange-500 to-orange-600' },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-shadow"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">
                {stat.value.toLocaleString()}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
