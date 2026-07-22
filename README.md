# Want Webtoons Images

![App Preview](https://imgix.cosmicjs.com/2ee50ea0-8574-11f1-a404-4566e793fcfc-autopilot-photo-1514933651103-005eec06c04b-1784686947413.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern webtoon reading platform built with Next.js 16 and [Cosmic](https://www.cosmicjs.com). Browse series, read episodes with vertical scrolling panels, and enjoy an immersive webtoon experience powered by your Cosmic content.

## Features

- 📚 **Series Library** — Browse all your webtoon series with cover art, genres, and status labels
- 🖼️ **Vertical Episode Reader** — Classic webtoon-style vertical scroll reading experience
- 📖 **Episode Navigation** — Seamlessly jump between episodes within a series
- 🏷️ **Genre & Status Badges** — Quickly identify series genre and completion status
- 📱 **Fully Responsive** — Optimized layouts for mobile, tablet, and desktop
- ⚡ **Server-Rendered** — Fast page loads with Next.js App Router and server components
- 🎨 **Modern Dark UI** — Sleek, immersive dark theme perfect for reading

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a60291a5360a28861364f44&clone_repository=6a602a175360a28861364f75)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: I want a webtoons images I can give u full story u just create images with text"

### Code Generation Prompt

> Build a Next.js application for a website called "Want webtoons images". The content is managed in Cosmic CMS with the following object types: series, episodes. Create a beautiful, modern, responsive design with a homepage and pages for each content type. User instructions: I want a webtoons images I can give u full story u just create images with text

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** — React framework with App Router
- **React 19** — UI library
- **TypeScript** — Type-safe development
- **Tailwind CSS** — Utility-first styling
- **Cosmic** — Headless CMS for content management
- **imgix** — Image optimization

## Getting Started

### Prerequisites

- Node.js 18+ or [Bun](https://bun.sh)
- A [Cosmic](https://www.cosmicjs.com) account with a bucket containing `series` and `episodes` object types

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Set up your environment variables (see below)
4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Environment Variables

Set the following variables in your hosting platform or a local `.env` file:

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## Cosmic SDK Examples

Fetching all series:

```typescript
import { cosmic } from '@/lib/cosmic'

const response = await cosmic.objects
  .find({ type: 'series' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)

const series = response.objects
```

Fetching episodes for a series:

```typescript
const response = await cosmic.objects
  .find({ type: 'episodes', 'metadata.series': seriesId })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)

const episodes = response.objects.sort(
  (a, b) => (a.metadata?.episode_number || 0) - (b.metadata?.episode_number || 0)
)
```

## Cosmic CMS Integration

This app integrates with two [Cosmic](https://www.cosmicjs.com/docs) object types:

- **Series** — Contains title, description, cover image, author, genre, and status label
- **Episodes** — Contains title, episode number, connected series, cover thumbnail, panel images, and story text

All content is fetched server-side using the Cosmic SDK with the `depth` parameter to resolve connected objects (episodes → series).

## Deployment Options

### Vercel (Recommended)

1. Push your code to a Git repository
2. Import the project into [Vercel](https://vercel.com)
3. Add your environment variables in the Vercel dashboard
4. Deploy

### Netlify

1. Push your code to a Git repository
2. Import the project into [Netlify](https://netlify.com)
3. Add your environment variables
4. Deploy

For production, set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` in your hosting platform's dashboard.
<!-- README_END -->