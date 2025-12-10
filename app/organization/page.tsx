'use client'
import { motion } from 'framer-motion'
import { useLanguage } from '@/components/LanguageProvider'
import { Users, TrendingUp, Award, Building2, Home, School } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { memberStats } from '@/lib/data'
import LeaderProfile from '@/components/LeaderProfile'

export default function OrganizationPage() {
  const { t, language } = useLanguage()

  const data = [
    { name: 'Men', value: memberStats.men },
    { name: 'Women', value: memberStats.women },
    { name: 'Families', value: memberStats.families },
  ]

  return (
    <main className="min-h-screen">
      <section className="relative py-20 text-white overflow-hidden">
        {/* Base gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-prosperity-green to-prosperity-blue" />
        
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
          <motion.div
            className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-cyan-400/10 rounded-full blur-3xl"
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
              {t.nav.organization}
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

      {/* Leader Profile - Organization Head */}
      <LeaderProfile
        name={t.leaders.organization.name}
        title={t.leaders.organization.title}
        image="/executives/chaltu.jpg"
        phone={t.leaders.organization.phone}
        stats={[
          {
            label: language === 'am' ? 'ጠቅላላ አባላት' : 'Total Members',
            value: '6,971',
            icon: Users
          },
          {
            label: language === 'am' ? 'ብልጽግና ህብረት' : 'Prosperity Union',
            value: '33',
            icon: Building2
          },
          {
            label: language === 'am' ? 'ብልጽግና ቤተሰብ' : 'Prosperity Family',
            value: '200',
            icon: Home
          },
          {
            label: language === 'am' ? 'ተቋማት' : 'Institutions',
            value: '5',
            icon: School
          }
        ]}
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-8 text-white shadow-xl text-center"
            >
              <Users className="w-16 h-16 mx-auto mb-4" />
              <div className="text-5xl font-bold mb-2">{memberStats.total.toLocaleString()}</div>
              <div className="text-blue-100 text-xl">{t.stats.totalMembers}</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-8 text-white shadow-xl text-center"
            >
              <TrendingUp className="w-16 h-16 mx-auto mb-4" />
              <div className="text-5xl font-bold mb-2">{memberStats.men.toLocaleString()}</div>
              <div className="text-green-100 text-xl">{t.stats.men}</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl p-8 text-white shadow-xl text-center"
            >
              <Users className="w-16 h-16 mx-auto mb-4" />
              <div className="text-5xl font-bold mb-2">{memberStats.women.toLocaleString()}</div>
              <div className="text-pink-100 text-xl">{t.stats.women}</div>
            </motion.div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-center mb-8">Organization Statistics</h3>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#1E90FF" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </main>
  )
}
