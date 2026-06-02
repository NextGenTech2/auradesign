"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { SHOWCASES, PRODUCTS, ProjectShowcase, Product } from "@/data/db";
import { useSpec } from "@/context/SpecContext";

export default function Gallery() {
  const { addToSpec, addToast } = useSpec();
  const [activeShowcase, setActiveShowcase] = useState<ProjectShowcase | null>(null);

  const handleShopLookClick = (showcase: ProjectShowcase) => {
    setActiveShowcase(showcase);
  };

  const handleConsultationClick = () => {
    addToast("Architect Consultation booking initialized. We will call you shortly!", "success");
  };

  return (
    <>
      <Navbar />

      <main className="max-w-[1440px] mx-auto px-4 md:px-20 py-16 flex-grow">
        {/* Header Section */}
        <header className="mb-20 max-w-3xl space-y-4">
          <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest block">
            Architectural Precision
          </span>
          <h1 className="font-display text-headline-display mb-6">Curation of Living Spaces</h1>
          <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed">
            Explore our portfolio of high-end architectural integrations where AI-curated sanitaryware meets masterfully designed luxury interiors.
          </p>
        </header>

        {/* Masonry Gallery */}
        <div className="masonry-grid">
          {SHOWCASES.map((showcase) => (
            <div
              key={showcase.id}
              className="masonry-item group relative overflow-hidden bg-surface-container-lowest border border-outline-variant/30 hover:border-outline hover:shadow-xl transition-all duration-500 flex flex-col"
            >
              <div className="relative overflow-hidden aspect-[4/3] w-full shrink-0 border-b border-outline-variant/20">
                <img
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-750 scale-102 group-hover:scale-100"
                  alt={showcase.title}
                  src={showcase.image}
                />
                <div className="absolute inset-0 bg-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button
                    onClick={() => handleShopLookClick(showcase)}
                    className="bg-white text-primary px-8 py-4 font-label-md text-label-md hover:bg-secondary-container transition-colors tracking-wider uppercase font-semibold cursor-pointer"
                  >
                    Shop The Look
                  </button>
                </div>
              </div>
              
              <div className="p-8 flex-grow flex flex-col justify-between">
                <div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant mb-2 block uppercase tracking-wider">
                    {showcase.category} · {showcase.location}
                  </span>
                  <h3 className="font-display text-headline-md font-bold mb-2 text-primary">
                    {showcase.title}
                  </h3>
                  <p className="font-sans text-body-md text-on-surface-variant mb-6">
                    Featuring {showcase.brands}
                  </p>
                </div>
                
                <button
                  onClick={() => handleShopLookClick(showcase)}
                  className="flex items-center justify-between w-full border border-primary px-6 py-4 font-label-md text-label-md hover:bg-primary hover:text-on-primary transition-all duration-300 tracking-wider uppercase cursor-pointer"
                >
                  SHOP THE LOOK
                  <span className="material-symbols-outlined text-[18px]">arrow_outward</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Design Your Legacy */}
        <section className="mt-32 py-24 bg-surface-container border border-outline-variant/20 relative overflow-hidden">
          <div className="max-w-3xl mx-auto text-center px-6 relative z-10 space-y-10">
            <h2 className="font-display text-headline-lg text-primary">Design Your Legacy</h2>
            <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed max-w-xl mx-auto">
              Our AI consultants are available for bespoke architectural planning and product integration. Transform your vision into a sanctuary of precision.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center pt-2">
              <button
                onClick={handleConsultationClick}
                className="px-10 py-5 bg-primary text-on-primary font-label-md text-label-md tracking-wider hover:opacity-90 transition-opacity cursor-pointer"
              >
                BOOK A CONSULTATION
              </button>
              <Link
                href="/catalog?focus=brands"
                className="px-10 py-5 border border-primary font-label-md text-label-md tracking-wider hover:bg-primary/5 transition-colors flex items-center justify-center"
              >
                VIEW BRAND PARTNERS
              </Link>
            </div>
          </div>
          {/* Decorative radial lighting effect */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary-container/20 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
        </section>
      </main>

      {/* Shop the Look Modal */}
      {activeShowcase && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-primary/35 backdrop-blur-sm transition-opacity"
            onClick={() => setActiveShowcase(null)}
          />

          {/* Modal Content */}
          <div className="relative bg-surface border border-outline-variant/30 max-w-2xl w-full shadow-2xl overflow-hidden z-10 animate-fade-in flex flex-col md:flex-row">
            <div className="w-full md:w-1/2 aspect-[4/5] md:aspect-auto relative shrink-0 border-r border-outline-variant/20">
              <img
                src={activeShowcase.image}
                alt={activeShowcase.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-6 left-6 text-white p-4 bg-gradient-to-t from-primary/50 to-transparent w-full pr-12">
                <span className="text-[10px] font-bold tracking-widest uppercase text-white/80">
                  {activeShowcase.category} · {activeShowcase.location}
                </span>
                <h4 className="font-display text-xl font-bold leading-tight mt-1">{activeShowcase.title}</h4>
              </div>
            </div>

            <div className="w-full md:w-1/2 p-6 flex flex-col justify-between max-h-[500px] overflow-y-auto">
              <div className="space-y-6">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h3 className="font-display text-lg font-bold text-primary">Integrated Fixtures</h3>
                    <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                      {activeShowcase.description}
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveShowcase(null)}
                    className="p-1 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]">close</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {PRODUCTS.filter((p) => activeShowcase.productIds.includes(p.id)).map((product) => (
                    <div
                      key={product.id}
                      className="flex gap-3 items-center bg-surface-container-low p-2 border border-outline-variant/10"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        className="w-10 h-12 object-cover border border-outline-variant/10 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-[9px] text-secondary font-bold tracking-wider uppercase">
                          {product.brand}
                        </p>
                        <h5 className="font-display text-xs font-bold text-primary truncate leading-tight">
                          {product.title}
                        </h5>
                        <p className="text-[11px] font-semibold text-on-surface-variant mt-0.5">
                          {product.priceFormatted}
                        </p>
                      </div>
                      <div className="flex flex-col gap-1 shrink-0">
                        <button
                          onClick={() => addToSpec(product, product.finishes[0].name)}
                          className="bg-primary text-on-primary text-[9px] font-bold tracking-wider uppercase py-1 px-2.5 hover:opacity-90 cursor-pointer"
                        >
                          + ADD
                        </button>
                        <Link
                          href={`/product/${product.id}`}
                          onClick={() => setActiveShowcase(null)}
                          className="text-[9px] font-bold text-center text-primary hover:underline"
                        >
                          INFO
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-outline-variant/20 mt-6">
                <button
                  onClick={() => {
                    const matchedProducts = PRODUCTS.filter((p) =>
                      activeShowcase.productIds.includes(p.id)
                    );
                    matchedProducts.forEach((p) => addToSpec(p, p.finishes[0].name));
                    setActiveShowcase(null);
                  }}
                  className="w-full bg-primary text-on-primary font-label-md text-label-md py-3.5 tracking-wider uppercase hover:opacity-95 transition-opacity cursor-pointer"
                >
                  ADD FULL LOOK TO SPECS
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
