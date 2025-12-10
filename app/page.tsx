'use client'
import { useLanguage } from '@/components/LanguageProvider'
import Hero from '@/components/Hero'
import StatsSection from '@/components/StatsSection'
import AboutSection from '@/components/AboutSection'
import VideoSection from '@/components/VideoSection'
import AchievementTimeline from '@/components/AchievementTimeline'
import ExecutivesSection from '@/components/ExecutivesSection'
import SocialMediaSection from '@/components/SocialMediaSection'
import CTASection from '@/components/CTASection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <AboutSection />
      <StatsSection />
      <VideoSection />
      <AchievementTimeline />
      <ExecutivesSection />
      <SocialMediaSection />
      <CTASection />
      <Footer />
    </main>
  )
}
