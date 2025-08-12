import { getPlaylistEmbedUrl } from '@/lib/youtube'
import { PLAYLIST_CONFIG } from '@/lib/constants'

interface PlaylistEmbedProps {
  activeTab: string
}

export default function PlaylistEmbed({ activeTab }: PlaylistEmbedProps) {
  const playlistId = PLAYLIST_CONFIG[activeTab as keyof typeof PLAYLIST_CONFIG]?.id
  
  if (!playlistId) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-600 text-lg">Playlist not found</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="aspect-video w-full">
        <iframe
          src={getPlaylistEmbedUrl(playlistId)}
          title={`${PLAYLIST_CONFIG[activeTab as keyof typeof PLAYLIST_CONFIG]?.label} Highlights`}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  )
} 