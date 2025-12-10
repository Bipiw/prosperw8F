'use client'
import { motion } from 'framer-motion'
import { useLanguage } from '@/components/LanguageProvider'
import { Users, TrendingUp, Target, Award, Home, School, Building2 } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'
import LeaderProfile from '@/components/LeaderProfile'

export default function WomenWingPage() {
  const { t, language } = useLanguage()

  const memberData = [
    { name: 'Active Members', value: 3200 },
    { name: 'New Members', value: 727 },
  ]

  const activityData = [
    { month: 'Jan', activities: 20, members: 2800 },
    { month: 'Feb', activities: 24, members: 3000 },
    { month: 'Mar', activities: 28, members: 3200 },
    { month: 'Apr', activities: 32, members: 3450 },
    { month: 'May', activities: 35, members: 3700 },
    { month: 'Jun', activities: 38, members: 3927 },
  ]

  const COLORS = ['#FF69B4', '#FFD700', '#32CD32', '#FF6347']

  const stats = [
    { icon: Users, label: language === 'am' ? 'ጠቅላላ አባላት' : 'Total Members', value: '2,864', color: 'from-pink-500 to-pink-600' },
    { icon: TrendingUp, label: language === 'am' ? 'የእድገት መጠን' : 'Growth Rate', value: '40%', color: 'from-green-500 to-green-600' },
    { icon: Target, label: language === 'am' ? 'ንቁ ፕሮግራሞች' : 'Active Programs', value: '15', color: 'from-purple-500 to-purple-600' },
    { icon: Award, label: language === 'am' ? 'ስኬቶች' : 'Achievements', value: '32', color: 'from-yellow-500 to-yellow-600' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative py-20 text-white overflow-hidden">
        {/* Base gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-pink-600" />
        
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
            className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-pink-400/15 rounded-full blur-3xl"
            animate={{ 
              x: [0, -100, 0],
              y: [0, -50, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-rose-400/10 rounded-full blur-3xl"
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
            
            <h1 className="text-5xl md:text-6xl font-bold drop-shadow-2xl mb-6">Women Wing</h1>
            <p className="text-xl text-pink-100">Empowering Women for a Stronger Community</p>
            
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

      {/* Leader Profile */}
      <LeaderProfile
        name={t.leaders.women.name}
        title={t.leaders.women.title}
        image="/executives/anyat.jpg"
        stats={[
          {
            label: language === 'am' ? 'ስራ አስፈፃሚ' : 'Executive',
            value: '7',
            icon: Award
          },
          {
            label: language === 'am' ? 'ብልጽግና ህብረት' : 'Prosperity Union',
            value: '12',
            icon: Building2
          },
          {
            label: language === 'am' ? 'ብልጽግና ቤተሰብ' : 'Prosperity Family',
            value: '82',
            icon: Home
          },
          {
            label: language === 'am' ? 'ጠቅላላ አባላት' : 'Total Members',
            value: '2,864',
            icon: Users
          }
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-gradient-to-br ${stat.color} rounded-2xl p-6 text-white shadow-lg`}
            >
              <stat.icon className="w-12 h-12 mb-4" />
              <div className="text-3xl font-bold mb-2">{stat.value}</div>
              <div className="text-sm opacity-90">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <h2 className="text-2xl font-bold mb-6">Member Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={memberData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {memberData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <h2 className="text-2xl font-bold mb-6">Monthly Growth</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="members" fill="#FF69B4" />
                <Bar dataKey="activities" fill="#FFD700" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <h2 className="text-2xl font-bold mb-6">About Women Wing</h2>
          <div className="prose max-w-none">
            <p className="text-gray-700 mb-4">
              The Women Wing of Yeka Woreda 08 Prosperity Party is committed to advancing women's rights, promoting gender equality, and empowering women to take leadership roles in politics and community development. We work to create opportunities for women to participate fully in all aspects of society.
            </p>
            <h3 className="text-xl font-bold mt-6 mb-3">Our Focus Areas:</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Women's Leadership Development</li>
              <li>Gender Equality Advocacy</li>
              <li>Economic Empowerment Programs</li>
              <li>Women's Health and Wellness</li>
              <li>Education and Skills Training</li>
              <li>Political Participation and Representation</li>
            </ul>
            <h3 className="text-xl font-bold mt-6 mb-3">Key Achievements:</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Established 20+ women's cooperatives</li>
              <li>Trained over 800 women leaders</li>
              <li>Launched microfinance programs for 500+ women</li>
              <li>Organized health awareness campaigns reaching 5,000+ women</li>
              <li>Increased women's political participation by 40%</li>
              <li>Created safe spaces for women's dialogue and networking</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
