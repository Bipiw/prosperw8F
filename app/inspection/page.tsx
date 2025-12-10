'use client'
import { motion } from 'framer-motion'
import { useLanguage } from '@/components/LanguageProvider'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { CheckCircle, TrendingUp, Users, Award, Building2 } from 'lucide-react'
import LeaderProfile from '@/components/LeaderProfile'

export default function InspectionPage() {
  const { t, language } = useLanguage()

  const monthlyData = [
    { month: 'Jan', members: 5200, activities: 45, growth: 12 },
    { month: 'Feb', members: 5600, activities: 52, growth: 15 },
    { month: 'Mar', members: 6100, activities: 58, growth: 18 },
    { month: 'Apr', members: 6500, activities: 63, growth: 20 },
    { month: 'May', members: 6800, activities: 68, growth: 22 },
    { month: 'Jun', members: 6971, activities: 72, growth: 25 },
  ]

  return (
    <main className="min-h-screen">
      <section className="relative py-20 text-white overflow-hidden">
        {/* Base gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-prosperity-orange to-prosperity-yellow" />
        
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
            className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-prosperity-orange/15 rounded-full blur-3xl"
            animate={{ 
              x: [0, -100, 0],
              y: [0, -50, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-yellow-400/10 rounded-full blur-3xl"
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
              {t.nav.inspection}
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

      {/* Leader Profile - Inspection Head */}
      <LeaderProfile
        name={t.leaders.inspection.name}
        title={t.leaders.inspection.title}
        image="/executives/Atenkugn.jpg"
        phone={t.leaders.inspection.phone}
        stats={[
          {
            label: language === 'am' ? 'የወረዳ ኮሚሽን ኮሚቴ' : 'Woreda Commission Committee',
            value: '7',
            icon: Award
          },
          {
            label: language === 'am' ? 'የህብረት ኮሚሽን ኮሚቴ' : 'Union Commission Committee',
            value: '150',
            icon: Building2
          },
          {
            label: language === 'am' ? 'የተጠናቀቁ ተግባራት' : 'Completed Activities',
            value: '72',
            icon: CheckCircle
          },
          {
            label: language === 'am' ? 'የእድገት መጠን' : 'Growth Rate',
            value: '25%',
            icon: TrendingUp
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
              className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-8 text-white shadow-xl text-center"
            >
              <CheckCircle className="w-16 h-16 mx-auto mb-4" />
              <div className="text-5xl font-bold mb-2">72</div>
              <div className="text-green-100 text-xl">Activities Completed</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-8 text-white shadow-xl text-center"
            >
              <TrendingUp className="w-16 h-16 mx-auto mb-4" />
              <div className="text-5xl font-bold mb-2">25%</div>
              <div className="text-blue-100 text-xl">Growth Rate</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-8 text-white shadow-xl text-center"
            >
              <Users className="w-16 h-16 mx-auto mb-4" />
              <div className="text-5xl font-bold mb-2">6,971</div>
              <div className="text-purple-100 text-xl">Total Members</div>
            </motion.div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 shadow-lg mb-16">
            <h3 className="text-2xl font-bold text-center mb-8">Monthly Progress Report</h3>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="members" stroke="#1E90FF" strokeWidth={2} />
                <Line type="monotone" dataKey="activities" stroke="#00CED1" strokeWidth={2} />
                <Line type="monotone" dataKey="growth" stroke="#FFD700" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </main>
  )
}
