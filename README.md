# 2Way Lacrosse — Recruiting Highlights

A responsive, modern website for 2Way Lacrosse Club's recruiting highlights service. Built with Next.js, React, and Tailwind CSS.

## Features

- **Hero Section**: Full-width hero with background image and CTA buttons
- **Offer Card**: Pricing and features display with check icons
- **About Section**: Two informative cards about recruiting highlights and Jacob Webb
- **Tabbed Playlists**: YouTube playlist integration with three graduating classes (2026, 2027, 2028)
- **Responsive Design**: Mobile-first approach with modern UI components
- **Accessibility**: Semantic HTML, keyboard navigation, and screen reader support

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **UI Library**: React 18
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Deployment**: Ready for Vercel, Netlify, or any static hosting

## Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables** (optional):
   ```bash
   # Create .env.local file
   YT_API_KEY=your_youtube_api_key_here
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## YouTube Integration

### With API Key (Recommended)
- Fetches video data via YouTube Data API v3
- Displays videos in a responsive grid
- Supports pagination (12 videos per page)
- Shows thumbnails, titles, and play buttons

### Without API Key (Fallback)
- Embeds a single YouTube playlist player
- Switches between playlists based on active tab
- No API calls required

## Customization

### Content
All text content is stored in `lib/constants.ts` for easy editing.

### Images
- Replace `/images/recruiting-hero.jpg` with your hero background image
- Update image paths in components as needed

### Colors
Custom colors are defined in `tailwind.config.js` under the `primary` and `dark` color schemes.

### Playlists
YouTube playlist IDs are configured in `lib/constants.ts` under `PLAYLIST_CONFIG`.

## File Structure

```
├── app/
│   ├── globals.css          # Global styles and Tailwind
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main page component
├── components/
│   ├── Hero.tsx             # Hero section with background
│   ├── OfferCard.tsx        # Pricing and features
│   ├── AboutCards.tsx       # Information cards
│   ├── Tabs.tsx             # Tab navigation
│   ├── PlaylistGrid.tsx     # API-based video grid
│   ├── PlaylistEmbed.tsx    # Fallback embed player
│   ├── PlaylistsSection.tsx # Combined playlists section
│   └── FooterCTA.tsx        # Bottom call-to-action
├── lib/
│   ├── constants.ts         # Content and configuration
│   └── youtube.ts           # YouTube API utilities
├── package.json             # Dependencies and scripts
├── tailwind.config.js       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
└── README.md                # This file
```

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Netlify
1. Build the project: `npm run build`
2. Upload the `out` folder to Netlify

### Static Hosting
1. Build: `npm run build`
2. Upload generated files to your hosting provider

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `YT_API_KEY` | YouTube Data API v3 key | No (fallback available) |

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance

- Optimized images and components
- Lazy loading for YouTube embeds
- Efficient API calls with pagination
- Responsive design for all devices

## Accessibility

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Screen reader friendly
- High contrast ratios
- Focus indicators

## License

This project is proprietary to 2Way Lacrosse Club.

## Support

For technical support or questions about the recruiting highlights service, contact the development team or Jacob Webb. 