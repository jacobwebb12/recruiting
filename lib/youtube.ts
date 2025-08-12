import { YOUTUBE_API_CONFIG } from './constants'

export interface YouTubeVideo {
  id: string
  title: string
  thumbUrl: string
  publishedAt: string
}

export interface PlaylistResponse {
  items: YouTubeVideo[]
  nextPageToken?: string
}

export async function getPlaylistItems(
  playlistId: string,
  pageToken?: string
): Promise<PlaylistResponse> {
  const apiKey = process.env.YT_API_KEY
  
  if (!apiKey) {
    throw new Error('YouTube API key not configured')
  }

  const params = new URLSearchParams({
    part: 'snippet',
    playlistId,
    maxResults: YOUTUBE_API_CONFIG.maxResults.toString(),
    key: apiKey,
  })

  if (pageToken) {
    params.append('pageToken', pageToken)
  }

  const response = await fetch(
    `${YOUTUBE_API_CONFIG.baseUrl}/playlistItems?${params}`
  )

  if (!response.ok) {
    throw new Error(`YouTube API error: ${response.status}`)
  }

  const data = await response.json()

  return {
    items: data.items.map((item: any) => ({
      id: item.snippet.resourceId.videoId,
      title: item.snippet.title,
      thumbUrl: item.snippet.thumbnails.medium.url,
      publishedAt: item.snippet.publishedAt,
    })),
    nextPageToken: data.nextPageToken,
  }
}

export function getPlaylistEmbedUrl(playlistId: string): string {
  return `https://www.youtube.com/embed/videoseries?list=${playlistId}`
} 