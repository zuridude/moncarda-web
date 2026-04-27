"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const SITE_NAME = "Moncarda";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

const CTA_BUTTON = {
  label: "Contact Us",
  href: "/contact",
};

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add shadow on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-stone-50 transition-shadow duration-200 ${
        scrolled ? "shadow-md" : "shadow-none"
      }`}
    >
      {/* Main row */}
      <div className="mx-10 px-6 h-16 flex items-center justify-between ">

        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-semibold text-stone-800 tracking-tight hover:text-stone-400 transition-colors  font-serif leading-[1.1]"
        >
          {SITE_NAME}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-sm font-medium text-gray-500 rounded-md hover:bg-gray-100 hover:text-gray-900 transition-colors "
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* CTA — hidden on mobile */}
          <Link
            href={CTA_BUTTON.href}
            className="hidden md:inline-block bg-stone-800 text-stone-50 text-xs tracking-widest uppercase px-8 py-4 hover:bg-stone-700 transition-colors"
          >
            {CTA_BUTTON.label}
          </Link>

          {/* Hamburger — visible on mobile */}
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="md:hidden flex flex-col justify-center gap-1.5 w-9 h-9 p-1.5 rounded-md hover:bg-gray-100 transition-colors"
          >
            <span
              className={`block h-0.5 bg-gray-700 rounded transition-transform duration-200 ${
                menuOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 bg-gray-700 rounded transition-opacity duration-200 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 bg-gray-700 rounded transition-transform duration-200 ${
                menuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-6 pt-3 pb-4 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="px-3 py-2.5 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-100 hover:text-gray-900 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={CTA_BUTTON.href}
            onClick={() => setMenuOpen(false)}
            className="mt-2 text-center px-4 py-2.5 text-sm font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            {CTA_BUTTON.label}
          </Link>
        </div>
      )}
    </header>
  );
}
