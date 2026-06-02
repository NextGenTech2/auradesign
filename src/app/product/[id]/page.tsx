"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useSpec } from "@/context/SpecContext";
import { PRODUCTS, Product } from "@/data/db";

export default function ProductDetail() {
  const { id } = useParams();
  const router = useRouter();
  const { addToSpec, toggleFavorite, favorites, addToast } = useSpec();

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [selectedFinish, setSelectedFinish] = useState<string>("");
  const [isSpecsOpen, setIsSpecsOpen] = useState(true);
  const [isSustainOpen, setIsSustainOpen] = useState(false);

  // Load product from database
  useEffect(() => {
    if (id) {
      const match = PRODUCTS.find((p) => p.id === id);
      if (match) {
        setProduct(match);
        setSelectedImage(match.images[0]);
        setSelectedFinish(match.finishes[0].name);
      } else {
        // Fallback or redirect if product not found
        router.replace("/catalog");
      }
    }
  }, [id, router]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <span className="material-symbols-outlined text-4xl animate-spin text-primary">sync</span>
      </div>
    );
  }

  // Get paired recommendation objects
  const pairings = PRODUCTS.filter((p) => product.recommendedPairings.includes(p.id));

  const handleAddSpecClick = () => {
    addToSpec(product, selectedFinish);
  };

  const isFavorite = favorites.includes(product.id);

  return (
    <>
      <Navbar />

      <main className="max-w-[1440px] mx-auto px-4 md:px-20 py-12 flex-grow">
        {/* Breadcrumb */}
        <nav className="mb-12 flex items-center gap-2 text-on-surface-variant font-label-sm text-label-sm uppercase tracking-widest">
          <Link href="/catalog" className="hover:text-primary transition-colors">
            Catalog
          </Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="hover:text-primary transition-colors cursor-pointer">
            {product.category}
          </span>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-primary font-bold">{product.title}</span>
        </nav>

        {/* Hero Product Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-24 items-start">
          {/* Image Gallery Cluster */}
          <div className="lg:col-span-7 space-y-6">
            <div className="aspect-[4/5] bg-surface-container overflow-hidden border border-outline-variant/30 relative">
              <img
                src={selectedImage}
                alt={product.title}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-102"
              />
              <button
                onClick={() => toggleFavorite(product.id)}
                className="absolute top-4 right-4 w-12 h-12 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors cursor-pointer"
              >
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    isFavorite ? "text-error" : "text-on-surface-variant"
                  }`}
                  style={{ fontVariationSettings: isFavorite ? "'FILL' 1" : "'FILL' 0" }}
                >
                  favorite
                </span>
              </button>
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`aspect-square bg-surface-container overflow-hidden border transition-all cursor-pointer ${
                      selectedImage === img ? "border-primary scale-[0.98]" : "border-outline-variant/30 hover:opacity-90"
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details Specs */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-8">
            <div className="space-y-3">
              <span className="font-label-md text-label-md text-secondary tracking-[0.2em] uppercase">
                {product.brand} Premium
              </span>
              <h1 className="font-display text-headline-lg-mobile md:text-headline-lg leading-tight text-primary">
                {product.title}
              </h1>
              <p className="font-display text-headline-md text-primary font-bold">
                {product.priceFormatted}
              </p>
            </div>

            <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed">
              {product.description}
            </p>

            {/* Finish Configuration */}
            <div className="space-y-4 border-t border-outline-variant/20 pt-6">
              <span className="font-label-md text-label-md block text-primary uppercase tracking-wider">
                Select Finish: <span className="font-bold">{selectedFinish}</span>
              </span>
              <div className="flex gap-3">
                {product.finishes.map((fin) => (
                  <button
                    key={fin.name}
                    onClick={() => setSelectedFinish(fin.name)}
                    className={`w-10 h-10 rounded-full border-2 transition-all cursor-pointer ${
                      selectedFinish === fin.name ? "border-primary scale-110" : "border-outline-variant"
                    }`}
                    style={{ backgroundColor: fin.hex }}
                    title={fin.name}
                  />
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-4">
              <button
                onClick={handleAddSpecClick}
                className="flex-1 bg-primary text-on-primary font-label-md text-label-md py-5 hover:opacity-90 transition-opacity tracking-wider cursor-pointer"
              >
                ADD TO SPECIFICATION LIST
              </button>
              <button
                onClick={() => toggleFavorite(product.id)}
                className="w-16 flex items-center justify-center border border-outline hover:bg-surface-container transition-colors cursor-pointer"
              >
                <span
                  className={`material-symbols-outlined ${isFavorite ? "text-error" : ""}`}
                  style={{ fontVariationSettings: isFavorite ? "'FILL' 1" : "'FILL' 0" }}
                >
                  favorite
                </span>
              </button>
            </div>

            {/* Accordions */}
            <div className="border-t border-outline-variant/30 pt-4">
              {/* Technical Specifications */}
              <div className="border-b border-outline-variant/30 py-4">
                <button
                  onClick={() => setIsSpecsOpen(!isSpecsOpen)}
                  className="flex justify-between items-center w-full cursor-pointer list-none outline-none"
                >
                  <span className="font-label-md text-label-md uppercase tracking-wider text-primary">
                    Technical Specifications
                  </span>
                  <span
                    className={`material-symbols-outlined transition-transform duration-300 ${
                      isSpecsOpen ? "rotate-180" : ""
                    }`}
                  >
                    expand_more
                  </span>
                </button>
                {isSpecsOpen && (
                  <div className="pt-6 grid grid-cols-2 gap-y-4 font-sans text-body-md text-on-surface-variant transition-all">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <React.Fragment key={key}>
                        <span className="font-semibold text-primary">{key}</span>
                        <span>{key === "Material" && selectedFinish ? `${value} (${selectedFinish})` : value}</span>
                      </React.Fragment>
                    ))}
                  </div>
                )}
              </div>

              {/* Sustainability Accordion */}
              <div className="border-b border-outline-variant/30 py-4">
                <button
                  onClick={() => setIsSustainOpen(!isSustainOpen)}
                  className="flex justify-between items-center w-full cursor-pointer list-none outline-none"
                >
                  <span className="font-label-md text-label-md uppercase tracking-wider text-primary">
                    Sustainability & Performance
                  </span>
                  <span
                    className={`material-symbols-outlined transition-transform duration-300 ${
                      isSustainOpen ? "rotate-180" : ""
                    }`}
                  >
                    expand_more
                  </span>
                </button>
                {isSustainOpen && (
                  <div className="pt-6 font-sans text-body-md text-on-surface-variant leading-relaxed">
                    {product.sustainability}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* AI Pairings / Bento Recommendations */}
        {pairings.length > 0 && (
          <section className="mb-32">
            <div className="flex justify-between items-end mb-12 border-b border-outline-variant/20 pb-4">
              <div>
                <h2 className="font-display text-headline-md text-primary mb-2">
                  AI Recommendations
                </h2>
                <p className="font-sans text-body-md text-on-surface-variant">
                  Intelligent pairings based on {product.title}'s architectural geometry.
                </p>
              </div>
              <span className="material-symbols-outlined text-secondary text-[40px] animate-pulse">
                auto_awesome
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pairings.map((pairing) => (
                <div
                  key={pairing.id}
                  className="bg-surface-container-lowest p-6 border border-outline-variant/30 flex flex-col group cursor-pointer hover:shadow-md transition-all duration-300"
                >
                  <div className="aspect-square mb-6 overflow-hidden border border-outline-variant/20">
                    <img
                      src={pairing.images[0]}
                      alt={pairing.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <span className="font-label-sm text-label-sm text-secondary mb-1">
                    {pairing.category}
                  </span>
                  <h4 className="font-display text-base font-bold text-primary mb-4 truncate">
                    {pairing.title}
                  </h4>
                  <div className="flex justify-between items-center mt-auto">
                    <span className="font-sans text-sm font-semibold">{pairing.priceFormatted}</span>
                    <Link
                      href={`/product/${pairing.id}`}
                      className="text-primary hover:text-secondary text-xs font-bold uppercase tracking-wider flex items-center gap-1"
                    >
                      EXPLORE PAIRING
                      <span className="material-symbols-outlined text-xs">arrow_forward</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Brand Curation Heritage */}
        <section className="py-24 border-t border-outline-variant/30">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <span className="font-label-md text-label-md text-secondary tracking-widest uppercase block">
                Heritage & Precision
              </span>
              <h2 className="font-display text-headline-lg text-primary">
                {product.brand}: The Art of Curation
              </h2>
              <div className="space-y-4 font-sans text-body-lg text-on-surface-variant leading-relaxed">
                <p>
                  With a presence in over 45 countries, {product.brand} has redefined the global bathroom experience through its commitment to excellence, innovation, and design leadership.
                </p>
                <p>
                  Every piece in our catalog is a testament to architectural precision, engineered in state-of-the-art facilities that prioritize environmental sustainability alongside uncompromising performance.
                </p>
              </div>
              <div className="mt-12 flex gap-12 pt-4">
                <div>
                  <p className="font-display text-headline-md text-primary">60+</p>
                  <p className="font-label-sm text-label-sm uppercase text-on-surface-variant font-semibold">
                    Years of Heritage
                  </p>
                </div>
                <div>
                  <p className="font-display text-headline-md text-primary">12</p>
                  <p className="font-label-sm text-label-sm uppercase text-on-surface-variant font-semibold">
                    Design Awards
                  </p>
                </div>
                <div>
                  <p className="font-display text-headline-md text-primary">100%</p>
                  <p className="font-label-sm text-label-sm uppercase text-on-surface-variant font-semibold">
                    Quality Tested
                  </p>
                </div>
              </div>
            </div>

            <div className="relative group overflow-hidden border border-outline-variant/30 aspect-[4/3] lg:aspect-auto lg:h-[500px]">
              <img
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1.5s] scale-102"
                alt="State-of-the-art architectural design studio"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBG4XrsEWKB7NBISMdrjiQBY4HzO5aDVT9APuuELLAP-p790_1qi4Zn3xZZnKuc5jmrShRnprCyQaDB5VraFK_pYfbwX6Ld3AYElIDjxVLtMQLKb3KVx3Vqxa1hDUqejmGO6d9FkyTaLLsw75_054BU9QYilxBtuqPD8BkbGmfLIvcUH7hVkd3vyl8i2uNbxrfQAmsm9xvjEBr_jyrqIQPtosQ1IRQutcwfgyZ6DFpxFWBHhzU-MY7yDHlQ6QoW151WCqKYO6kIZ9WW"
              />
              <div className="absolute inset-0 border-[20px] border-background/25 m-6"></div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
