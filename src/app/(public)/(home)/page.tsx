'use client'

import PlaygroundHub from '@/components/layout/PlaygroundHub/PlaygroundHub'
import DisclaimerSection from '@/components/ui/DisclaimerSection/DisclaimerSection'
import EcosystemSection from '@/components/ui/EcosystemSection/EcosystemSection'
import FeaturedSection from '@/components/ui/FeaturedSection/FeaturedSection'
import InstallSection from '@/components/ui/InstallSection/InstallSection'
import ValuePropsSection from '@/components/ui/ValuePropsSection/ValuePropsSection'
import { HomeContainer, HomeContent } from './homeStyles'
import HeroSection from '@/components/ui/HeroSection/HeroSection'

export default function Home() {
  return (
    <HomeContainer className="container">
      <HomeContent>
        <HeroSection />
        <ValuePropsSection />
        <InstallSection />
        <FeaturedSection />
        <EcosystemSection />
        <PlaygroundHub />
        <DisclaimerSection />
      </HomeContent>
    </HomeContainer>
  )
}
