'use client'
import { motion } from 'framer-motion'
import { useLanguage } from '@/components/LanguageProvider'
import { Users, TrendingUp, Award, Building2, Home } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import Link from 'next/link'
import LeaderProfile from '@/components/LeaderProfile'

export default function PoliticalPage() {
  const { t, language } = useLanguage()

  const data = [
    { name: language === 'am' ? 'ወንዶች' : 'Men', value: 2606 },
    { name: language === 'am' ? 'ሴቶች' : 'Women', value: 2864 },
  ]

  const COLORS = ['#1E90FF', '#FF69B4']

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
              {t.nav.political}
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

      {/* Leader Profile - Political Affairs Head */}
      <LeaderProfile
        name={t.leaders.political.name}
        title={t.leaders.political.title}
        image="/executives/mehamed.jpg"
        stats={[ 
          {
            label: language === 'am' ? 'ጠቅላላ አባላት' : 'Total Members',
            value: '5,470',
            icon: Users
          },
          {
            label: language === 'am' ? 'የወጣቶች ክንፍ' : 'Young Men Wing',
            value: '2,606',
            icon: Award
          },
          {
            label: language === 'am' ? 'የሴቶች ክንፍ' : 'Women Wing',
            value: '2,864',
            icon: Building2
          },
          {
            label: language === 'am' ? 'የእድገት መጠን' : 'Growth Rate',
            value: '39%',
            icon: TrendingUp
          }
        ]}
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16">Political Wings</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <Link href="/political/young-men" className="group">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-8 text-white shadow-xl"
              >
                <Users className="w-16 h-16 mb-4" />
                <h3 className="text-3xl font-bold mb-4">{t.nav.youngMen}</h3>
                <p className="text-blue-100 mb-4">Empowering the youth for a prosperous future</p>
                <div className="flex items-center gap-2 text-blue-100 group-hover:text-white transition">
                  <span>Learn More</span>
                  <TrendingUp className="w-5 h-5" />
                </div>
              </motion.div>
            </Link>

            <Link href="/political/women" className="group">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl p-8 text-white shadow-xl"
              >
                <Users className="w-16 h-16 mb-4" />
                <h3 className="text-3xl font-bold mb-4">{t.nav.women}</h3>
                <p className="text-pink-100 mb-4">Leading women towards equality and prosperity</p>
                <div className="flex items-center gap-2 text-pink-100 group-hover:text-white transition">
                  <span>Learn More</span>
                  <TrendingUp className="w-5 h-5" />
                </div>
              </motion.div>
            </Link>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-center mb-8">Member Distribution</h3>
            <ResponsiveContainer width="100%" height={400}>
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </main>
  )
}
