import { useState, useEffect, useRef, useCallback } from "react";
import { useScrollReveal } from "~/hooks/useScrollReveal";

const popularItems = [
  {
    name: "Dubai Platter",
    cuisine: "Signature",
    price: "₹599",
    description: "A lavish fusion platter combining the finest Indian & Arabic flavors",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
    accent: "bg-amber-500",
    tag: "Bestseller",
  },
  {
    name: "Bhujodi Paneer",
    cuisine: "Indian Fusion",
    price: "₹349",
    description: "Cottage cheese in a rich, spiced gravy with traditional Bhujodi flair",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&q=80",
    accent: "bg-emerald-500",
    tag: "Popular",
  },
  {
    name: "Mexican Sizzler",
    cuisine: "Mexican",
    price: "₹449",
    description: "Sizzling platter of grilled veggies, beans & cheese on a hot stone",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800&q=80",
    accent: "bg-red-500",
    tag: "Must Try",
  },
  {
    name: "TSK Smokey Pizza",
    cuisine: "Italian",
    price: "₹399",
    description: "Wood-fired pizza with a smoky twist — our signature creation",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
    accent: "bg-orange-500",
    tag: "Signature",
  },
  {
    name: "Amritsari Paneer",
    cuisine: "Indian Fusion",
    price: "₹329",
    description: "Crispy Amritsari-style paneer with tangy chutneys & salad",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800&q=80",
    accent: "bg-yellow-500",
    tag: "Classic",
  },
  {
    name: "Thai Dish",
    cuisine: "Thai",
    price: "₹379",
    description: "Aromatic Thai curry with coconut milk, fresh herbs & exotic spices",
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800&q=80",
    accent: "bg-teal-500",
    tag: "Aromatic",
  },
  {
    name: "Italian Platter",
    cuisine: "Italian",
    price: "₹549",
    description: "Curated selection of Italian antipasti, pastas & wood-fired breads",
    image: "https://images.unsplash.com/photo-1576402187878-974f70c890a5?w=800&q=80",
    accent: "bg-blue-500",
    tag: "Shareable",
  },
  {
    name: "Raspberry Punch",
    cuisine: "Beverage",
    price: "₹199",
    description: "Refreshing blend of fresh raspberries with a hint of mint & lime",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&q=80",
    accent: "bg-pink-500",
    tag: "Refreshing",
  },
  {
    name: "Mozzarella Cheese Ball Curry",
    cuisine: "Fusion Special",
    price: "₹379",
    description: "Indo-Italian masterpiece — mozzarella dumplings in rich tomato gravy",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
    accent: "bg-purple-500",
    tag: "Unique",
  },
  {
    name: "Pizza Chat",
    cuisine: "Fusion",
    price: "₹249",
    description: "A fun fusion — pizza toppings meet Indian chaat flavors",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
    accent: "bg-rose-500",
    tag: "Fun",
  },
  {
    name: "Cranberry Cotton Candy Juice",
    cuisine: "Beverage",
    price: "₹179",
    description: "Visual stunner — cotton candy dissolves into tangy cranberry juice",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&q=80",
    accent: "bg-fuchsia-500",
    tag: "Insta-Worthy",
  },
  {
    name: "Broccoli Almond Soup",
    cuisine: "Starters",
    price: "₹199",
    description: "Velvety broccoli soup with crushed almonds & cream swirl",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80",
    accent: "bg-lime-500",
    tag: "Healthy",
  },
];

const carouselDishes = popularItems.slice(0, 5);

export default function MenuHighlights() {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const [tilt, setTilt] = useState<{ [key: number]: { x: number; y: number } }>({});
  const [carouselIndex, setCarouselIndex] = useState(0);
  const { ref: sectionRef, isRevealed } = useScrollReveal<HTMLElement>();
  const carouselRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();

  // Auto-carousel
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % carouselDishes.length);
    }, 4000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const handleDotClick = (index: number) => {
    setCarouselIndex(index);
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % carouselDishes.length);
    }, 4000);
  };

  // 3D Tilt handlers
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>, index: number) => {
      const card = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - card.left) / card.width - 0.5;
      const y = (e.clientY - card.top) / card.height - 0.5;
      setTilt((prev) => ({
        ...prev,
        [index]: { x: x * 20, y: y * -20 },
      }));
    },
    []
  );

  const handleMouseLeave = useCallback((index: number) => {
    setTilt((prev) => ({ ...prev, [index]: { x: 0, y: 0 } }));
  }, []);

  return (
    <section id="menu" ref={sectionRef} className="relative py-24 sm:py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold-500/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        {/* Section header */}
        <div className={`text-center mb-16 ${isRevealed ? "revealed" : ""}`}
          style={{
            opacity: isRevealed ? 1 : 0,
            transform: isRevealed ? "translateY(0)" : "translateY(40px)",
            transition: "opacity 0.8s ease-out, transform 0.8s ease-out",
          }}
        >
          <span className="text-gold-400 text-sm tracking-[0.2em] uppercase font-body">
            Our Menu
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mt-4 mb-4">
            Popular{" "}
            <span className="bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">
              Highlights
            </span>
          </h2>
          <p className="text-eerie-400 font-body max-w-2xl mx-auto">
            A curated selection of our most beloved dishes — each one a fusion masterpiece
            crafted by our chefs
          </p>
        </div>

        {/* === AUTO-CAROUSEL === */}
        <div className={`mb-16 ${isRevealed ? "revealed" : ""}`}
          style={{
            opacity: isRevealed ? 1 : 0,
            transition: "opacity 0.8s ease-out 0.2s",
          }}
        >
          <div className="relative rounded-2xl overflow-hidden bg-eerie-900 border border-white/5">
            <div
              ref={carouselRef}
              className="carousel-track"
              style={{ transform: `translateX(-${carouselIndex * 100}%)` }}
            >
              {carouselDishes.map((dish) => (
                <div key={dish.name} className="carousel-slide">
                  <div className="relative h-64 sm:h-80 md:h-96">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-eerie-950/90 via-eerie-950/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium text-white ${dish.accent}`}>
                              {dish.tag}
                            </span>
                            <span className="text-eerie-400 text-xs uppercase tracking-wider font-body">
                              {dish.cuisine}
                            </span>
                          </div>
                          <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                            {dish.name}
                          </h3>
                          <p className="text-eerie-300 font-body text-sm mt-1 max-w-lg">
                            {dish.description}
                          </p>
                        </div>
                        <span className="text-gold-400 font-display text-2xl font-bold shrink-0 ml-4">
                          {dish.price}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel controls */}
            <div className="absolute bottom-4 right-4 flex items-center gap-2 z-10">
              {carouselDishes.map((_, i) => (
                <button
                  key={i}
                  onClick={() => handleDotClick(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === carouselIndex
                      ? "bg-gold-400 w-8"
                      : "bg-white/30 hover:bg-white/50"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* === MENU GRID === */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 stagger-children">
          {popularItems.map((item, index) => (
            <div
              key={item.name}
              className={`tilt-card stagger-item ${isRevealed ? "revealed" : ""}`}
              style={{
                opacity: isRevealed ? 1 : 0,
                transform: isRevealed
                  ? "translateY(0)"
                  : "translateY(30px)",
                transition: `opacity 0.6s ease-out ${0.1 + index * 0.05}s, transform 0.6s ease-out ${0.1 + index * 0.05}s`,
              }}
              onMouseMove={(e) => handleMouseMove(e, index)}
              onMouseLeave={() => handleMouseLeave(index)}
            >
              <div
                className="tilt-card-inner relative rounded-2xl overflow-hidden cursor-pointer group"
                style={{
                  transform: tilt[index]
                    ? `rotateX(${tilt[index].y}deg) rotateY(${tilt[index].x}deg)`
                    : "rotateX(0deg) rotateY(0deg)",
                  transition: tilt[index] ? "none" : "transform 0.5s ease-out",
                }}
              >
                <div className="relative h-72 overflow-hidden">
                  {/* Real image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-eerie-950/95 via-eerie-950/40 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 via-transparent to-transparent" />

                  {/* Top section */}
                  <div className="absolute top-3 left-3 right-3 flex items-start justify-between z-10">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium text-white ${item.accent} shadow-lg`}>
                      {item.tag}
                    </span>
                    <span className="text-eerie-300 text-xs uppercase tracking-wider font-body bg-black/40 px-2 py-1 rounded-full backdrop-blur-sm">
                      {item.cuisine}
                    </span>
                  </div>

                  {/* Content at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 z-10 tilt-card-content">
                    <div className="flex items-end justify-between mb-1">
                      <h3 className="font-display text-lg font-bold text-white group-hover:text-gold-300 transition-colors duration-300">
                        {item.name}
                      </h3>
                      <span className="text-gold-400 font-semibold font-body text-base">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-eerie-400 text-xs font-body leading-relaxed line-clamp-2 group-hover:text-eerie-300 transition-colors duration-300">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View full menu CTA */}
        <div className="text-center mt-12">
          <a
            href="#full-menu"
            className="inline-flex items-center gap-2 px-8 py-4 border border-gold-500/30 text-gold-400 rounded-xl font-body hover:bg-gold-500/10 transition-all duration-300 group"
          >
            View Full Menu
            <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}