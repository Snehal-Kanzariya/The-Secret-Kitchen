import { useState, useEffect, useCallback } from "react";
import { createFileRoute } from "@tanstack/react-router";
import Hero from "~/components/Hero";
import AboutUs from "~/components/AboutUs";
import MenuHighlights from "~/components/MenuHighlights";
import Gallery from "~/components/Gallery";
import LocationHours from "~/components/LocationHours";
import InstagramFeed from "~/components/InstagramFeed";
import Footer from "~/components/Footer";

export const Route = createFileRoute("/")({
  component: Home,
});

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

/** Glowing cursor orb that follows the mouse */
function CursorOrb() {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [visible, setVisible] = useState(false);

  const handleMouse = useCallback((e: MouseEvent) => {
    setPos({ x: e.clientX, y: e.clientY });
    setVisible(true);
  }, []);

  const handleLeave = useCallback(() => {
    setVisible(false);
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouse, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("mousemove", handleMouse);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [handleMouse, handleLeave]);

  return (
    <div
      className="cursor-orb"
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        opacity: visible ? 1 : 0,
      }}
    />
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-eerie-950/90 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a
            href="#home"
            className="font-display text-xl font-bold"
          >
            <span className="bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">
              Secret
            </span>
            <span className="text-white"> Kitchen</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-eerie-300 font-body hover:text-gold-400 transition-colors duration-300 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-gold-500 after:scale-x-0 after:origin-center after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#reserve"
              className="px-5 py-2.5 bg-gradient-to-r from-gold-500 to-gold-600 text-eerie-950 text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-gold-500/20 transition-all duration-300"
            >
              Reserve a Table
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 text-eerie-300 hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 py-4 bg-eerie-950/95 backdrop-blur-xl border-t border-white/5 space-y-1">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 rounded-xl text-eerie-300 font-body hover:bg-white/5 hover:text-gold-400 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#reserve"
            onClick={() => setMobileOpen(false)}
            className="block px-4 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-eerie-950 font-semibold text-center mt-3"
          >
            Reserve a Table
          </a>
        </div>
      </div>
    </nav>
  );
}

function Home() {
  return (
    <div className="bg-eerie-950 text-white">
      <CursorOrb />
      <Navbar />
      <main>
        <Hero />
        <AboutUs />
        <MenuHighlights />
        <Gallery />
        <LocationHours />
        <InstagramFeed />
      </main>
      <Footer />

      {/* Floating mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-gradient-to-t from-eerie-950 via-eerie-950/95 to-transparent pt-8 pb-4 px-4 pointer-events-none">
        <div className="flex gap-3 pointer-events-auto">
          <a
            href="tel:07600917009"
            className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl border border-eerie-600 text-eerie-200 font-semibold text-sm font-body hover:bg-white/5 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            Call
          </a>
          <a
            href="#reserve"
            className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-eerie-950 font-semibold text-sm font-body shadow-lg shadow-gold-500/20"
          >
            Reserve
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}