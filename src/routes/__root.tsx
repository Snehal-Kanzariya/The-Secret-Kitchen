import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "~/styles/app.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title:
          "The Secret Kitchen — Best Fusion Restaurant in Rajkot | Indian, Italian, Mexican & Thai",
      },
      {
        name: "description",
        content:
          "Experience the finest fusion cuisine at The Secret Kitchen in Shastri Nagar, Rajkot. Indian, Italian, Mexican & Thai dishes crafted to perfection. Reserve your table today!",
      },
      {
        name: "keywords",
        content:
          "The Secret Kitchen, Rajkot restaurant, fusion cuisine, Shastri Nagar, Indian Italian Mexican Thai, best restaurant Rajkot, Dubai Platter, Bhujodi Paneer",
      },
      { name: "author", content: "The Secret Kitchen" },
      { name: "geo.region", content: "IN-GJ" },
      { name: "geo.placename", content: "Rajkot" },
      { name: "geo.position", content: "22.2735;70.7546" },
      { name: "ICBM", content: "22.2735, 70.7546" },

      // Open Graph
      { property: "og:title", content: "The Secret Kitchen — Best Fusion Restaurant in Rajkot" },
      {
        property: "og:description",
        content:
          "Indian, Italian, Mexican & Thai fusion cuisine in Shastri Nagar, Rajkot. Reserve your table at The Secret Kitchen.",
      },
      { property: "og:type", content: "restaurant" },
      { property: "og:url", content: "https://thesecretkitchenrajkot.in" },
      { property: "og:site_name", content: "The Secret Kitchen" },

      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "The Secret Kitchen — Best Fusion Restaurant in Rajkot" },
      {
        name: "twitter:description",
        content:
          "Indian, Italian, Mexican & Thai fusion cuisine in Shastri Nagar, Rajkot.",
      },

      // Restaurant-specific structured data hints
      { name: "restaurant:cuisine", content: "Indian" },
      { name: "restaurant:cuisine", content: "Italian" },
      { name: "restaurant:cuisine", content: "Mexican" },
      { name: "restaurant:cuisine", content: "Thai" },
      { name: "restaurant:phone", content: "+9107600917009" },
      { name: "restaurant:address", content: "150 Feet Ring Rd, Shastri Nagar, Rajkot, Gujarat 360007" },
      { name: "restaurant:price_range", content: "₹400-600" },

      // Canonical URL
      { rel: "canonical", href: "https://thesecretkitchenrajkot.in" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },

      // Google Fonts: Playfair Display + Inter
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500&display=swap",
      },

      // Favicon
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
    ],
  }),
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center bg-eerie-950">
      <div className="text-center">
        <h1 className="font-display text-6xl font-bold text-gold-400 mb-4">404</h1>
        <p className="text-eerie-300 font-body mb-6">Page not found</p>
        <a
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gold-500 text-eerie-950 rounded-xl font-semibold font-body hover:bg-gold-400 transition-colors"
        >
          Back to Home
        </a>
      </div>
    </div>
  ),
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-eerie-950 noise-overlay">
        {children}
        <Scripts />
      </body>
    </html>
  );
}