import { useScrollReveal } from "~/hooks/useScrollReveal";
import { useAnimatedCounter } from "~/hooks/useAnimatedCounter";

function StatCounter({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const { ref, display } = useAnimatedCounter({ end, suffix, duration: 2000 });
  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl sm:text-4xl font-bold font-display text-gold-400">
        {display}
      </div>
      <div className="text-sm text-eerie-400 font-body mt-1">{label}</div>
    </div>
  );
}

export default function AboutUs() {
  const { ref: sectionRef, isRevealed } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image side */}
          <div className={`relative order-2 md:order-1 ${isRevealed ? "revealed" : ""}`}
            style={{
              opacity: isRevealed ? 1 : 0,
              transform: isRevealed ? "translateX(0)" : "translateX(-40px)",
              transition: "opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s",
            }}
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              {/* Real image from Unsplash */}
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80"
                alt="The Secret Kitchen interior"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-eerie-950/60 via-transparent to-eerie-950/20" />
              <div className="absolute inset-0 bg-gradient-to-br from-gold-500/10 via-transparent to-transparent" />
              {/* Overlay text */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-sm border border-white/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                  <span className="text-gold-300 text-xs font-body">Est. 2024</span>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border border-gold-500/10 rounded-full -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 border border-gold-500/10 rounded-full -z-10" />
          </div>

          {/* Content side */}
          <div className={`order-1 md:order-2 ${isRevealed ? "revealed" : ""}`}
            style={{
              opacity: isRevealed ? 1 : 0,
              transform: isRevealed ? "translateX(0)" : "translateX(40px)",
              transition: "opacity 0.8s ease-out 0.3s, transform 0.8s ease-out 0.3s",
            }}
          >
            <span className="text-gold-400 text-sm tracking-[0.2em] uppercase font-body">
              About Us
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold mt-4 mb-6 leading-tight">
              The Story Behind{" "}
              <span className="bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">
                The Secret
              </span>
            </h2>

            <div className="space-y-4 text-eerie-300 font-body leading-relaxed">
              <p className="text-lg">
                Nestled in the heart of Rajkot's Shastri Nagar, The Secret Kitchen
                was born from a simple belief — that the best meals are the ones
                that surprise you.
              </p>
              <p>
                Our chefs journeyed across four culinary worlds — from the spice
                markets of India to the rustic kitchens of Italy, from the vibrant
                taquerias of Mexico to the aromatic street stalls of Thailand — and
                brought back the flavors that moved them most.
              </p>
              <p>
                The result? A menu where butter chicken meets pasta, where paneer
                tikka shares a plate with sizzling fajitas, and where a secret
                blend of spices creates something entirely new. Every dish tells
                a story of culinary exploration.
              </p>
            </div>

            {/* Animated Stats */}
            <div className="grid grid-cols-3 gap-8 mt-10 pt-10 border-t border-white/10">
              <StatCounter end={4} suffix="+" label="Cuisines" />
              <StatCounter end={50} suffix="+" label="Dishes" />
              <StatCounter end={1500} suffix="+" label="Happy Customers" />
            </div>

            {/* Special event highlight */}
            <div className="mt-8 p-4 rounded-xl bg-gold-500/5 border border-gold-500/20">
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-gold-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                </svg>
                <div>
                  <p className="text-gold-300 font-display font-semibold">The Secret Dinner Table</p>
                  <p className="text-eerie-400 text-sm font-body mt-1">
                    A curated one-night dining experience — reserve your seat for an unforgettable evening
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}