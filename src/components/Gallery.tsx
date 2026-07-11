import { useState } from "react";
import { useScrollReveal } from "~/hooks/useScrollReveal";

const galleryItems = [
  {
    label: "Restaurant Ambiance",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    size: "col-span-2 row-span-2",
  },
  {
    label: "Signature Dishes",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
    size: "col-span-1 row-span-1",
  },
  {
    label: "Dine-in Experience",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
    size: "col-span-1 row-span-1",
  },
  {
    label: "The Secret Dinner Table",
    image: "https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=800&q=80",
    size: "col-span-1 row-span-1",
  },
  {
    label: "Desserts & Beverages",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&q=80",
    size: "col-span-1 row-span-1",
  },
  {
    label: "Behind the Scenes",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    size: "col-span-1 row-span-1",
  },
];

export default function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState("");
  const [lightboxLabel, setLightboxLabel] = useState("");
  const { ref: sectionRef, isRevealed } = useScrollReveal<HTMLElement>();

  const openLightbox = (image: string, label: string) => {
    setLightboxImage(image);
    setLightboxLabel(label);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = "";
  };

  return (
    <section id="gallery" ref={sectionRef} className="relative py-24 sm:py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-eerie-950 via-eerie-950 to-transparent pointer-events-none" />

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
            Gallery
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mt-4 mb-4">
            A Visual{" "}
            <span className="bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">
              Journey
            </span>
          </h2>
          <p className="text-eerie-400 font-body max-w-2xl mx-auto">
            Step into our world — where every dish is art, every corner tells a story
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[180px]">
          {galleryItems.map((item, i) => (
            <div
              key={item.label}
              className={`${item.size} relative rounded-xl overflow-hidden group cursor-pointer ${isRevealed ? "revealed" : ""}`}
              style={{
                opacity: isRevealed ? 1 : 0,
                transform: isRevealed ? "translateY(0)" : "translateY(30px)",
                transition: `opacity 0.6s ease-out ${0.1 + i * 0.08}s, transform 0.6s ease-out ${0.1 + i * 0.08}s`,
              }}
              onClick={() => openLightbox(item.image, item.label)}
            >
              <img
                src={item.image}
                alt={item.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-eerie-950/80 via-transparent to-eerie-950/20 opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

              {/* Content */}
              <div className="absolute inset-0 p-5 flex flex-col justify-end">
                <span className="text-white/80 text-sm font-body group-hover:text-white transition-colors duration-300 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  {item.label}
                </span>
              </div>

              {/* Zoom icon */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="text-center mt-10">
          <a
            href="https://instagram.com/thesecretkitchen.rajkot"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-eerie-400 hover:text-gold-400 transition-colors duration-300 font-body text-sm"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
            </svg>
            Follow us @thesecretkitchen.rajkot
          </a>
        </div>
      </div>

      {/* Lightbox */}
      <div
        className={`lightbox-overlay ${lightboxOpen ? "active" : ""}`}
        onClick={closeLightbox}
      >
        <button
          onClick={closeLightbox}
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        {lightboxImage && (
          <img
            src={lightboxImage.replace("w=800", "w=1200")}
            alt={lightboxLabel}
            className="lightbox-image"
            onClick={(e) => e.stopPropagation()}
          />
        )}
        {lightboxLabel && (
          <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 font-body text-sm">
            {lightboxLabel}
          </p>
        )}
      </div>
    </section>
  );
}