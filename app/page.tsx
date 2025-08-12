'use client'

import { useRef } from 'react'
import Hero from '@/components/Hero'
import OurProcess from '@/components/OurProcess'
import OfferCard from '@/components/OfferCard'
import AboutCards from '@/components/AboutCards'
import PlaylistsSection from '@/components/PlaylistsSection'
import FooterCTA from '@/components/FooterCTA'

export default function Home() {
  const playlistsRef = useRef<HTMLElement>(null)

  const scrollToPlaylists = () => {
    playlistsRef.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    })
  }

  return (
    <main className="min-h-screen">
      <Hero onSecondaryCtaClick={scrollToPlaylists} />
      <OurProcess />
      <OfferCard />
      <AboutCards />
      <PlaylistsSection ref={playlistsRef} />
      <FooterCTA />
    </main>
  )
} 