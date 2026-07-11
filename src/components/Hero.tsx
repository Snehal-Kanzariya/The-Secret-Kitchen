import { useRef, useEffect, useState } from "react";
import { useScrollReveal } from "~/hooks/useScrollReveal";

const menuItems = [
  { name: "Dubai Platter", type: "Signature" },
  { name: "Bhujodi Paneer", type: "Indian Fusion" },
  { name: "Mexican Sizzler", type: "Mexican" },
  { name: "TSK Smokey Pizza", type: "Italian" },
  { name: "Thai Dish", type: "Thai" },
  { name: "Raspberry Punch", type: "Beverage" },
];

export default function Hero() {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [tagRevealed, setTagRevealed] = useState(false);

  // Parallax effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.scrollY;
        const parallax = scrolled * 0.35;
        parallaxRef.current.style.transform = `translateY(${parallax}px) scale(1.05)`;
      }
      // Fade out content on scroll
      if (contentRef.current) {
        const scrolled = window.scrollY;
        const opacity = Math.max(1 - scrolled / 500, 0);
        contentRef.current.style.opacity = String(opacity);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mouse parallax for hero
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };
    window.addEventListener("mousemove", handleMouse, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  // Staggered tag reveal on mount
  useEffect(() => {
    const timer = setTimeout(() => setTagRevealed(true), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Unsplash */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 transition-transform duration-200"
      >
        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1920&q=80"
          alt="Restaurant ambiance"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-eerie-950/85 via-eerie-950/70 to-eerie-950/90 z-10" />
        {/* Subtle gold gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 via-transparent to-gold-500/5 z-10" />
      </div>

      {/* Floating gold particles */}
      <div className="absolute inset-0 overflow-hidden z-10 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 bg-gold-400/40 rounded-full animate-float-slow"
            style={{
              top: `${10 + i * 12}%`,
              left: `${5 + i * 12}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${5 + i * 1.5}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-20 text-center px-6 max-w-5xl mx-auto"
        style={{
          transform: `translate(${mousePos.x * 8}px, ${mousePos.y * 8}px)`,
          transition: "transform 0.2s ease-out",
        }}
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold-500/30 bg-black/40 backdrop-blur-sm mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse-glow" />
          <span className="text-gold-300 text-xs sm:text-sm tracking-widest uppercase font-body">
            Now Open in Rajkot
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
          <span className="text-white text-shadow-lg">The Secret</span>
          <br />
          <span className="bg-gradient-to-r from-gold-300 via-gold-400 to-amber-300 bg-clip-text text-transparent text-shadow-lg">
            Kitchen
          </span>
        </h1>

        {/* Tagline */}
        <p className="text-lg sm:text-xl md:text-2xl text-eerie-200 font-body max-w-2xl mx-auto mb-4 text-shadow animate-slide-up-delayed">
          Where Indian soul meets Italian passion, Mexican fire & Thai spice
        </p>

        {/* Rating */}
        <div className="flex items-center justify-center gap-3 mb-10 text-sm font-body animate-slide-up-delayed">
          <div className="flex items-center gap-1 text-gold-400">
            <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="font-semibold">4.3</span>
          </div>
          <span className="text-eerie-500">|</span>
          <span className="text-eerie-400">1,477+ Reviews</span>
          <span className="text-eerie-500">|</span>
          <span className="text-eerie-400">₹400-600/person</span>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 animate-slide-up-delayed">
          <a
            href="#reserve"
            className="group relative inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-gold-500 to-gold-600 text-eerie-950 font-semibold rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/30 hover:scale-105 active:scale-95"
          >
            <span className="relative z-10">Reserve a Table</span>
            <svg className="relative z-10 w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>

          <a
            href="#order"
            className="group inline-flex items-center gap-2 px-8 py-4 border border-eerie-500/50 text-eerie-200 font-semibold rounded-xl hover:bg-white/10 hover:border-gold-500/50 transition-all duration-300 hover:scale-105 active:scale-95 backdrop-blur-sm bg-black/20"
          >
            Order Online
          </a>

          <a
            href="#menu"
            className="group inline-flex items-center gap-2 px-8 py-4 text-eerie-300 font-body hover:text-gold-400 transition-all duration-300"
          >
            View Menu
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>

        {/* Floating menu preview — staggered reveal */}
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {menuItems.map((item, i) => (
            <span
              key={item.name}
              className="px-4 py-2 rounded-full bg-black/30 backdrop-blur-sm border border-white/10 text-sm text-eerie-200 font-body hover:bg-gold-500/20 hover:border-gold-500/30 hover:text-gold-300 transition-all duration-300 cursor-default"
              style={{
                opacity: tagRevealed ? 1 : 0,
                transform: tagRevealed ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 0.5s ease-out ${0.8 + i * 0.08}s, transform 0.5s ease-out ${0.8 + i * 0.08}s, background 0.3s, border 0.3s, color 0.3s`,
              }}
            >
              {item.name}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <svg className="w-6 h-6 text-gold-500/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7" />
        </svg>
      </div>
    </section>
  );
}