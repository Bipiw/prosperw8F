'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from './LanguageProvider'
import { ArrowRight, Target, Users, Heart, Award } from 'lucide-react'

export default function AboutSection() {
  const { language, t } = useLanguage()

  const features = [
    {
      icon: Target,
      title: language === 'am' ? 'ራዕይ' : 'Vision',
      description: language === 'am' 
        ? 'ለ2040 ዓ.ም የአፍሪካ ሞዴል የለውጥ ሀገር' 
        : 'Africa\'s Model of Change by 2040',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Users,
      title: language === 'am' ? 'አባላት' : 'Members',
      description: language === 'am' 
        ? '6,971 ንቁ የፓርቲ አባላት' 
        : '6,971 Active Party Members',
      color: 'from-green-500 to-emerald-500'
    },
    // {
    //   icon: Heart,
    //   title: language === 'am' ? 'እሴቶች' : 'Values',
    //   description: language === 'am' 
    //     ? 'ግልፅነት፣ ነፃነት፣ ተሳትፎ' 
    //     : 'Transparency, Freedom, Participation',
    //   color: 'from-pink-500 to-rose-500'
    // },
    // {
    //   icon: Award,
    //   title: language === 'am' ? 'ስኬት' : 'Achievement',
    //   description: language === 'am' 
    //     ? 'የማህበረሰብ ልማት መሪ' 
    //     : 'Community Development Leader',
    //   color: 'from-yellow-500 to-orange-500'
    // },
  ]

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-prosperity-blue/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-prosperity-yellow/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-56 ">
          {/* Left side - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl">
              <Image 
                src="/about party.jpg"
                alt="About Prosperity Party"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              
              {/* Floating badge */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
                viewport={{ once: true }}
                className="absolute bottom-8 left-8 bg-white rounded-2xl p-6 shadow-xl"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-prosperity-blue to-prosperity-yellow rounded-full flex items-center justify-center">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-prosperity-blue">6,971</div>
                    <div className="text-sm text-gray-600">
                      {language === 'am' ? 'ንቁ አባላት' : 'Active Members'}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
                className="inline-block"
              >
                <span className="text-prosperity-blue font-bold text-lg">
                  {language === 'am' ? 'ስለ እኛ' : 'About Us'}
                </span>
              </motion.div>
              
              <motion.h4
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
                className="text-2xl md:text-3xl font-bold mt-2 mb-3"
              >
                {language === 'am' 
                  ? 'የየካ ወረዳ 08 ብልጽግና ፓርቲ' 
                  : 'Yeka Woreda 08 Prosperity Party'}
              </motion.h4>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
                className="text-lg text-gray-600 leading-relaxed"
              >
                {language === 'am'
                  ? 'የብልጽግና ፓርቲ የየካ ክፍለ ከተማ ወረዳ 08 ቅርንጫፍ ፓርቲ በማህበረሰቡ ልማት፣ በዴሞክራሲያዊ እሴቶች እና በተሳትፎ አስተዳደር ላይ ያተኮረ ነው። የእኛ ራዕይ ለ2040 ዓ.ም የአፍሪካ ሞዴል የለውጥ ሀገር መገንባት ነው።'
                  : 'The Prosperity Party Yeka Sub-City Woreda 08 branch is dedicated to community development, democratic values, and participatory governance. Our vision is to build Africa\'s model of change by 2040.'}
              </motion.p>
            </div>

            {/* Features grid */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-100 h-full">
                    <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              viewport={{ once: true }}
            >
              <Link 
                href="/about"
                className="group inline-flex items-center gap-3 bg-prosperity-blue text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                {language === 'am' ? 'ተጨማሪ ያንብቡ' : 'Learn More'}
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
