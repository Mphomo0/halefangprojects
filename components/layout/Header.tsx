"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Construction & Renovations", href: "/services/construction-renovations" },
      { label: "Painting", href: "/services/painting" },
      { label: "Roofing & Ceiling", href: "/services/roofing-ceiling" },
      { label: "Paving & Flooring", href: "/services/paving-flooring" },
      { label: "Plumbing", href: "/services/plumbing" },
      { label: "House Plans", href: "/services/house-plans" },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border"
          : "bg-white lg:bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex items-center gap-2">
            <span className={`text-xl lg:text-2xl font-bold tracking-tight transition-colors ${
              scrolled ? "text-foreground" : "text-foreground lg:text-white"
            }`}>
              <span className="text-accent">Halefang</span>{" "}
              <span className="font-light">Projects</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => link.children && setOpenDropdown(link.href)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={link.href}
                  className={`flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    scrolled
                      ? "text-foreground/80 hover:text-accent hover:bg-accent-light/50"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                  {link.children && (
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        openDropdown === link.href ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </Link>
                {link.children && openDropdown === link.href && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-lg border border-border py-2"
                  >
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2.5 text-sm text-foreground/80 hover:text-accent hover:bg-accent-light/30 transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
                <a
              href="tel:0121118434"
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                scrolled
                  ? "text-foreground/80 hover:text-accent"
                  : "text-foreground/80 lg:text-white/80 hover:text-accent lg:hover:text-white"
              }`}
            >
              <Phone className="w-4 h-4 text-accent" />
              012 111 8434
            </a>
            <Button
              href="/get-a-quote"
              size="sm"
              className={scrolled ? "!text-black" : "!text-black lg:!text-white border-white/30 hover:bg-white/10"}
            >
              Get a Quote
            </Button>
          </div>

          <button
            onClick={() => setMobileOpen(true)}
            className={`lg:hidden p-2 transition-colors ${
              scrolled ? "text-foreground/80 hover:text-accent" : "text-foreground/80 lg:text-white/80 hover:text-accent lg:hover:text-white"
            }`}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-white z-50 lg:hidden shadow-2xl"
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <span className="text-lg font-bold">
                <span className="text-accent">Halefang</span> Projects
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 text-foreground/80 hover:text-accent"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="p-4 space-y-1 overflow-y-auto max-h-[calc(100vh-80px)]">
              {navLinks.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => {
                      if (!link.children) setMobileOpen(false);
                    }}
                    className="flex items-center justify-between px-3 py-3 text-foreground/80 hover:text-accent rounded-lg hover:bg-accent-light/30 transition-colors"
                  >
                    {link.label}
                    {link.children && (
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          openDropdown === link.href ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </Link>
                  {link.children && (
                    <div className="ml-4 space-y-1">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className="block px-3 py-2 text-sm text-foreground/70 hover:text-accent rounded-lg hover:bg-accent-light/30 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4 space-y-3">
                <a
                  href="tel:0121118434"
                  className="flex items-center gap-2 px-3 py-3 text-foreground/80 hover:text-accent transition-colors"
                >
                  <Phone className="w-4 h-4 text-accent" />
                  012 111 8434
                </a>
                <Button href="/get-a-quote" className="w-full !text-black" onClick={() => setMobileOpen(false)}>
                  Get a Free Quote
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
