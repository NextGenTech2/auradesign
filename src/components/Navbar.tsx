"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSpec } from "@/context/SpecContext";
import SpecDrawer from "./SpecDrawer";
import PremiumToast from "./PremiumToast";

export default function Navbar() {
  const router = useRouter();
  const { specItems, favorites, setIsSpecDrawerOpen, addToast } = useSpec();
  const [searchVal, setSearchVal] = useState("");

  const totalSpecItems = specItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      router.push(`/catalog?search=${encodeURIComponent(searchVal.trim())}`);
    }
  };

  const handleFavoritesClick = () => {
    if (favorites.length === 0) {
      addToast("You haven't favorited any products yet! Click the heart on catalog cards.", "info");
      return;
    }
    router.push("/catalog?filter=favorites");
  };

  const handleAccountClick = () => {
    addToast("Architect Portal logged in successfully. Welcome back, Architect!", "success");
  };

  return (
    <>
      <nav className="bg-surface/80 backdrop-blur-md text-primary border-b border-outline-variant/30 sticky top-0 z-40 transition-all duration-300">
        <div className="flex justify-between items-center w-full px-4 md:px-20 py-4 max-w-[1440px] mx-auto h-20">
          {/* Logo */}
          <Link
            href="/"
            className="font-display text-headline-md font-bold tracking-tighter text-primary hover:opacity-80 transition-opacity"
          >
            AURA
          </Link>

          {/* Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/catalog"
              className="font-label-md text-label-md text-primary hover:text-primary transition-colors pb-1 border-b-2 border-transparent hover:border-primary"
            >
              Catalog
            </Link>
            <Link
              href="/gallery"
              className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors pb-1 border-b-2 border-transparent hover:border-primary"
            >
              Projects
            </Link>
            <Link
              href="/catalog?focus=brands"
              className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors pb-1 border-b-2 border-transparent hover:border-primary"
            >
              Brands
            </Link>
            <Link
              href="/gallery?focus=inspiration"
              className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors pb-1 border-b-2 border-transparent hover:border-primary"
            >
              Inspiration
            </Link>
          </div>

          {/* Search & Actions */}
          <div className="flex items-center space-x-6">
            {/* Search Input */}
            <form onSubmit={handleSearchSubmit} className="hidden lg:flex items-center bg-surface-container-low px-4 py-2 border border-outline-variant/30">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2">search</span>
              <input
                type="text"
                placeholder="Search fixtures..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                className="bg-transparent border-none outline-none focus:ring-0 text-label-md placeholder:text-on-surface-variant/50 w-44"
              />
            </form>

            {/* Favorites Icon */}
            <button
              onClick={handleFavoritesClick}
              className="relative p-1 text-primary cursor-pointer hover:opacity-80 transition-opacity flex items-center justify-center"
              title="View Favorited Products"
            >
              <span className="material-symbols-outlined">favorite</span>
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-secondary text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </button>

            {/* Account Icon */}
            <button
              onClick={handleAccountClick}
              className="p-1 text-primary cursor-pointer hover:opacity-80 transition-opacity flex items-center justify-center"
              title="Architect Portal"
            >
              <span className="material-symbols-outlined">account_circle</span>
            </button>

            {/* Spec Drawer Badge */}
            <button
              onClick={() => setIsSpecDrawerOpen(true)}
              className="relative p-1 text-primary cursor-pointer hover:opacity-80 transition-opacity flex items-center justify-center"
              title="Open Spec Sheet"
            >
              <span className="material-symbols-outlined">architecture</span>
              {totalSpecItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-on-primary text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalSpecItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Global spec drawer and toasts */}
      <SpecDrawer />
      <PremiumToast />
    </>
  );
}
