'use client'
import { motion } from 'framer-motion'
import { useLanguage } from './LanguageProvider'
import { Play, Award, Users, TrendingUp, Heart } from 'lucide-react'
import { useState } from 'react'

export default function VideoSection() {
  const { t, language } = useLanguage()
  const [isPlaying, setIsPlaying] = useState(false)

  const highlights = [
    {
      icon: Award,
      titleEn: "Community Impact",
      titleAm: "የማህበረሰብ ተጽእኖ",
      valueEn: "500+ Projects",
      valueAm: "500+ ፕሮጀክቶች",
      color: "from-prosperity-yellow to-prosperity-orange"
    },
    {
      icon: Users,
      titleEn: "Active Members",
      titleAm: "ንቁ አባላት",
      valueEn: "6,971 Members",
      valueAm: "6,971 አባላት",
      color: "from-prosperity-blue to-blue-600"
    },
    {
      icon: TrendingUp,
      titleEn: "Growth Rate",
      titleAm: "የእድገት መጠን",
      valueEn: "38% Yearly",
      valueAm: "38% በዓመት",
      color: "from-green-500 to-emerald-600"
    },
    {
      icon: Heart,
      titleEn: "Community Trust",
      titleAm: "የማህበረሰብ እምነት",
      valueEn: "95% Rating",
      valueAm: "95% ደረጃ",
      color: "from-pink-500 to-rose-600"
    }
  ]

  return (
    <section className="relative py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-prosperity-blue rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-prosperity-yellow rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "100px" }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="h-1.5 bg-gradient-to-r from-prosperity-blue to-prosperity-yellow rounded-full mx-auto mb-6"
          />
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {language === 'am' ? 'የእኛ ታሪክ' : 'Our Story'}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {language === 'am' 
              ? 'የብልጽግና ፓርቲ የየካ ወረዳ 8 የማህበረሰብ ልማት እና ዲሞክራሲያዊ እሴቶች ጉዞ'
              : 'Prosperity Party Yeka Woreda 08 Journey of Community Development and Democratic Values'}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Video Player */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative group"
          >
            <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl">
              {/* Video thumbnail */}
              <div className="absolute inset-0 bg-gradient-to-br from-prosperity-blue to-prosperity-green">
                <div className="absolute inset-0 bg-[url('/brand.jpg')] bg-cover bg-center opacity-30" />
              </div>
              
              {/* Play button overlay */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsPlaying(!isPlaying)}
                className="absolute inset-0 flex items-center justify-center z-10"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:bg-prosperity-yellow transition-colors"
                >
                  <Play className="w-10 h-10 text-prosperity-blue ml-2" fill="currentColor" />
                </motion.div>
              </motion.button>

              {/* Decorative corner accents */}
              <div className="absolute top-0 left-0 w-20 h-20 border-t-4 border-l-4 border-white/50 rounded-tl-3xl" />
              <div className="absolute bottom-0 right-0 w-20 h-20 border-b-4 border-r-4 border-white/50 rounded-br-3xl" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-6 -right-6 bg-gradient-to-r from-prosperity-yellow to-prosperity-orange text-white px-6 py-3 rounded-full font-bold shadow-xl"
            >
              {language === 'am' ? '2024 ዓ.ም' : 'Year 2024'}
            </motion.div>
          </motion.div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="relative group"
              >
                <div className={`bg-gradient-to-br ${highlight.color} rounded-2xl p-6 text-white shadow-lg hover:shadow-2xl transition-all`}>
                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4"
                  >
                    <highlight.icon className="w-7 h-7" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-1">
                    {language === 'am' ? highlight.valueAm : highlight.valueEn}
                  </h3>
                  <p className="text-white/90 text-sm">
                    {language === 'am' ? highlight.titleAm : highlight.titleEn}
                  </p>

                  {/* Decorative corner */}
                  <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-white/30 rounded-tr-xl" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
            <p className="text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto">
              {language === 'am'
                ? 'የብልጽግና ፓርቲ የየካ ክ/ከተማ ወረዳ 8 በማህበረሰብ ልማት፣ ዲሞክራሲያዊ እሴቶች እና ፍትሐዊ አስተዳደር ላይ ያተኮረ ነው። በ2024 ዓ.ም ከ6,971 በላይ ንቁ አባላት ያሉት ድርጅታችን በየካ ክ/ከተማ ውስጥ አዎንታዊ ለውጥ እያመጣ ነው።'
                : 'Prosperity Party Yeka Sub-City Woreda 08 is dedicated to community development, democratic values, and fair governance. With over 6,971 active members in 2024, our organization is bringing positive change to Yeka Sub-City.'}
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-block mt-6"
            >
              <button className="bg-gradient-to-r from-prosperity-blue to-prosperity-green text-white px-8 py-4 rounded-full font-bold hover:shadow-xl transition-all">
                {language === 'am' ? 'ተጨማሪ ይመልከቱ' : 'Learn More About Us'}
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
