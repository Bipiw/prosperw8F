'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from './LanguageProvider'
import { Facebook, Youtube, Instagram, Twitter, Phone, Mail, MapPin } from 'lucide-react'
import { socialLinks } from '@/lib/data'

export default function Footer() {
  const { language, t } = useLanguage()

  const quickLinks = [
    { name: t.nav.home, href: '/' },
    { name: t.nav.about, href: '/about' },
    { name: t.nav.political, href: '/political' },
    { name: t.nav.organization, href: '/organization' },
    { name: t.nav.media, href: '/media' },
    { name: t.nav.inspection, href: '/inspection' },
    { name: t.nav.contact, href: '/contact' },
  ]

  const socialMedia = [
    { icon: Facebook, href: socialLinks.facebook, label: 'Facebook' },
    { icon: Youtube, href: socialLinks.youtube, label: 'YouTube' },
    { icon: Instagram, href: socialLinks.instagram, label: 'Instagram' },
    { icon: Twitter, href: socialLinks.twitter, label: 'Twitter' },
  ]

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-prosperity-blue rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-prosperity-yellow rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Main footer content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3">
                <Image 
                  src="/logo.jpg"
                  alt="Prosperity Party Logo"
                  width={60}
                  height={60}
                  className="rounded-full"
                />
                <div>
                  <h3 className="font-bold text-xl">Yeka Woreda 08 Prosperitey party</h3>
                  <p className="text-sm text-gray-400">
                    {language === 'am' ? 'ብልጽግና ፓርቲ' : 'Prosperity Party'}
                  </p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                {language === 'am'
                  ? 'የየካ ክፍለ ከተማ ወረዳ 08 ብልጽግና ፓርቲ - ለዴሞክራሲያዊ እሴቶች እና ለማህበረሰብ ልማት የተሰጠ።'
                  : 'Yeka Sub-City Woreda 08 Prosperity Party - Dedicated to democratic values and community development.'}
              </p>
              {/* Social media icons */}
              <div className="flex gap-3">
                {socialMedia.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 bg-white/10 hover:bg-prosperity-blue rounded-full flex items-center justify-center transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Quick links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="font-bold text-lg mb-6">
                {language === 'am' ? 'ፈጣን አገናኞች' : 'Quick Links'}
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <Link 
                      href={link.href}
                      className="text-gray-400 hover:text-prosperity-yellow transition-colors inline-flex items-center gap-2 group"
                    >
                      <span className="w-1 h-1 bg-prosperity-yellow rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="font-bold text-lg mb-6">
                {language === 'am' ? 'አግኙን' : 'Contact Us'}
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-gray-400">
                  <MapPin className="w-5 h-5 text-prosperity-yellow flex-shrink-0 mt-1" />
                  <span className="text-sm">
                    {language === 'am' 
                      ? 'የየካ ክፍለ ከተማ ወረዳ 08, አዲስ አበባ, ኢትዮጵያ'
                      : 'Yeka Sub-City Woreda 08, Addis Ababa, Ethiopia'}
                  </span>
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <Phone className="w-5 h-5 text-prosperity-yellow flex-shrink-0" />
                  <span className="text-sm">+251 11 XXX XXXX</span>
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <Mail className="w-5 h-5 text-prosperity-yellow flex-shrink-0" />
                  <span className="text-sm">info@yekaworeda08.et</span>
                </li>
              </ul>
            </motion.div>

            {/* Newsletter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="font-bold text-lg mb-6">
                {language === 'am' ? 'መረጃ ይቀበሉ' : 'Stay Updated'}
              </h4>
              <p className="text-gray-400 text-sm mb-4">
                {language === 'am'
                  ? 'የቅርብ ጊዜ ዜናዎችን እና ዝመናዎችን ይቀበሉ።'
                  : 'Get the latest news and updates.'}
              </p>
              <div className="space-y-3">
                <input
                  type="email"
                  placeholder={language === 'am' ? 'ኢሜይል አድራሻ' : 'Email address'}
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-prosperity-blue"
                />
                <button className="w-full bg-prosperity-blue hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                  {language === 'am' ? 'ይመዝገቡ' : 'Subscribe'}
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
              <p>
                © {new Date().getFullYear()} {language === 'am' ? 'የየካ ወረዳ 08 ብልጽግና ፓርቲ። ሁሉም መብቶች የተጠበቁ ናቸው።' : 'Yeka Woreda 08 Prosperity Party. All rights reserved.'}
              </p>
              <div className="flex gap-6">
                <Link href="/privacy" className="hover:text-prosperity-yellow transition-colors">
                  {language === 'am' ? 'የግላዊነት ፖሊሲ' : 'Privacy Policy'}
                </Link>
                <Link href="/terms" className="hover:text-prosperity-yellow transition-colors">
                  {language === 'am' ? 'አገልግሎት ውሎች' : 'Terms of Service'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
