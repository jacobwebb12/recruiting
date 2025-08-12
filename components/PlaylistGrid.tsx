'use client'

import { useState, useEffect } from 'react'
import { YouTubeVideo, getPlaylistItems } from '@/lib/youtube'
import { PLAYLIST_CONFIG } from '@/lib/constants'

interface PlaylistGridProps {
  activeTab: string
}

export default function PlaylistGrid({ activeTab }: PlaylistGridProps) {
  const [videos, setVideos] = useState<YouTubeVideo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [nextPageToken, setNextPageToken] = useState<string | null>(null)
  const [hasMore, setHasMore] = useState(false)

  useEffect(() => {
    loadVideos()
  }, [activeTab])

  const loadVideos = async (pageToken?: string) => {
    try {
      setLoading(true)
      setError(null)
      
      const playlistId = PLAYLIST_CONFIG[activeTab as keyof typeof PLAYLIST_CONFIG]?.id
      if (!playlistId) return

      const response = await getPlaylistItems(playlistId, pageToken)
      
      if (pageToken) {
        setVideos(prev => [...prev, ...response.items])
      } else {
        setVideos(response.items)
      }
      
      setNextPageToken(response.nextPageToken || null)
      setHasMore(!!response.nextPageToken)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load videos')
    } finally {
      setLoading(false)
    }
  }

  const loadMore = () => {
    if (nextPageToken) {
      loadVideos(nextPageToken)
    }
  }

  if (loading && videos.length === 0) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <p className="text-red-600 text-lg mb-4">{error}</p>
        <button
          onClick={() => loadVideos()}
          className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg transition-colors"
        >
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {videos.map((video) => (
          <div
            key={video.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-200 transform hover:scale-105 cursor-pointer group"
            onClick={() => window.open(`https://www.youtube.com/watch?v=${video.id}`, '_blank', 'noopener,noreferrer')}
          >
            <div className="relative aspect-video">
              <img
                src={video.thumbUrl}
                alt={video.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-200" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity duration-200">
                  <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 line-clamp-2 group-hover:text-primary-600 transition-colors duration-200">
                {video.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
      
      {hasMore && (
        <div className="text-center mt-12">
          <button
            onClick={loadMore}
            disabled={loading}
            className="bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white font-semibold py-3 px-8 rounded-xl transition-colors duration-200"
          >
            {loading ? 'Loading...' : 'View More'}
          </button>
        </div>
      )}
    </div>
  )
} 