"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useSpec } from "@/context/SpecContext";
import { PRODUCTS } from "@/data/db";

export default function Home() {
  const router = useRouter();
  const { aiAnalyzing, aiRecommendations, triggerAIAnalysis, toggleFavorite, favorites, addToSpec } = useSpec();
  const [searchVal, setSearchVal] = useState("");
  const [spaceType, setSpaceType] = useState("Master Bathroom");

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      router.push(`/catalog?search=${encodeURIComponent(searchVal.trim())}`);
    }
  };

  const handleAIAnalysisClick = () => {
    triggerAIAnalysis(spaceType);
  };

  return (
    <>
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <header className="relative w-full h-[85vh] flex items-center overflow-hidden bg-surface-container-low">
          <div className="absolute inset-0 z-0">
            <img
              className="w-full h-full object-cover opacity-90 scale-105 transition-transform duration-[10s] hover:scale-100"
              alt="An ultra-modern, expansive luxury bathroom"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEMW9018qEszuFd44zAdOmuq75U5RNX6dlZPmZt_mMl8-iSQpDyrFuZsdQ8cJ_Hsotm2fWDKPc5cBNi_tSWFSHfUmj9dg5jzAFT_0z-JXvPOiwklHxxtjs7P6rpdal1XDkEoBC_3-8tS9KMy-o8gjDbNVfXYJtbYzUVI_qMBXRvW6XkuQEupwNjQ3WeORIVriKA9beg6lseqTuqPxWZXg1KFTMyw1gwDY3fd23jsUnyxl17grAuhy--EdCBH8QJhmuiFGgCKX1Sb-B"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/50 to-transparent"></div>
          </div>
          
          <div className="relative z-10 w-full px-4 md:px-20 max-w-[1440px] mx-auto">
            <div className="max-w-2xl space-y-8">
              <div className="space-y-4">
                <span className="font-label-md text-label-md text-secondary tracking-widest uppercase">
                  Intelligent Living
                </span>
                <h1 className="font-display text-headline-lg-mobile md:text-headline-display leading-tight text-primary">
                  Sanitaryware <br />Redefined by AI.
                </h1>
                <p className="font-sans text-body-lg text-on-surface-variant max-w-lg leading-relaxed">
                  Curating the world's most prestigious architectural fixtures through the lens of artificial intelligence.
                </p>
              </div>

              {/* AI Search Bar */}
              <form
                onSubmit={handleHeroSearch}
                className="bg-surface-container-lowest/80 backdrop-blur-xl border border-outline-variant/30 p-2 pl-6 rounded-full flex items-center shadow-sm max-w-xl group focus-within:ring-2 focus-within:ring-primary/10 transition-all"
              >
                <span className="material-symbols-outlined text-secondary mr-3">auto_awesome</span>
                <input
                  type="text"
                  placeholder="Find your perfect fit..."
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  className="bg-transparent border-none focus:ring-0 flex-grow font-sans text-body-md text-on-surface placeholder:text-on-surface-variant/60 outline-none"
                />
                <button
                  type="submit"
                  className="bg-primary text-on-primary px-8 py-3 rounded-full font-label-md text-label-md hover:opacity-90 transition-all cursor-pointer"
                >
                  Search
                </button>
              </form>
            </div>
          </div>
        </header>

        {/* Brand Logos Scroll */}
        <section className="py-12 bg-surface-container-lowest overflow-hidden">
          <div className="px-4 md:px-20 max-w-[1440px] mx-auto">
            <div className="flex items-center space-x-12 overflow-x-auto hide-scrollbar py-4">
              <span className="font-label-md text-label-md text-on-surface-variant shrink-0 uppercase tracking-widest border-r border-outline-variant/30 pr-12">
                Partners
              </span>
              <div className="flex items-center space-x-16 opacity-45 grayscale hover:grayscale-0 transition-all duration-500 cursor-default">
                <span className="text-3xl font-display tracking-tighter whitespace-nowrap text-primary">Jaquar</span>
                <span className="text-3xl font-display tracking-tighter whitespace-nowrap text-primary">Hindware</span>
                <span className="text-3xl font-display tracking-tighter whitespace-nowrap italic text-primary">TOTO</span>
                <span className="text-3xl font-display tracking-tighter whitespace-nowrap text-primary">Cera</span>
                <span className="text-3xl font-display tracking-tighter whitespace-nowrap font-bold text-primary">PRAYAG</span>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects / Bento Grid */}
        <section className="py-24 px-4 md:px-20 max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="space-y-4">
              <h2 className="font-display text-headline-lg text-primary">
                Architectural Collections
              </h2>
              <p className="font-sans text-body-lg text-on-surface-variant max-w-xl leading-relaxed">
                Discover curated spaces where technology meets tactile elegance. Each project is analyzed for spatial harmony.
              </p>
            </div>
            <Link
              href="/gallery"
              className="font-label-md text-label-md text-secondary border-b border-secondary pb-1 group flex items-center hover:opacity-85 transition-opacity"
            >
              Explore All Projects
              <span className="material-symbols-outlined ml-2 transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Large Feature */}
            <div className="md:col-span-8 group relative overflow-hidden bg-surface-container aspect-[16/9] border border-outline-variant/30">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt="A minimalist master bathroom layout"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuzBcCOtZmaJXdQTVWx66upkpeik8K9bTtqXpJDkG7CBCsG-qEVhuP1sPJrxvuI3Ix9Jt9Hs5iq8kp4K2H7U9x4oEKYaCjJAi5lN9dGWQY40fCISAXO4fiWm77cel8YY0NLogV2zG5w8MXy5SxVDkLN92eh4yLKMn-dx_yeApueH8HG5sgcwbXWct8i5DtYEcVA-NC5kv-p_xxMg2WhbyQDrrMyyGmNvKkxw2-6-OER8y1zb4elDWiJ39gKjArNnC3hy0Bzw3GxS1U"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="font-label-sm text-label-sm text-on-primary/80 mb-2 uppercase tracking-widest">
                  Minimalist Zenith
                </span>
                <h3 className="font-display text-headline-md text-on-primary">The Obsidian Suite</h3>
                <p className="text-on-primary/70 font-sans text-body-md mt-2 max-w-sm">
                  Optimized for compact urban lofts with high-flow efficiency.
                </p>
              </div>
            </div>

            {/* Side Card 1 */}
            <div className="md:col-span-4 group relative overflow-hidden bg-surface-container aspect-square md:aspect-auto border border-outline-variant/30">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt="Macro detail of a shower head"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBR_5MBTQuJ3sOzaGjgam4v4dYWin7pcF8V7GtTqU82VeFezSNodmjxscCXVR9d3N0EgVRkvZEw8mgns2RPLdQm1X3Ke8wHkNitt97itvZIxqHyWXXCYEOscsIJYcEkK4K9dsm9wVu_ICh8lAMUcaFP93Xe77qPHbVRCoATESXgDaxjcG-Q_PgsIyaWc3Ze9n07at-DadaUnnGn8seRzsti86kpaH_4xZcbnm3PYbY2wu_NbgcvYyXayW6Zc78npE3uH1100tm6L53G"
              />
              <div className="absolute top-4 right-4">
                <span className="bg-primary/95 text-on-primary px-3 py-1 text-[10px] font-bold uppercase tracking-widest border border-outline-variant/20">
                  AI Pick
                </span>
              </div>
            </div>

            {/* Side Card 2 */}
            <div className="md:col-span-4 group relative overflow-hidden bg-surface-container aspect-square md:aspect-auto border border-outline-variant/30">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt="An open-concept coastal bathroom"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyXL2OX7RSkT8EZ9Ljsa_nkBGeSGU1jIe4CUB4fB28DpH8TxTN-_aTY5RhBskgp5IiKCygatfhLaBtNrWdBjp6Z9u6zUavcHRrin6ncbbBHiSL6RPj3fYsbydsblvoXN-0DCLG0mdVlUOCVP3RLtSJdpN4Iva0-jdtCRdI8l157vAFlrC8LwUsiXBCAc9W9Vg7NQPYfavpYtmbVe_c0pCACJsULVpWdAAFbUYCkkY3wguTRboEMdGBg4HCLgyTo2Z_YnrRsXwAKBDj"
              />
            </div>

            {/* Wide Feature */}
            <div className="md:col-span-8 group relative overflow-hidden bg-surface-container aspect-[16/9] md:aspect-auto border border-outline-variant/30">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt="A futuristic organic bathroom interior"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYS6q4MfY9-V2AK9ruIB5hOZGan08AiXz495DCOoTH9XLK4r8ZhWlyQkJmGi--nbnkHWw61YwoyScOdoVsCysywb-dq1dSg2XILpr3QRg9VOgA5g-ZVPpE4P_iLZkCznntQSTdnB_VTT2ekePm3fjifBbgOmc7_dCd2E_Jrzbz2ZEqN0hJDgHnI4TYukuMGfmvKGKU0X4DpqKGWSP1Wl002KQGwTnK6ReYPpAEG0-BQ1c0TA3Jec0KrdquAcpONm49HgFTz3khk32-"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity">
                <Link
                  href="/gallery"
                  className="bg-surface-container-lowest text-primary px-8 py-4 rounded-none font-label-md text-label-md shadow-xl tracking-wider hover:bg-surface-container transition-colors"
                >
                  VIEW GALLERY SHOWROOM
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* AI Recommendation Simulation Widget */}
        <section className="bg-primary text-on-primary py-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
            <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-secondary via-transparent to-transparent"></div>
          </div>

          <div className="px-4 md:px-20 max-w-[1440px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <span className="font-label-sm text-label-sm text-secondary tracking-[0.2em] uppercase">
                Interactive Design tool
              </span>
              <h2 className="font-display text-headline-lg leading-tight">
                Can't decide? <br />Let AURA analyze your space.
              </h2>
              <p className="font-sans text-body-lg text-on-primary/70 leading-relaxed">
                Choose your space layout style below. Our AI engine identifies the architectural style and suggests fixtures that optimize flow, water efficiency, and visual harmony.
              </p>

              {/* Analyzer Interface */}
              <div className="space-y-4 max-w-md">
                <label className="font-label-sm text-label-sm text-on-primary/60 block uppercase">
                  Select Room Profile
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {["Master Bathroom", "Guest Suite", "Spa Pavilion"].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSpaceType(option)}
                      className={`py-3 px-2 text-xs font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                        spaceType === option
                          ? "bg-white text-primary border-white"
                          : "border-on-primary/20 text-on-primary/80 hover:bg-on-primary/10"
                      }`}
                    >
                      {option.split(" ")[0]}
                    </button>
                  ))}
                </div>

                <div className="flex gap-4 pt-2">
                  <button
                    onClick={handleAIAnalysisClick}
                    disabled={aiAnalyzing}
                    className="flex-1 bg-white text-primary px-8 py-4 font-label-md text-label-md flex items-center justify-center hover:bg-secondary-container transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {aiAnalyzing ? (
                      <>
                        <span className="material-symbols-outlined mr-2 animate-spin">sync</span>
                        ANALYZING SPACE...
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined mr-2">auto_awesome</span>
                        START SPACE ANALYSIS
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Recommendations Output Block */}
            <div className="w-full flex flex-col items-center">
              {aiAnalyzing ? (
                <div className="relative w-full aspect-square max-w-sm mx-auto border border-on-primary/10 rounded-full p-12 flex items-center justify-center">
                  <div className="absolute inset-0 border border-on-primary/5 rounded-full animate-spin-slow"></div>
                  <div className="w-full h-full rounded-full bg-surface-container-highest/5 backdrop-blur-3xl flex items-center justify-center overflow-hidden">
                    <span className="material-symbols-outlined text-6xl text-on-primary animate-pulse">
                      searching
                    </span>
                  </div>
                </div>
              ) : aiRecommendations.length > 0 ? (
                <div className="bg-surface-container-lowest/15 backdrop-blur-xl border border-on-primary/10 p-8 w-full max-w-lg space-y-6">
                  <div className="flex justify-between items-center pb-4 border-b border-on-primary/10">
                    <h4 className="font-display text-xl font-bold text-white">
                      AURA AI Architectural Matches
                    </h4>
                    <span className="bg-secondary/20 text-secondary text-xs font-bold uppercase px-3 py-1">
                      {spaceType} Matches
                    </span>
                  </div>

                  <div className="space-y-4 max-h-[320px] overflow-y-auto pr-2">
                    {aiRecommendations.map((product) => (
                      <div
                        key={product.id}
                        className="flex gap-4 items-center bg-white/5 p-3 hover:bg-white/10 transition-colors border border-white/5"
                      >
                        <img
                          src={product.images[0]}
                          alt={product.title}
                          className="w-12 h-16 object-cover border border-white/10 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] text-secondary font-bold tracking-widest uppercase">
                            {product.brand}
                          </p>
                          <h5 className="font-display text-sm font-semibold text-white truncate leading-tight">
                            {product.title}
                          </h5>
                          <p className="text-xs text-on-primary/60 font-semibold mt-1">
                            {product.priceFormatted}
                          </p>
                        </div>
                        <div className="flex flex-col gap-2 shrink-0">
                          <button
                            onClick={() => addToSpec(product, product.finishes[0].name)}
                            className="bg-white text-primary text-[10px] font-bold tracking-wider uppercase py-1.5 px-3 hover:bg-secondary-container transition-all cursor-pointer"
                          >
                            + ADD
                          </button>
                          <Link
                            href={`/product/${product.id}`}
                            className="text-white hover:underline text-[10px] text-center"
                          >
                            DETAILS
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="hidden lg:block relative w-full aspect-square max-w-sm mx-auto border border-on-primary/10 rounded-full p-12">
                  <div className="absolute inset-0 border border-on-primary/5 rounded-full animate-spin-slow"></div>
                  <div className="w-full h-full rounded-full bg-surface-container-highest/5 backdrop-blur-3xl flex items-center justify-center overflow-hidden">
                    <img
                      className="w-full h-full object-cover opacity-30"
                      alt="Top-down blueprint"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkbymNrCHOR3riu1ah4cCCAgoLa-E9fB9Y2m0TPodaCJDpbr04hjSZQJ_hRXPBmPE6-SfMiMndMJ9AkN3vP1UFaA4ggEtZvO2TZiIeaAcmFYejBrlgsbzzjQk50pk8UQM9zKMa8Kzb50nN8UhPbWdb59bvAcO4cexwYdBueUodTsax5Guz0PaX3yD8eTTOrlsMmzfu-ld2ilxU_tKAwKUCwlUZGi99rOzpehePU8AXuf1qRv5NmR0o18VqTmfn4ZCqMlEIiRyMjPDa"
                    />
                    <span className="absolute material-symbols-outlined text-6xl text-on-primary/45">
                      architecture
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
