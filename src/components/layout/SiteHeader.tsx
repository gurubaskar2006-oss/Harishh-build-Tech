"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpenForPath, setMobileOpenForPath] = useState<string | null>(null);
  const [servicesOpenForPath, setServicesOpenForPath] = useState<string | null>(
    null
  );
  const dropdownRef = useRef<HTMLDivElement>(null);

  const mobileOpen = mobileOpenForPath === pathname;
  const servicesOpen = servicesOpenForPath === pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpenForPath(null);
        setMobileOpenForPath(null);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpenForPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const servicesItem = siteConfig.navigation.find(
    (item) => item.children && item.children.length > 0
  );

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-4 sm:top-4 sm:px-6 lg:px-8">
      <div
        className="pointer-events-auto relative mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 overflow-visible rounded-2xl border px-3.5 transition-all duration-300 sm:h-16 sm:px-6"
        style={{
          backgroundColor: scrolled
            ? "rgba(14, 21, 29, 0.72)"
            : "rgba(14, 21, 29, 0.44)",
          backgroundImage:
            "linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 45%, rgba(255,255,255,0.02) 70%, rgba(196,154,98,0.10) 100%)",
          borderColor: scrolled
            ? "rgba(255, 255, 255, 0.26)"
            : "rgba(255, 255, 255, 0.20)",
          backdropFilter: "blur(24px) saturate(180%)",
          WebkitBackdropFilter: "blur(24px) saturate(180%)",
          boxShadow: [
            "inset 0 1.5px 0 rgba(255, 255, 255, 0.40)",
            "inset 0 -1px 0 rgba(255, 255, 255, 0.12)",
            "inset 1px 0 0 rgba(255, 255, 255, 0.14)",
            "inset -1px 0 0 rgba(255, 255, 255, 0.14)",
            scrolled
              ? "0 20px 48px rgba(4, 10, 16, 0.42)"
              : "0 14px 36px rgba(4, 10, 16, 0.26)",
          ].join(", "),
        }}
      >
        {/* Crisp top specular edge highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
        />
        {/* Brand Logo (exact vector & typography from HBT LOGO v1) */}
        <Link
          href="/"
          className="group inline-flex min-w-0 shrink items-center focus-visible:outline-bronze"
          aria-label={`${siteConfig.brandName} Home`}
        >
          <img
            src="/images/hbt-logo-light.svg"
            alt="HARISHH BUILD TECH — Soumiya Construction"
            width={220}
            height={40}
            className="h-7 w-auto max-w-[185px] object-contain transition-opacity group-hover:opacity-90 sm:h-9 sm:max-w-[225px] lg:h-10 lg:max-w-none"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-5 lg:flex"
        >
          {siteConfig.navigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  (item.href === "/services" && pathname.startsWith("/services"));

            if (item.children) {
              return (
                <div key={item.label} ref={dropdownRef} className="relative">
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    onClick={() =>
                      setServicesOpenForPath((prev) =>
                        prev === pathname ? null : pathname
                      )
                    }
                    className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 font-sans text-xs font-medium tracking-[0.06em] uppercase transition-all ${
                      isActive
                        ? "border border-white/18 bg-white/12 text-bronze shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                        : "text-ivory/88 hover:bg-white/8 hover:text-soft-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        servicesOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.18 }}
                        className="glass-dark-elevated glass-specular absolute left-0 top-full mt-3 w-[430px] rounded-2xl p-3.5 text-soft-white"
                      >
                        <div className="mb-2 border-b border-white/12 px-2.5 pb-2 font-sans font-semibold text-[10px] tracking-[0.18em] uppercase text-bronze">
                          Architectural Capabilities
                        </div>
                        <div className="grid gap-1">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setServicesOpenForPath(null)}
                              className="group flex items-start justify-between gap-3 rounded-xl p-2.5 transition-colors hover:bg-white/10"
                            >
                              <div>
                                <div className="font-sans text-xs font-semibold tracking-[0.06em] uppercase text-soft-white group-hover:text-bronze">
                                  {child.label}
                                </div>
                                <div className="mt-0.5 text-xs leading-relaxed text-ivory/75">
                                  {child.description}
                                </div>
                              </div>
                              <ArrowUpRight
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bronze opacity-0 transition-opacity group-hover:opacity-100"
                                aria-hidden="true"
                              />
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`rounded-xl px-3 py-1.5 font-sans text-xs font-medium tracking-[0.06em] uppercase transition-all ${
                  isActive
                    ? "border border-white/18 bg-white/12 text-bronze shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                    : "text-ivory/88 hover:bg-white/8 hover:text-soft-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-2.5">
          <div className="hidden lg:flex">
            <Button
              href="/contact"
              variant="bronze"
              size="sm"
            >
              <span>Discuss Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </div>

          <button
            type="button"
            onClick={() =>
              setMobileOpenForPath((prev) =>
                prev === pathname ? null : pathname
              )
            }
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/8 text-soft-white transition-colors hover:border-bronze hover:bg-white/14 sm:h-10 sm:w-10 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Fullscreen Frosted Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="glass-dark-elevated glass-specular pointer-events-auto fixed inset-x-4 top-22 bottom-4 z-40 overflow-y-auto rounded-2xl p-6 text-ivory lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-6">
              <div className="flex flex-col divide-y divide-white/10">
                {siteConfig.navigation
                  .filter((item) => !item.children)
                  .map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpenForPath(null)}
                      className="flex items-center justify-between py-3.5 font-display text-3xl tracking-wide text-soft-white hover:text-bronze"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        className="h-5 w-5 text-bronze"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
              </div>

              {servicesItem?.children ? (
                <div className="border-t border-white/15 pt-5">
                  <div className="mb-3 font-sans font-semibold text-[11px] tracking-[0.18em] uppercase text-bronze">
                    Services
                  </div>
                  <div className="grid gap-1.5">
                    {servicesItem.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMobileOpenForPath(null)}
                        className="rounded-xl px-2.5 py-2 text-sm text-ivory/88 hover:bg-white/10 hover:text-bronze"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="pt-2">
                <Button
                  href="/contact"
                  variant="bronze"
                  size="lg"
                  onClick={() => setMobileOpenForPath(null)}
                  className="w-full"
                >
                  <span>Discuss Your Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
