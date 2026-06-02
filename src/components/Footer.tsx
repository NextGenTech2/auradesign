"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest dark:bg-inverse-surface border-t border-outline-variant/20 dark:border-outline-variant/10 mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4 md:px-20 py-12 max-w-[1440px] mx-auto">
        <div className="space-y-6">
          <div className="font-display text-headline-md text-primary dark:text-primary-fixed">AURA</div>
          <p className="font-sans text-body-md text-on-surface-variant max-w-sm">
            Architectural precision and curated excellence for the modern residential and commercial sanctuary. Defining the future of luxury sanitaryware.
          </p>
          <div className="flex space-x-6">
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#" title="Brand Awareness">
              <span className="material-symbols-outlined">brand_awareness</span>
            </a>
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#" title="Global Coverage">
              <span className="material-symbols-outlined">public</span>
            </a>
            <a className="text-on-surface-variant hover:text-primary transition-colors" href="#" title="Email Inquiries">
              <span className="material-symbols-outlined">alternate_email</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div className="flex flex-col space-y-4">
            <span className="font-label-md text-label-md text-primary font-bold">Resources</span>
            <Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="/privacy">
              Privacy Policy
            </Link>
            <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
              Technical Support
            </a>
            <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
              Sustainability
            </a>
            <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
              CAD Files
            </a>
          </div>
          <div className="flex flex-col space-y-4">
            <span className="font-label-md text-label-md text-primary font-bold">Company</span>
            <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
              Brand Partnerships
            </a>
            <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
              Architect Portal
            </a>
            <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
              Showrooms
            </a>
            <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
              Contact
            </a>
          </div>
        </div>
      </div>

      <div className="px-4 md:px-20 py-8 border-t border-outline-variant/10 max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-label-sm text-label-sm text-on-surface-variant/60 uppercase tracking-widest text-center md:text-left">
          © 2026 AURA SANITARYWARE. ARCHITECTURAL PRECISION. Proprietor: Gupta Enterprise | +91-9955313736
        </p>
        <div className="flex space-x-4 shrink-0">
          <span className="font-label-sm text-label-sm text-on-surface-variant/40">v. 4.2.0</span>
        </div>
      </div>
    </footer>
  );
}
