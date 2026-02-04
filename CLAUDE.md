# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**XShare** is a Next.js 14 application that converts X/Twitter posts into beautiful, customizable shareable images. No API keys or authentication required.

## Development Commands

```bash
cd xshare
npm install
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build
npm run lint     # ESLint check
```

## Architecture

```
xshare/
├── app/
│   ├── layout.js              # Root layout with ThemeProvider
│   ├── page.js                # Main page (client component)
│   ├── globals.css            # Tailwind + custom fonts
│   └── api/tweet/[id]/route.js  # Syndication API endpoint
├── components/
│   ├── Tweet.js               # Tweet card renderer
│   ├── Settings.js            # Settings panel orchestrator
│   ├── SearchBar.js           # URL input + search
│   ├── Header.js              # App header with theme toggle
│   ├── ThemeToggle.js         # Dark/light mode switch
│   └── settings/              # Individual setting components
│       ├── BackgroundSelector.js
│       ├── CardThemeSelector.js
│       ├── TextSizeSelector.js
│       ├── ImageSizeSelector.js
│       ├── OpacitySelector.js
│       └── EngagementsSelector.js
├── lib/
│   ├── syndication.js         # Twitter Syndication API client
│   └── gradients.js           # Predefined gradients & colors
└── public/
```

### Data Flow

```
User pastes tweet URL
    → SearchBar extracts tweet ID
    → GET /api/tweet/[id]
    → lib/syndication.js fetches from cdn.syndication.twimg.com
    → Tweet component renders with customizable styling
    → dom-to-image-more exports to PNG/JPEG/SVG
```

### Key Design Decisions

- **No API keys required**: Uses Twitter's public Syndication API (`cdn.syndication.twimg.com`)
- **App Router**: Next.js 14 with client components for interactivity
- **Theme support**: next-themes with dark/light mode
- **Image export**: dom-to-image-more with 1.8x scale for quality

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| React | 18.2 |
| Styling | TailwindCSS 3.4 |
| Theming | next-themes |
| Icons | react-icons |
| Image Export | dom-to-image-more + file-saver |
| Date Formatting | date-fns |

## Features

- Tweet fetching via Syndication API (no auth)
- 19 gradient backgrounds + solid colors
- Card theme presets (Light, Dark, Blue, etc.)
- Text size adjustment (XS to XL)
- Image size presets (Instagram, Facebook, WhatsApp, Twitter)
- Card opacity control
- Show/hide metrics (likes, retweets, replies, date, source)
- Export as PNG, JPEG, or SVG
- Dark/light mode for the app UI

## Legacy Projects

The repository also contains two older implementations (for reference only):
- `tweetsnap/` - Original fork using Twitter API v2 (requires Bearer Token)
- `tweet-saver/` - Earlier version with multi-strategy fetching

These are superseded by the unified `xshare/` project.
