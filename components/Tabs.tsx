'use client'

import { PLAYLIST_CONFIG } from '@/lib/constants'

interface TabsProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export default function Tabs({ activeTab, onTabChange }: TabsProps) {
  return (
    <div className="border-b border-gray-200 mb-8">
      <nav className="-mb-px flex space-x-8" aria-label="Tabs">
        {Object.entries(PLAYLIST_CONFIG).map(([key, config]) => (
          <button
            key={key}
            onClick={() => onTabChange(key)}
            className={`
              py-4 px-1 border-b-2 font-medium text-lg transition-colors duration-200
              ${activeTab === key
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }
            `}
            aria-selected={activeTab === key}
            role="tab"
          >
            {config.label}
          </button>
        ))}
      </nav>
    </div>
  )
} 