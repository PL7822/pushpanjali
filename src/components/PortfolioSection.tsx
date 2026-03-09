import { useState, useEffect } from "react";
import { X } from "lucide-react";

import weddingImg1 from "@/assets/Wedding1.webp";
import weddingImg2 from "@/assets/Wedding2.webp";
import weddingImg3 from "@/assets/Wedding3.webp";

import preweddingImg1 from "@/assets/pre-wedding1.webp";
import preweddingImg2 from "@/assets/pre-wedding2.jpg";
import preweddingImg3 from "@/assets/pre-wedding3.jpg";
import preweddingImg4 from "@/assets/pre-wedding4.webp";

import babyImg from "@/assets/baby1.webp";
import baby2Img from "@/assets/baby2.webp";
import baby3Img from "@/assets/baby3.webp";
import baby4Img from "@/assets/baby4.webp";
import baby5Img from "@/assets/baby5.webp";

const categories = ["All", "Wedding", "Pre Wedding", "Maternity", "Baby Shoot", "Portrait"];

const galleryItems = [
  { src: weddingImg1, category: "Wedding", title: "Wedding Bliss" },
  { src: weddingImg2, category: "Wedding", title: "Wedding Bliss" },
  { src: weddingImg3, category: "Wedding", title: "Wedding Bliss" },

  { src: preweddingImg1, category: "Pre Wedding", title: "Golden Hour Love" },
  { src: preweddingImg2, category: "Pre Wedding", title: "Golden Hour Love" },
  { src: preweddingImg3, category: "Pre Wedding", title: "Golden Hour Love" },
  { src: preweddingImg4, category: "Pre Wedding", title: "Golden Hour Love" },

  { src: babyImg, category: "Baby Shoot", title: "Little Wonder" },
  { src: baby2Img, category: "Baby Shoot", title: "Little Wonder" },
  { src: baby3Img, category: "Baby Shoot", title: "Little Wonder" },
  { src: baby4Img, category: "Baby Shoot", title: "Little Wonder" },
  { src: baby5Img, category: "Baby Shoot", title: "Little Wonder" }
];

const PortfolioSection = () => {

  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxImg, setLightboxImg] = useState(null);
  const [showAllMobile, setShowAllMobile] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);


  }, []);

  const filtered =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter(item => item.category === activeCategory);

  const visibleItems =
    isMobile && !showAllMobile
      ? filtered.slice(0, 4)
      : filtered;

  return (<section id="portfolio" className="section-padding bg-background"> <div className="container mx-auto">


    {/* Title */}
    <div className="text-center mb-16">
      <p className="text-sm uppercase tracking-[0.3em] text-gold mb-4">
        Portfolio
      </p>

      <h2 className="font-display text-4xl md:text-5xl font-light text-foreground">
        Our <span className="italic">Gallery</span>
      </h2>
    </div>

    {/* Category Filters */}
    <div className="flex flex-wrap justify-center gap-3 mb-12">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => {
            setActiveCategory(cat);
            setShowAllMobile(false);
          }}
          className={`px-5 py-2 text-xs uppercase tracking-[0.2em] border transition-all duration-300 ${activeCategory === cat
            ? "border-gold bg-gold text-primary-foreground"
            : "border-border text-muted-foreground hover:border-gold hover:text-gold"
            }`}
        >
          {cat}
        </button>
      ))}
    </div>

    {/* Coming Soon */}
    {filtered.length === 0 ? (
      <div className="text-center py-20">
        <p className="text-gold uppercase tracking-[0.3em] text-sm mb-3">
          Coming Soon
        </p>

        <p className="text-muted-foreground">
          Photos for this category will be added soon.
        </p>
      </div>
    ) : (

      <>
        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">

          {visibleItems.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden cursor-pointer aspect-[4/5]"
              onClick={() => setLightboxImg(item.src)}
            >

              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/60 transition-all duration-500 flex items-center justify-center">

                <div className="text-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">

                  <p className="text-xs uppercase tracking-[0.3em] text-gold mb-2">
                    {item.category}
                  </p>

                  <p className="font-display text-xl text-foreground">
                    {item.title}
                  </p>

                </div>

              </div>

            </div>
          ))}

        </div>

        {/* See More Mobile */}
        {isMobile && filtered.length > 4 && !showAllMobile && (

          <div className="text-center mt-10">

            <button
              onClick={() => setShowAllMobile(true)}
              className="px-6 py-2 border border-gold text-gold text-xs uppercase tracking-[0.2em] hover:bg-gold hover:text-primary-foreground transition-all"
            >
              See More
            </button>

          </div>

        )}

      </>

    )}

  </div>

    {/* Lightbox */}
    {lightboxImg && (

      <div
        className="fixed inset-0 z-50 bg-background/95 flex items-center justify-center p-4"
        onClick={() => setLightboxImg(null)}
      >

        <button
          className="absolute top-6 right-6 text-foreground/70 hover:text-gold"
          onClick={() => setLightboxImg(null)}
        >
          <X size={32} />
        </button>

        <img
          src={lightboxImg}
          alt="Gallery preview"
          className="max-w-full max-h-[85vh] object-contain"
          onClick={(e) => e.stopPropagation()}
        />

      </div>

    )}

  </section>


  );
};

export default PortfolioSection;
