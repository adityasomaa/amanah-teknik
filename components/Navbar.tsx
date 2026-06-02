"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "./Logo";
import { nav, site, waLink } from "@/lib/site";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on route change & lock scroll while open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-ink/5 bg-white/85 backdrop-blur-lg"
            : "bg-transparent"
        }`}
      >
        <nav className="container-px flex h-[68px] items-center justify-between">
          <Logo />

          {/* Desktop nav */}
          <ul className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                      active
                        ? "text-brand-700"
                        : "text-ink-soft hover:text-brand-700"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-brand-50"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={waLink(
                "Halo Amanah Teknik, saya ingin tanya soal layanan service."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-flame"
            >
              <WaIcon className="h-4 w-4" />
              Hubungi via WA
            </a>
          </div>

          {/* Hamburger — mobile & tablet */}
          <button
            type="button"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative z-50 grid h-11 w-11 place-items-center rounded-xl border border-ink/10 bg-white/80 backdrop-blur lg:hidden"
          >
            <span className="sr-only">Menu</span>
            <div className="flex w-5 flex-col items-end gap-[5px]">
              <motion.span
                animate={open ? { rotate: 45, y: 7, width: "100%" } : { rotate: 0, y: 0, width: "100%" }}
                className="block h-0.5 rounded-full bg-ink"
              />
              <motion.span
                animate={open ? { opacity: 0 } : { opacity: 1, width: "70%" }}
                className="block h-0.5 w-3.5 rounded-full bg-ink"
              />
              <motion.span
                animate={open ? { rotate: -45, y: -7, width: "100%" } : { rotate: 0, y: 0, width: "85%" }}
                className="block h-0.5 rounded-full bg-ink"
              />
            </div>
          </button>
        </nav>
      </header>

      {/* Mobile / tablet drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="fixed right-0 top-0 z-40 flex h-[100dvh] w-[min(86vw,360px)] flex-col bg-white px-6 pb-8 pt-24 shadow-2xl lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
            >
              <ul className="flex flex-col gap-1">
                {nav.map((item, i) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 * i + 0.1 }}
                    >
                      <Link
                        href={item.href}
                        className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-bold ${
                          active
                            ? "bg-brand-50 text-brand-700"
                            : "text-ink hover:bg-ink/5"
                        }`}
                      >
                        {item.label}
                        <span className="text-ink-muted">→</span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-auto flex flex-col gap-3 pt-6">
                <a
                  href={waLink(
                    "Halo Amanah Teknik, saya ingin tanya soal layanan service."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-flame w-full"
                >
                  <WaIcon className="h-4 w-4" />
                  Chat WhatsApp
                </a>
                <a href={`tel:${site.phoneRaw}`} className="btn-ghost w-full">
                  Telepon {site.phoneDisplay}
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function WaIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.02ZM12.04 20.15a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43-.14-.01-.31-.01-.48-.01a.92.92 0 0 0-.67.31c-.23.25-.88.86-.88 2.1 0 1.24.9 2.43 1.03 2.6.12.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}
