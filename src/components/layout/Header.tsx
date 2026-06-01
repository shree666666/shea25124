"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { NAV_ITEMS, CLINIC_INFO } from "@/lib/constants";
import Logo from "@/components/shared/Logo";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  return (
    <>
      {/* Top bar */}
      <div className="bg-primary-500 text-white text-xs py-1.5 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <span>Serving Westmead &amp; Oatlands, Sydney NSW</span>
          <div className="flex items-center gap-6">
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="flex items-center gap-1.5 hover:text-primary-100 transition-colors"
            >
              <Phone className="w-3 h-3" />
              {CLINIC_INFO.phone}
            </a>
            <span className="text-primary-200">|</span>
            <span>Mon–Sat: 8 AM – 7 PM</span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          isScrolled
            ? "glass-effect shadow-lg shadow-primary-500/5 border-b border-border/50"
            : "bg-white"
        )}
      >
        <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <Logo />
            <div>
              <span className="block font-montserrat font-black text-charcoal text-[0.95rem] leading-tight group-hover:text-primary-500 transition-colors">
                Universal Dental
              </span>
              <span className="block font-montserrat font-medium text-primary-500 text-[0.7rem] tracking-widest uppercase leading-tight">
                Centre
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <div key={item.href} className="relative group">
                {item.children ? (
                  <>
                    <button
                      className={cn(
                        "flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                        pathname.startsWith(item.href)
                          ? "text-primary-500 bg-primary-50"
                          : "text-charcoal hover:text-primary-500 hover:bg-primary-50/60"
                      )}
                      onMouseEnter={() => setOpenDropdown(item.label)}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      {item.label}
                      <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180 duration-200" />
                    </button>
                    <div
                      className={cn(
                        "absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-border/50 py-2 z-50 transition-all duration-200",
                        openDropdown === item.label
                          ? "opacity-100 visible translate-y-0"
                          : "opacity-0 invisible -translate-y-2"
                      )}
                      onMouseEnter={() => setOpenDropdown(item.label)}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2.5 text-sm text-charcoal hover:bg-primary-50 hover:text-primary-600 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                      pathname === item.href
                        ? "text-primary-500 bg-primary-50"
                        : "text-charcoal hover:text-primary-500 hover:bg-primary-50/60"
                    )}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a href={`tel:${CLINIC_INFO.phone}`}>
              <Button variant="outline" size="sm">
                <Phone className="w-3.5 h-3.5" />
                {CLINIC_INFO.phone}
              </Button>
            </a>
            <Link href="/contact#appointment">
              <Button size="sm">Book Appointment</Button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden p-2 rounded-xl text-charcoal hover:bg-primary-50 hover:text-primary-500 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </nav>

        {/* Mobile menu */}
        <div
          className={cn(
            "lg:hidden overflow-hidden transition-all duration-300 border-t border-border/50",
            isMobileOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
          )}
        >
          <div className="px-6 py-4 space-y-1 bg-white">
            {NAV_ITEMS.map((item) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors",
                    pathname === item.href
                      ? "text-primary-500 bg-primary-50"
                      : "text-charcoal hover:text-primary-500 hover:bg-primary-50"
                  )}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="ml-4 mt-1 space-y-0.5">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2 rounded-lg text-xs text-muted-foreground hover:text-primary-500 hover:bg-primary-50/50 transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-3 pb-2 space-y-2">
              <a href={`tel:${CLINIC_INFO.phone}`} className="block">
                <Button variant="outline" className="w-full" size="sm">
                  <Phone className="w-3.5 h-3.5" />
                  {CLINIC_INFO.phone}
                </Button>
              </a>
              <Link href="/contact#appointment" className="block">
                <Button className="w-full" size="sm">
                  Book Appointment
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
