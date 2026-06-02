"use client";

import React from "react";
import { useSpec } from "@/context/SpecContext";

export default function PremiumToast() {
  const { toasts, removeToast } = useSpec();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-3 max-w-sm w-full">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-start gap-3 p-4 shadow-xl border backdrop-blur-xl transition-all duration-300 transform translate-y-0 opacity-100 ${
            toast.type === "success"
              ? "bg-primary/95 text-on-primary border-primary/20"
              : toast.type === "error"
              ? "bg-error/95 text-on-error border-error/20"
              : "bg-surface-container-lowest/95 text-on-surface border-outline-variant/50"
          }`}
        >
          <span className="material-symbols-outlined shrink-0 mt-0.5 text-secondary">
            {toast.type === "success"
              ? "check_circle"
              : toast.type === "error"
              ? "error"
              : "info"}
          </span>
          <div className="flex-1">
            <p className="text-sm font-medium leading-tight">{toast.message}</p>
          </div>
          <button
            onClick={() => removeToast(toast.id)}
            className="text-on-surface-variant hover:text-on-surface transition-colors p-0.5"
          >
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>
        </div>
      ))}
    </div>
  );
}
