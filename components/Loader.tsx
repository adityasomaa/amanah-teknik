"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export default function Loader() {
  const [done, setDone] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    // Lock scroll while the loader is visible.
    document.body.style.overflow = "hidden";
    const min = reduce ? 350 : 1500;
    const start = performance.now();

    const finish = () => {
      const elapsed = performance.now() - start;
      const wait = Math.max(0, min - elapsed);
      window.setTimeout(() => setDone(true), wait);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("load", finish);
    };
  }, [reduce]);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-ink"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
        >
          {/* Sweep-up reveal panel */}
          <motion.div
            className="absolute inset-0 origin-bottom bg-brand-950"
            initial={{ scaleY: 1 }}
            exit={{ scaleY: 0, transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
          />

          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 shadow-glowblue"
            >
              <svg viewBox="0 0 24 24" className="h-12 w-12 animate-flicker" aria-hidden>
                <path
                  d="M12 2.5c1.2 2.4.6 3.9-.6 5.2-1.4 1.5-2.2 2.9-1 5 .4-.9 1-1.5 1.7-1.9-.3 1.6.4 2.5 1.4 3.2 1.7 1.2 2.4 3 1.6 4.9-.7 1.7-2.5 2.9-4.6 2.9-3 0-5.4-2.1-5.4-5.1 0-2.2 1.2-3.7 2.2-5.1-.1 1 .2 1.8.9 2.3.2-2.5.9-4.4 2.4-6 1.2-1.3 1.3-3 0.4-5.3Z"
                  fill="#ff7a36"
                />
              </svg>
            </motion.div>

            <div className="flex flex-col items-center gap-3">
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.5 }}
                className="font-display text-lg font-extrabold tracking-tight text-white"
              >
                Amanah Teknik
              </motion.span>

              {/* Progress bar */}
              <div className="h-1 w-44 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-flame-400 to-flame-600"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: reduce ? 0.3 : 1.4, ease: "easeInOut" }}
                />
              </div>
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/45">
                Menyiapkan layanan…
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
