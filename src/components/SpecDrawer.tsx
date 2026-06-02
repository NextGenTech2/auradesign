"use client";

import React from "react";
import { useSpec } from "@/context/SpecContext";
import Image from "next/image";
import Link from "next/link";

export default function SpecDrawer() {
  const {
    specItems,
    isSpecDrawerOpen,
    setIsSpecDrawerOpen,
    removeFromSpec,
    updateSpecQuantity,
    addToast
  } = useSpec();

  if (!isSpecDrawerOpen) return null;

  const totalItems = specItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = specItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const handleExport = () => {
    addToast("Generating Specification PDF sheet... downloaded successfully!", "success");
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-primary/20 backdrop-blur-sm transition-opacity"
        onClick={() => setIsSpecDrawerOpen(false)}
      />

      <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md transform transition-all">
          <div className="flex h-full flex-col bg-surface border-l border-outline-variant/30 shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-6 border-b border-outline-variant/30 bg-surface-container-low">
              <div>
                <h2 className="font-display text-headline-md font-bold tracking-tight text-primary">
                  Specification List
                </h2>
                <p className="text-xs text-on-surface-variant font-medium tracking-wide uppercase mt-1">
                  {totalItems} items curated
                </p>
              </div>
              <button
                onClick={() => setIsSpecDrawerOpen(false)}
                className="p-2 text-on-surface-variant hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-[24px]">close</span>
              </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {specItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <span
                    className="material-symbols-outlined text-6xl text-on-surface-variant/40"
                    style={{ fontVariationSettings: "'FILL' 0" }}
                  >
                    architecture
                  </span>
                  <div className="space-y-1">
                    <p className="font-display text-xl font-bold">Your list is empty</p>
                    <p className="text-sm text-on-surface-variant max-w-[240px]">
                      Add fixtures from the catalog to build your architectural specification sheet.
                    </p>
                  </div>
                  <Link
                    href="/catalog"
                    onClick={() => setIsSpecDrawerOpen(false)}
                    className="bg-primary text-on-primary px-6 py-3 font-label-md text-label-md hover:opacity-90 transition-opacity"
                  >
                    Browse Catalog
                  </Link>
                </div>
              ) : (
                specItems.map((item, index) => (
                  <div
                    key={`${item.product.id}-${item.finish}-${index}`}
                    className="flex gap-4 border-b border-outline-variant/20 pb-6 last:border-0"
                  >
                    <div className="relative w-20 h-24 bg-surface-container overflow-hidden shrink-0 border border-outline-variant/20">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.title}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div className="flex-1 flex flex-col min-w-0">
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <p className="text-[10px] text-secondary font-bold tracking-widest uppercase">
                            {item.product.brand}
                          </p>
                          <h4 className="font-display text-base font-semibold leading-tight text-primary truncate">
                            <Link
                              href={`/product/${item.product.id}`}
                              onClick={() => setIsSpecDrawerOpen(false)}
                              className="hover:underline"
                            >
                              {item.product.title}
                            </Link>
                          </h4>
                          <p className="text-xs text-on-surface-variant font-medium mt-1">
                            Finish: <span className="font-semibold text-primary">{item.finish}</span>
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromSpec(item.product.id, item.finish)}
                          className="text-on-surface-variant hover:text-error transition-colors p-1"
                        >
                          <span className="material-symbols-outlined text-[18px]">delete</span>
                        </button>
                      </div>

                      <div className="flex justify-between items-end mt-auto pt-2">
                        <div className="flex items-center border border-outline-variant/50">
                          <button
                            onClick={() =>
                              updateSpecQuantity(item.product.id, item.finish, item.quantity - 1)
                            }
                            className="px-2 py-1 text-on-surface-variant hover:bg-surface-container transition-colors"
                          >
                            -
                          </button>
                          <span className="px-3 text-sm font-semibold text-primary">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateSpecQuantity(item.product.id, item.finish, item.quantity + 1)
                            }
                            className="px-2 py-1 text-on-surface-variant hover:bg-surface-container transition-colors"
                          >
                            +
                          </button>
                        </div>
                        <p className="text-sm font-semibold text-primary">
                          Rs. {(item.product.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {specItems.length > 0 && (
              <div className="border-t border-outline-variant/30 p-6 bg-surface-container-low space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-on-surface-variant">
                    <span>Subtotal</span>
                    <span>Rs. {totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-primary">
                    <span>Est. Architectural Cost</span>
                    <span>Rs. {totalPrice.toLocaleString()}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={handleExport}
                    className="w-full bg-primary text-on-primary font-label-md text-label-md py-4 tracking-wider flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                  >
                    <span className="material-symbols-outlined">download</span>
                    EXPORT SPEC SHEET
                  </button>
                  <button
                    onClick={() => setIsSpecDrawerOpen(false)}
                    className="w-full border border-primary text-primary font-label-md text-label-md py-4 tracking-wider hover:bg-primary/5 transition-colors"
                  >
                    CONTINUE CURATING
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
