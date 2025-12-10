'use client'
import { motion } from 'framer-motion'
import { useLanguage } from './LanguageProvider'
import { Award, Users, Building, Heart, TrendingUp, Target } from 'lucide-react'

export default function AchievementTimeline() {
  const { language } = useLanguage()

  const achievements = [
    {
      year: "2018",
      icon: Target,
      titleEn: "Foundation & Vision",
      titleAm: "መሰረት እና ራዕይ",
      descEn: "Established Woreda 08 branch with clear vision for community development",
      descAm: "ለማህበረሰብ ልማት ግልፅ ራዕይ ያለው ወረዳ 08 ቅርንጫፍ ተመሰረተ",
      stats: "500+ Initial Members",
      statsAm: "500+ የመጀመሪያ አባላት",
      color: "from-red-500 to-pink-500"
    },
    {
      year: "2020",
      icon: Users,
      titleEn: "Membership Growth",
      titleAm: "የአባልነት እድገት",
      descEn: "Expanded membership base across all kebeles with inclusive programs",
      descAm: "በሁሉም ቀበሌዎች ውስጥ አካታች ፕሮግራሞችን በመጠቀም የአባልነት መሰረት ተስፋፋ",
      stats: "3,000+ Members",
      statsAm: "3,000+ አባላት",
      color: "from-blue-500 to-cyan-500"
    },
    {
      year: "2022",
      icon: Building,
      titleEn: "Infrastructure Development",
      titleAm: "የመሠረተ ልማት ልማት",
      descEn: "Established modern office facilities and community centers",
      descAm: "ዘመናዊ የቢሮ መገልገያዎች እና የማህበረሰብ ማዕከላት ተመሰረቱ",
      stats: "5 Community Centers",
      statsAm: "5 የማህበረሰብ ማዕከላት",
      color: "from-green-500 to-emerald-500"
    },
    {
      year: "2023",
      icon: Heart,
      titleEn: "Social Programs Launch",
      titleAm: "የማህበራዊ ፕሮግራሞች ጅምር",
      descEn: "Launched comprehensive social welfare and youth empowerment programs",
      descAm: "አጠቃላይ የማህበራዊ ደህንነት እና የወጣቶች ማብቃት ፕሮግራሞች ተጀመሩ",
      stats: "50+ Active Programs",
      statsAm: "50+ ንቁ ፕሮግራሞች",
      color: "from-purple-500 to-pink-500"
    },
    {
      year: "2024",
      icon: TrendingUp,
      titleEn: "Record Growth",
      titleAm: "ሪከርድ እድገት",
      descEn: "Achieved record membership and community impact with 6,971 active members",
      descAm: "ከ6,971 ንቁ አባላት ጋር ሪከርድ አባልነት እና የማህበረሰብ ተፅእኖ ተገኝቷል",
      stats: "6,971 Members",
      statsAm: "6,971 አባላት",
      color: "from-prosperity-yellow to-prosperity-orange"
    },
    {
      year: "2025",
      icon: Award,
      titleEn: "Future Vision",
      titleAm: "የወደፊት ራዕይ",
      descEn: "Committed to excellence in democratic governance and community prosperity",
      descAm: "በዲሞክራሲያዊ አስተዳደር እና የማህበረሰብ ብልጽግና ላይ ለላቀ ስራ ቁርጠኛ",
      stats: "10,000+ Target",
      statsAm: "10,000+ ግብ",
      color: "from-prosperity-blue to-prosperity-green"
    }
  ]

  return (
    <section className="relative py-24 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('/brand.jpg')] bg-repeat opacity-[0.02]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "100px" }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="h-1.5 bg-gradient-to-r from-prosperity-blue to-prosperity-yellow rounded-full mx-auto mb-6"
          />
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {language === 'am' ? 'የእኛ ጉዞ' : 'Our Journey'}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {language === 'am'
              ? 'ከ2018 ጀምሮ የማህበረሰብ ልማት እና ዲሞክራሲያዊ እሴቶች ጉዞ'
              : 'A Journey of Community Development and Democratic Values Since 2018'}
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-prosperity-blue via-prosperity-yellow to-prosperity-green hidden lg:block" />

          {/* Timeline items */}
          <div className="space-y-12">
            {achievements.map((achievement, index) => {
              const isEven = index % 2 === 0

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className={`relative flex items-center ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} flex-col`}
                >
                  {/* Content card */}
                  <div className={`w-full lg:w-5/12 ${isEven ? 'lg:pr-12' : 'lg:pl-12'}`}>
                    <motion.div
                      whileHover={{ scale: 1.02, y: -5 }}
                      className={`bg-gradient-to-br ${achievement.color} rounded-3xl p-8 text-white shadow-xl hover:shadow-2xl transition-all`}
                    >
                      {/* Icon */}
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6"
                      >
                        <achievement.icon className="w-8 h-8" />
                      </motion.div>

                      {/* Content */}
                      <h3 className="text-3xl font-bold mb-3">
                        {language === 'am' ? achievement.titleAm : achievement.titleEn}
                      </h3>
                      <p className="text-white/90 mb-4 leading-relaxed">
                        {language === 'am' ? achievement.descAm : achievement.descEn}
                      </p>
                      <div className="flex items-center gap-2 text-sm font-bold bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full w-fit">
                        <TrendingUp className="w-4 h-4" />
                        {language === 'am' ? achievement.statsAm : achievement.stats}
                      </div>

                      {/* Decorative corner */}
                      <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-white/30 rounded-tr-2xl" />
                    </motion.div>
                  </div>

                  {/* Center year badge */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
                    className="absolute left-1/2 transform -translate-x-1/2 lg:relative lg:left-0 lg:transform-none w-24 h-24 bg-white rounded-full shadow-2xl flex items-center justify-center z-10 border-4 border-gray-100 my-4 lg:my-0"
                  >
                    <span className="text-2xl font-bold bg-gradient-to-br from-prosperity-blue to-prosperity-yellow bg-clip-text text-transparent">
                      {achievement.year}
                    </span>
                  </motion.div>

                  {/* Spacer for opposite side */}
                  <div className="hidden lg:block w-5/12" />
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-r from-prosperity-blue to-prosperity-green rounded-3xl p-12 text-white shadow-2xl">
            <h3 className="text-3xl font-bold mb-4">
              {language === 'am' ? 'የእኛ ጉዞ ቀጥሏል' : 'Our Journey Continues'}
            </h3>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              {language === 'am'
                ? 'ለማህበረሰብ ልማት እና ዲሞክራሲያዊ እሴቶች ያለን ቁርጠኝነት ይቀጥላል'
                : 'Our commitment to community development and democratic values continues'}
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-prosperity-blue px-10 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all"
            >
              {language === 'am' ? 'አባል ይሁኑ' : 'Join Our Movement'}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
