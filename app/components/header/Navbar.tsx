"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-surface-container-lowest/80 backdrop-blur-md border-b border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-6 h-20 flex items-center justify-between relative">
        {/* Logo Container */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-44 h-12 sm:w-60 sm:h-14 md:w-[280px] md:h-16 flex-shrink-0 transition-all duration-200">
            <Image
              src="/Planora-bim-company-logo.png"
              alt="Planora Logo Mark"
              fill
              className="object-contain object-left"
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/"
            className="text-xs font-mono uppercase tracking-wider text-on-surface-variant hover:text-electric-blue transition-colors"
          >
            Home
          </Link>
          <Link
            href="/services"
            className="text-xs font-mono uppercase tracking-wider text-on-surface-variant hover:text-electric-blue transition-colors"
          >
            Services
          </Link>
          <Link
            href="/blog"
            className="text-xs font-mono uppercase tracking-wider text-on-surface-variant hover:text-electric-blue transition-colors"
          >
            Blogs
          </Link>
          <Link
            href="/contact"
            className="px-3 py-1.5 text-xs font-mono uppercase tracking-wider bg-primary hover:bg-primary-container text-white rounded transition-colors"
          >
            Contact Us
          </Link>
        </nav>

        {/* Mobile Menu Action Toggle Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          type="button"
          className="md:hidden p-2 rounded text-on-surface-variant hover:bg-surface-container-high transition-colors focus:outline-none"
          aria-label="Toggle navigation drawer menu"
        >
          {isMenuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          )}
        </button>

        {/* Mobile Dropdown Menu Panel Overlay */}
        {isMenuOpen && (
          <div className="absolute top-20 left-0 right-0 w-full bg-surface-container-lowest border-b border-outline-variant px-6 py-6 flex flex-col gap-4 shadow-xl md:hidden z-50 animate-in fade-in slide-in-from-top-4 duration-200">
            <Link
              onClick={() => setIsMenuOpen(false)}
              href="/"
              className="text-sm font-mono uppercase tracking-wider text-on-surface-variant hover:text-electric-blue py-2 border-b border-outline-variant/30 transition-colors"
            >
              Home
            </Link>
            <Link
              onClick={() => setIsMenuOpen(false)}
              href="/services"
              className="text-sm font-mono uppercase tracking-wider text-on-surface-variant hover:text-electric-blue py-2 border-b border-outline-variant/30 transition-colors"
            >
              Services
            </Link>
            <Link
              onClick={() => setIsMenuOpen(false)}
              href="/blog"
              className="text-sm font-mono uppercase tracking-wider text-on-surface-variant hover:text-electric-blue py-2 border-b border-outline-variant/30 transition-colors"
            >
              Technical Blog
            </Link>
            <Link
              onClick={() => setIsMenuOpen(false)}
              href="/contact"
              className="w-full text-center py-3 text-xs font-mono uppercase tracking-wider bg-primary hover:bg-primary-container text-white rounded transition-colors mt-2"
            >
              Contact Us
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
