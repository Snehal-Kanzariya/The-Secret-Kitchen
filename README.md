# The Secret Kitchen 🍽️

A stunning, lightning-fast restaurant website for **The Secret Kitchen** — a premium fusion restaurant in Rajkot, Gujarat serving Indian, Italian, Mexican & Thai cuisine.

## 🚀 Features

- **Hero Section** — Full-screen with parallax background, mouse-responsive tilt, animated UI elements
- **About Us** — Restaurant story with animated counters (4+ cuisines, 50+ dishes, 1500+ happy customers)
- **Menu Highlights** — 3D tilt cards, auto-rotating carousel of top dishes, real food images
- **Gallery** — Interactive lightbox gallery with zoom effects
- **Location & Hours** — Google Maps embed, contact info, feature badges
- **Instagram Feed** — Social proof section
- **Interactive Effects** — Glowing cursor orb, scroll-triggered reveals, noise texture overlay, back-to-top button

## 🛠️ Tech Stack

- **Framework:** [TanStack Start](https://tanstack.com/start) (React + Vite + SSR)
- **Styling:** Tailwind CSS v4 with custom theme tokens
- **Fonts:** Playfair Display (headings) + Inter (body)
- **Animations:** CSS animations, IntersectionObserver, 3D transforms
- **Images:** Unsplash (placeholder), Google Maps embed

## 📋 Prerequisites

- [Bun](https://bun.sh) v1.x

## 🏗️ Development

```bash
# Install dependencies
bun install

# Start dev server
bun run dev

# Build for production
bun run build

# Build & publish (port 3000)
bun run publish
```

## 📁 Project Structure

```
src/
├── components/     # React components (Hero, AboutUs, MenuHighlights, etc.)
├── hooks/          # Custom hooks (useScrollReveal, useAnimatedCounter)
├── routes/         # TanStack Router pages
├── styles/         # Tailwind CSS with custom theme
├── router.tsx      # Router configuration
└── db.ts           # Database helper
```

## 🌐 Live Site

The site runs on port 3000 during development and is published via `bun run publish`.

## 📞 Contact

- **Address:** 150 Feet Ring Rd, Shastri Nagar, Rajkot, Gujarat 360007
- **Phone:** 076009 17009
- **Instagram:** @thesecretkitchen.rajkot

## 📄 License

All rights reserved. The Secret Kitchen © 2024