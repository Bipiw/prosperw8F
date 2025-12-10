'use client'
import { createContext, useContext, useState, ReactNode } from 'react'
import { translations, Language } from '@/lib/translations'

const LanguageContext = createContext<{
  language: Language
  setLanguage: (lang: Language) => void
  t: typeof translations.en
}>({
  language: 'am',
  setLanguage: () => {},
  t: translations.am, 
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('am')

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)
