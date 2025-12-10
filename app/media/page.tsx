'use client'
import { motion } from 'framer-motion'
import { useLanguage } from '@/components/LanguageProvider'
import { Facebook, Youtube, Instagram, Twitter, Users, TrendingUp, Award, Video } from 'lucide-react'
import { socialLinks, socialMediaStats } from '@/lib/data'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import LeaderProfile from '@/components/LeaderProfile'

export default function MediaPage() {
  const { t, language } = useLanguage()

  const COLORS = ['#3b5998', '#FF0000', '#E1306C', '#1DA1F2', '#25D366', '#0088cc', '#000000', '#FF0050', '#833AB4', '#FFA500']

  return (
    <main className="min-h-screen">
      <section className="relative py-20 text-white overflow-hidden">
        {/* Base gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-prosperity-yellow to-prosperity-orange" />
        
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
              {t.nav.media}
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

      {/* Leader Profile - Media Head */}
      <LeaderProfile
        name={t.leaders.media.name}
        title={t.leaders.media.title}
        phone={t.leaders.organization.phone}
        image="/executives/tariku.jpg"

        motto={t.leaders.media.motto}
        stats={[
          {
            label: language === 'am' ? 'ጠቅላላ ተከታዮች' : 'Total Followers',
            value: '17,000+',
            icon: Users
          },
          {
            label: language === 'am' ? 'የማህበራዊ መድረኮች' : 'Social Platforms',
            value: '10',
            icon: Award
          },
          {
            label: language === 'am' ? 'ወርሃዊ ተደራሽነት' : 'Monthly Reach',
            value: '50K+',
            icon: TrendingUp
          },
          {
            label: language === 'am' ? 'ቪዲዮ ይዘቶች' : 'Video Content',
            value: '100+',
            icon: Video
          }
        ]}
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16">Follow Us</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-16">
            <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-[#3b5998] rounded-2xl p-8 text-white shadow-lg text-center"
              >
                <Facebook className="w-16 h-16 mx-auto mb-4" />
                <div className="font-semibold">Facebook</div>
              </motion.div>
            </a>

            <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" className="group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-[#FF0000] rounded-2xl p-8 text-white shadow-lg text-center"
              >
                <Youtube className="w-16 h-16 mx-auto mb-4" />
                <div className="font-semibold">YouTube</div>
              </motion.div>
            </a>

            <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-8 text-white shadow-lg text-center"
              >
                <Instagram className="w-16 h-16 mx-auto mb-4" />
                <div className="font-semibold">Instagram</div>
              </motion.div>
            </a>

            <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-[#1DA1F2] rounded-2xl p-8 text-white shadow-lg text-center"
              >
                <Twitter className="w-16 h-16 mx-auto mb-4" />
                <div className="font-semibold">Twitter</div>
              </motion.div>
            </a>

            <a href={socialLinks.tiktok} target="_blank" rel="noopener noreferrer" className="group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-black rounded-2xl p-8 text-white shadow-lg text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center text-4xl">📱</div>
                <div className="font-semibold">TikTok</div>
              </motion.div>
            </a>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-center mb-8">{t.social.title}</h3>
            <ResponsiveContainer width="100%" height={400}>
              <PieChart>
                <Pie
                  data={socialMediaStats}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ platform, followers }) => `${platform}: ${followers}`}
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="followers"
                >
                  {socialMediaStats.map((entry, index) => (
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
