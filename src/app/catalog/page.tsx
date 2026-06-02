"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useSpec } from "@/context/SpecContext";
import { PRODUCTS, Product } from "@/data/db";

function CatalogContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toggleFavorite, favorites, addToSpec, addToast } = useSpec();

  // Filter States
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedFinish, setSelectedFinish] = useState<string | null>(null);
  const [sortOption, setSortOption] = useState<string>("Recommended");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState<boolean>(false);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState<boolean>(false);

  // Sync state from query parameters on mount or param changes
  useEffect(() => {
    const q = searchParams.get("search");
    if (q) {
      setSearchQuery(q);
    } else {
      setSearchQuery("");
    }

    const f = searchParams.get("filter");
    if (f === "favorites") {
      setShowFavoritesOnly(true);
    } else {
      setShowFavoritesOnly(false);
    }

    const focusVal = searchParams.get("focus");
    if (focusVal === "brands") {
      setTimeout(() => {
        const el = document.getElementById("brands-filter-title");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 500);
    }
  }, [searchParams]);

  // Unique lists from database for filter options
  const BRANDS = ["Jaquar", "TOTO", "Cera", "Kohler", "Grohe", "Duravit", "Prayag", "Hindware"];
  const CATEGORIES = ["Faucets", "Toilets", "Showers", "Wash Basins", "Bathtubs", "Accessories"];
  const FINISHES = [
    { name: "Chrome", color: "#F8F9FA" },
    { name: "Matte Black", color: "#1A1C1E" },
    { name: "Gold", color: "#D4AF37" },
    { name: "Copper", color: "#B87333" }
  ];

  // Reset all filters
  const resetFilters = () => {
    setSelectedBrand(null);
    setSelectedCategory(null);
    setSelectedFinish(null);
    setSearchQuery("");
    setShowFavoritesOnly(false);
    router.replace("/catalog");
  };

  // Filter and Sort Products
  let filteredProducts = PRODUCTS.filter((product) => {
    // 1. Text Search Filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      const matchTitle = product.title.toLowerCase().includes(query);
      const matchBrand = product.brand.toLowerCase().includes(query);
      const matchCategory = product.category.toLowerCase().includes(query);
      const matchDesc = product.description.toLowerCase().includes(query);
      if (!matchTitle && !matchBrand && !matchCategory && !matchDesc) return false;
    }

    // 2. Brand Filter
    if (selectedBrand && product.brand.toLowerCase() !== selectedBrand.toLowerCase()) {
      return false;
    }

    // 3. Category Filter
    if (selectedCategory && product.category.toLowerCase() !== selectedCategory.toLowerCase()) {
      return false;
    }

    // 4. Finish Filter
    if (selectedFinish) {
      const hasFinish = product.finishes.some(
        (f) => f.name.toLowerCase().includes(selectedFinish.toLowerCase())
      );
      if (!hasFinish) return false;
    }

    // 5. Favorites Filter
    if (showFavoritesOnly && !favorites.includes(product.id)) {
      return false;
    }

    return true;
  });

  // Sort logic
  if (sortOption === "Price: High to Low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortOption === "Price: Low to High") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  const handleVisualSearchClick = () => {
    addToast("Camera active... simulated scanning of bathroom tile photo completed! Recommendation loaded.", "success");
    setSelectedBrand(null);
    setSelectedCategory("Wash Basins");
    setSelectedFinish("Matte Black");
  };

  return (
    <>
      <Navbar />

      <main className="max-w-[1440px] mx-auto px-4 md:px-20 py-12 flex-grow">
        {/* AI Visual Search Header */}
        <section className="mb-16">
          <div className="relative overflow-hidden rounded-xl bg-surface-container-lowest border border-outline-variant/30 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl space-y-6">
              <div>
                <span className="font-label-sm text-label-sm text-secondary tracking-widest uppercase mb-2 block">
                  AI-Powered Experience
                </span>
                <h1 className="font-display text-headline-lg leading-tight">
                  Visual Intelligence <br />Catalog.
                </h1>
              </div>
              <p className="font-sans text-body-lg text-on-surface-variant leading-relaxed">
                Upload an inspiration image or describe a mood. Our AI identifies the perfect architectural fixtures for your project.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={handleVisualSearchClick}
                  className="bg-primary text-on-primary px-8 py-4 font-label-md text-label-md hover:opacity-90 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">photo_camera</span>
                  Visual Search
                </button>
                <button
                  onClick={resetFilters}
                  className="border border-primary text-primary px-8 py-4 font-label-md text-label-md hover:bg-primary/5 transition-all cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            </div>

            <div className="w-full md:w-1/3 aspect-square relative group cursor-pointer border border-outline-variant/30">
              <div className="absolute inset-0 bg-gradient-to-tr from-secondary/10 to-transparent rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700"></div>
              <img
                className="w-full h-full object-cover rounded-none relative z-10 transition-transform duration-500 hover:scale-[1.02]"
                alt="A macro close-up of a premium chrome faucet"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAO-7SmS9BTifQ7Rd8RB3Il2O47kPmO3RiErKbcGGykwdLTzYnkNbQVBt9hyTpKFCGW0qpFUeYw_IAKbMRWPrbz6-hMxW7fPiaoV7aW2ClG_NK6mwfbq9TZXRVvGvD31E6lchVC7QWGpJBTRdIYAgA53m6lFGQ8Yje7QVIaxS3PaZNmFc-N1bjzQ-nnkIiPNWndwc3IGa15UmDVXC7a-UtiStemyKQo1H5SYFXOq_6JQDT9mvuKj6uS7spIM7aYhxxMbMeuCLlz0IFD"
              />
              <div className="absolute -bottom-4 -right-4 bg-surface-container-lowest p-4 border border-outline-variant/30 z-20 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary text-[16px]">
                    auto_awesome
                  </span>
                </div>
                <span className="font-label-sm text-label-sm">AI Recommendation Engine</span>
              </div>
            </div>
          </div>
        </section>

        {/* Catalog Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar Filters (Desktop) */}
          <aside className="hidden lg:block lg:col-span-3 space-y-12 pr-6">
            {/* Brands Filter */}
            <div>
              <h3
                id="brands-filter-title"
                className="font-label-md text-label-md text-primary mb-6 border-b border-outline-variant/30 pb-2 uppercase tracking-wider"
              >
                Brands
              </h3>
              <div className="flex flex-col gap-3">
                {BRANDS.map((brand) => (
                  <button
                    key={brand}
                    onClick={() => setSelectedBrand(selectedBrand === brand ? null : brand)}
                    className={`text-left font-label-md text-label-md transition-colors w-fit border-b-2 pb-0.5 cursor-pointer ${
                      selectedBrand === brand
                        ? "text-primary border-primary font-bold"
                        : "text-on-surface-variant border-transparent hover:text-primary"
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <h3 className="font-label-md text-label-md text-primary mb-6 border-b border-outline-variant/30 pb-2 uppercase tracking-wider">
                Category
              </h3>
              <div className="flex flex-col gap-3">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                    className={`text-left font-label-md text-label-md transition-colors w-fit border-b-2 pb-0.5 cursor-pointer ${
                      selectedCategory === cat
                        ? "text-primary border-primary font-bold"
                        : "text-on-surface-variant border-transparent hover:text-primary"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Metallic Finish Filter */}
            <div>
              <h3 className="font-label-md text-label-md text-primary mb-6 border-b border-outline-variant/30 pb-2 uppercase tracking-wider">
                Finish
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {FINISHES.map((finish) => (
                  <button
                    key={finish.name}
                    onClick={() => setSelectedFinish(selectedFinish === finish.name ? null : finish.name)}
                    className={`border p-3 flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      selectedFinish === finish.name
                        ? "border-primary bg-primary/5 font-semibold"
                        : "border-outline-variant hover:border-outline"
                    }`}
                  >
                    <div
                      className="w-3 h-3 rounded-full border border-outline-variant/50 shrink-0"
                      style={{ backgroundColor: finish.color }}
                    ></div>
                    <span className="font-label-sm text-label-sm">{finish.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* AI Assistant Widget */}
            <div className="bg-secondary-container p-6 border border-outline-variant/20 space-y-4">
              <p className="font-label-sm text-label-sm text-on-secondary-container uppercase tracking-wider">
                AURA Assistant
              </p>
              <p className="font-sans text-body-md text-on-secondary-container leading-relaxed">
                Need help matching fixtures to your tile and flooring selection?
              </p>
              <button
                onClick={() => addToast("Starting AURA Space Consultation Chatbot...", "info")}
                className="bg-primary text-on-primary w-full py-3 font-label-md text-label-md hover:opacity-90 transition-opacity cursor-pointer"
              >
                Start AI Consultation
              </button>
            </div>
          </aside>

          {/* Product Grid Area */}
          <div className="lg:col-span-9 space-y-8">
            {/* Header counters and sorting */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-outline-variant/20">
              <div className="space-y-1">
                <span className="font-sans text-body-md text-on-surface-variant">
                  Showing {filteredProducts.length} fixtures in catalog
                </span>
                {(selectedBrand || selectedCategory || selectedFinish || searchQuery || showFavoritesOnly) && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {selectedCategory && (
                      <span className="bg-surface-container-low text-primary text-[10px] font-bold uppercase tracking-wider py-1 px-3 border border-outline-variant/20">
                        {selectedCategory}
                      </span>
                    )}
                    {selectedBrand && (
                      <span className="bg-surface-container-low text-primary text-[10px] font-bold uppercase tracking-wider py-1 px-3 border border-outline-variant/20">
                        {selectedBrand}
                      </span>
                    )}
                    {selectedFinish && (
                      <span className="bg-surface-container-low text-primary text-[10px] font-bold uppercase tracking-wider py-1 px-3 border border-outline-variant/20">
                        {selectedFinish}
                      </span>
                    )}
                    {showFavoritesOnly && (
                      <span className="bg-secondary/10 text-secondary text-[10px] font-bold uppercase tracking-wider py-1 px-3 border border-secondary/20">
                        Favorites Only
                      </span>
                    )}
                    {searchQuery && (
                      <span className="bg-surface-container-low text-primary text-[10px] font-bold uppercase tracking-wider py-1 px-3 border border-outline-variant/20">
                        Search: "{searchQuery}"
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
                <button
                  onClick={() => setIsMobileFiltersOpen(true)}
                  className="lg:hidden flex items-center gap-2 border border-outline-variant px-4 py-2 font-label-md text-label-md cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">filter_alt</span>
                  Filters
                </button>

                <div className="flex items-center gap-2">
                  <span className="font-label-md text-label-md text-on-surface-variant whitespace-nowrap">
                    Sort by:
                  </span>
                  <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                    className="bg-transparent border-none font-label-md text-label-md focus:ring-0 cursor-pointer outline-none text-primary"
                  >
                    <option>Recommended</option>
                    <option>Price: High to Low</option>
                    <option>Price: Low to High</option>
                  </select>
                </div>
              </div>
            </div>

            {/* List View Grid */}
            {filteredProducts.length === 0 ? (
              <div className="py-20 flex flex-col items-center justify-center text-center space-y-4">
                <span className="material-symbols-outlined text-5xl text-on-surface-variant/40">
                  search_off
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold">No fixtures found</h3>
                  <p className="text-sm text-on-surface-variant max-w-[280px] mt-1">
                    Try broadening your filters or clearing search queries.
                  </p>
                </div>
                <button
                  onClick={resetFilters}
                  className="bg-primary text-on-primary px-6 py-3 font-label-md text-label-md hover:opacity-90 cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-12">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="group cursor-pointer flex flex-col h-full border border-outline-variant/15 p-4 hover:border-outline-variant/50 hover:shadow-sm transition-all duration-300 transform hover:-translate-y-1"
                  >
                    {/* Image Block */}
                    <div className="aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden relative border border-outline-variant/20 shrink-0">
                      <img
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        alt={product.title}
                        src={product.images[0]}
                      />
                      {favorites.includes(product.id) ? (
                        <div className="absolute top-4 left-4 bg-secondary text-white px-3 py-1 font-label-sm text-label-sm tracking-wider uppercase">
                          Saved
                        </div>
                      ) : product.price > 100000 ? (
                        <div className="absolute top-4 left-4 bg-primary text-on-primary px-3 py-1 font-label-sm text-label-sm tracking-wider uppercase">
                          AI Top Pick
                        </div>
                      ) : null}

                      {/* Favorite Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                          toggleFavorite(product.id);
                        }}
                        className="absolute bottom-4 right-4 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-lg hover:bg-white cursor-pointer"
                      >
                        <span
                          className={`material-symbols-outlined text-[18px] ${
                            favorites.includes(product.id)
                              ? "text-error"
                              : "text-on-surface-variant hover:text-error"
                          }`}
                          style={{
                            fontVariationSettings: favorites.includes(product.id)
                              ? "'FILL' 1"
                              : "'FILL' 0"
                          }}
                        >
                          favorite
                        </span>
                      </button>
                    </div>

                    {/* Meta */}
                    <div className="space-y-1 flex-1 flex flex-col justify-between">
                      <div className="space-y-1">
                        <span className="font-label-sm text-label-sm text-on-surface-variant tracking-wider uppercase">
                          {product.brand}
                        </span>
                        <h4 className="font-display text-lg font-bold leading-snug group-hover:text-secondary transition-colors line-clamp-2">
                          <Link href={`/product/${product.id}`}>{product.title}</Link>
                        </h4>
                        <p className="font-sans text-body-md text-primary font-bold">
                          {product.priceFormatted}
                        </p>
                      </div>
                      <div className="pt-4 border-t border-outline-variant/10 mt-4 flex items-center justify-between">
                        <span className="text-[10px] text-secondary font-bold tracking-widest uppercase">
                          {product.category}
                        </span>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            addToSpec(product, product.finishes[0].name);
                          }}
                          className="bg-primary/5 text-primary text-[10px] font-bold uppercase tracking-wider py-1.5 px-3 border border-primary/10 hover:bg-primary hover:text-on-primary transition-all cursor-pointer"
                        >
                          + ADD SPEC
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Mobile Filter Drawer */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">
          <div
            className="absolute inset-0 bg-primary/20 backdrop-blur-sm"
            onClick={() => setIsMobileFiltersOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
            <div className="w-screen max-w-xs bg-surface p-6 border-l border-outline-variant/30 flex flex-col h-full">
              <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4 mb-6">
                <h3 className="font-display text-lg font-bold">Filter Fixtures</h3>
                <button
                  onClick={() => setIsMobileFiltersOpen(false)}
                  className="p-1 text-on-surface-variant hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-8 pr-2">
                {/* Mobile Brands */}
                <div>
                  <h4 className="font-label-md text-label-md text-primary mb-3 uppercase tracking-wider">
                    Brands
                  </h4>
                  <div className="flex flex-col gap-2">
                    {BRANDS.map((brand) => (
                      <button
                        key={brand}
                        onClick={() => setSelectedBrand(selectedBrand === brand ? null : brand)}
                        className={`text-left text-sm py-1 cursor-pointer ${
                          selectedBrand === brand ? "text-primary font-bold" : "text-on-surface-variant"
                        }`}
                      >
                        {brand}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mobile Categories */}
                <div>
                  <h4 className="font-label-md text-label-md text-primary mb-3 uppercase tracking-wider">
                    Category
                  </h4>
                  <div className="flex flex-col gap-2">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                        className={`text-left text-sm py-1 cursor-pointer ${
                          selectedCategory === cat ? "text-primary font-bold" : "text-on-surface-variant"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mobile Finishes */}
                <div>
                  <h4 className="font-label-md text-label-md text-primary mb-3 uppercase tracking-wider">
                    Finish
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {FINISHES.map((finish) => (
                      <button
                        key={finish.name}
                        onClick={() => setSelectedFinish(selectedFinish === finish.name ? null : finish.name)}
                        className={`border p-2 text-xs flex items-center gap-1 cursor-pointer ${
                          selectedFinish === finish.name ? "border-primary bg-primary/5" : "border-outline-variant"
                        }`}
                      >
                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: finish.color }}></div>
                        {finish.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsMobileFiltersOpen(false)}
                className="bg-primary text-on-primary w-full py-4 font-label-md text-label-md mt-6 cursor-pointer"
              >
                APPLY FILTERS
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

export default function Catalog() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-background">
        <span className="material-symbols-outlined text-4xl animate-spin text-primary">sync</span>
      </div>
    }>
      <CatalogContent />
    </Suspense>
  );
}
