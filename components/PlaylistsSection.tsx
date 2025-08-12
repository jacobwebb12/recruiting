'use client'

import { useState, forwardRef } from 'react'
import Tabs from './Tabs'
import PlaylistGrid from './PlaylistGrid'
import PlaylistEmbed from './PlaylistEmbed'
import { PLAYLIST_CONFIG } from '@/lib/constants'

interface PlaylistsSectionProps {
  // No props needed
}

const PlaylistsSection = forwardRef<HTMLElement, PlaylistsSectionProps>(
  (props, ref) => {
    const [activeTab, setActiveTab] = useState('2026')
    const hasApiKey = !!process.env.YT_API_KEY

    return (
      <section ref={ref} className="py-20 px-4 bg-gray-50" id="playlists">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Previous Highlights
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Browse the playlists of highlights from our talented players across different graduating classes
            </p>
          </div>
          
          <Tabs activeTab={activeTab} onTabChange={setActiveTab} />
          
          {hasApiKey ? (
            <PlaylistGrid activeTab={activeTab} />
          ) : (
            <PlaylistEmbed activeTab={activeTab} />
          )}
        </div>
      </section>
    )
  }
)

PlaylistsSection.displayName = 'PlaylistsSection'

export default PlaylistsSection 