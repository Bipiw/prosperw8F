'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from './LanguageProvider'
import { Menu, X, ChevronDown } from 'lucide-react'

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [sectionsOpen, setSectionsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3">
              <Image 
                src="/logo.jpg" 
                alt="Yeka Woreda 08 Prosperity Party Logo" 
                width={48} 
                height={48}
                className="rounded-full"
                priority
              />
              <span className="font-bold text-xl">Yeka Woreda 08 Prosperitey party</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="hover:text-prosperity-blue transition">{t.nav.home}</Link>
            <Link href="/about" className="hover:text-prosperity-blue transition">{t.nav.about}</Link>
            
            <div className="relative group">
              <button className="flex items-center hover:text-prosperity-blue transition">
                {t.nav.sections} <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              <div className="absolute hidden group-hover:block bg-white shadow-lg rounded-lg mt-2 py-2 w-48">
                <Link href="/political" className="block px-4 py-2 hover:bg-gray-100">{t.nav.political}</Link>
                <Link href="/organization" className="block px-4 py-2 hover:bg-gray-100">{t.nav.organization}</Link>
                <Link href="/media" className="block px-4 py-2 hover:bg-gray-100">{t.nav.media}</Link>
              </div>
            </div>

            <Link href="/inspection" className="hover:text-prosperity-blue transition">{t.nav.inspection}</Link>
            <Link href="/contact" className="hover:text-prosperity-blue transition">{t.nav.contact}</Link>
            <Link href="/login" className="bg-prosperity-blue text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">{t.nav.login}</Link>
            
            <button onClick={() => setLanguage(language === 'am' ? 'en' : 'am')} className="px-3 py-1 border rounded">
              {language === 'am' ? 'EN' : 'አማ'}
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link href="/" className="block px-3 py-2 hover:bg-gray-100">{t.nav.home}</Link>
            <Link href="/about" className="block px-3 py-2 hover:bg-gray-100">{t.nav.about}</Link>
            <Link href="/political" className="block px-3 py-2 hover:bg-gray-100">{t.nav.political}</Link>
            <Link href="/organization" className="block px-3 py-2 hover:bg-gray-100">{t.nav.organization}</Link>
            <Link href="/media" className="block px-3 py-2 hover:bg-gray-100">{t.nav.media}</Link>
            <Link href="/inspection" className="block px-3 py-2 hover:bg-gray-100">{t.nav.inspection}</Link>
            <Link href="/contact" className="block px-3 py-2 hover:bg-gray-100">{t.nav.contact}</Link>
            <Link href="/login" className="block px-3 py-2 bg-prosperity-blue text-white">{t.nav.login}</Link>
          </div>
        </div>
      )}
    </nav>
  )
}
