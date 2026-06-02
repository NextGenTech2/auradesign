"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Product, PRODUCTS } from "@/data/db";

export interface SpecItem {
  product: Product;
  finish: string;
  quantity: number;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: "success" | "info" | "error";
}

interface SpecContextType {
  specItems: SpecItem[];
  favorites: string[];
  isSpecDrawerOpen: boolean;
  toasts: ToastMessage[];
  setIsSpecDrawerOpen: (isOpen: boolean) => void;
  addToSpec: (product: Product, finishName: string) => void;
  removeFromSpec: (productId: string, finishName: string) => void;
  updateSpecQuantity: (productId: string, finishName: string, quantity: number) => void;
  toggleFavorite: (productId: string) => void;
  addToast: (message: string, type?: "success" | "info" | "error") => void;
  removeToast: (id: string) => void;
  aiAnalyzing: boolean;
  aiRecommendations: Product[];
  triggerAIAnalysis: (spaceType: string) => void;
}

const SpecContext = createContext<SpecContextType | undefined>(undefined);

export function SpecProvider({ children }: { children: React.ReactNode }) {
  const [specItems, setSpecItems] = useState<SpecItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isSpecDrawerOpen, setIsSpecDrawerOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [aiAnalyzing, setAiAnalyzing] = useState(false);
  const [aiRecommendations, setAiRecommendations] = useState<Product[]>([]);

  // Load favorites and spec items from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem("aura_favorites");
    if (savedFavorites) setFavorites(JSON.parse(savedFavorites));

    const savedSpecs = localStorage.getItem("aura_specs");
    if (savedSpecs) setSpecItems(JSON.parse(savedSpecs));
  }, []);

  // Save updates to localStorage
  const saveSpecs = (newSpecs: SpecItem[]) => {
    setSpecItems(newSpecs);
    localStorage.setItem("aura_specs", JSON.stringify(newSpecs));
  };

  const saveFavorites = (newFavs: string[]) => {
    setFavorites(newFavs);
    localStorage.setItem("aura_favorites", JSON.stringify(newFavs));
  };

  const addToast = (message: string, type: "success" | "info" | "error" = "success") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => removeToast(id), 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addToSpec = (product: Product, finishName: string) => {
    const existingIndex = specItems.findIndex(
      (item) => item.product.id === product.id && item.finish === finishName
    );

    let newSpecs = [...specItems];
    if (existingIndex > -1) {
      newSpecs[existingIndex].quantity += 1;
    } else {
      newSpecs.push({ product, finish: finishName, quantity: 1 });
    }

    saveSpecs(newSpecs);
    addToast(`Added ${product.title} (${finishName}) to your Specifications List!`, "success");
  };

  const removeFromSpec = (productId: string, finishName: string) => {
    const newSpecs = specItems.filter(
      (item) => !(item.product.id === productId && item.finish === finishName)
    );
    saveSpecs(newSpecs);
    addToast("Removed item from Specifications List.", "info");
  };

  const updateSpecQuantity = (productId: string, finishName: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromSpec(productId, finishName);
      return;
    }
    const newSpecs = specItems.map((item) => {
      if (item.product.id === productId && item.finish === finishName) {
        return { ...item, quantity };
      }
      return item;
    });
    saveSpecs(newSpecs);
  };

  const toggleFavorite = (productId: string) => {
    let newFavs = [...favorites];
    const index = newFavs.indexOf(productId);
    const product = PRODUCTS.find((p) => p.id === productId);

    if (index > -1) {
      newFavs.splice(index, 1);
      if (product) addToast(`Removed ${product.title} from favorites.`, "info");
    } else {
      newFavs.push(productId);
      if (product) addToast(`Saved ${product.title} to favorites!`, "success");
    }
    saveFavorites(newFavs);
  };

  const triggerAIAnalysis = (spaceType: string) => {
    setAiAnalyzing(true);
    setAiRecommendations([]);
    addToast(`AURA AI is analyzing your ${spaceType} details...`, "info");

    setTimeout(() => {
      setAiAnalyzing(false);
      // Generate standard recommendations based on spaceType
      let recommendations: Product[] = [];
      if (spaceType.toLowerCase().includes("bathroom") || spaceType.toLowerCase().includes("spa")) {
        recommendations = PRODUCTS.filter((p) =>
          ["jaquar-elara", "toto-neorest", "accessories-backlit-mirror"].includes(p.id)
        );
      } else {
        recommendations = PRODUCTS.filter((p) =>
          ["prayag-precision", "duravit-luv", "cera-wall-basin"].includes(p.id)
        );
      }
      setAiRecommendations(recommendations);
      addToast("AURA Space Analysis complete! View recommendations below.", "success");
    }, 2500);
  };

  return (
    <SpecContext.Provider
      value={{
        specItems,
        favorites,
        isSpecDrawerOpen,
        toasts,
        setIsSpecDrawerOpen,
        addToSpec,
        removeFromSpec,
        updateSpecQuantity,
        toggleFavorite,
        addToast,
        removeToast,
        aiAnalyzing,
        aiRecommendations,
        triggerAIAnalysis,
      }}
    >
      {children}
    </SpecContext.Provider>
  );
}

export function useSpec() {
  const context = useContext(SpecContext);
  if (!context) {
    throw new Error("useSpec must be used within a SpecProvider");
  }
  return context;
}
