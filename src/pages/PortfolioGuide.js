import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { scroller } from "react-scroll";
import { HiXMark } from "react-icons/hi2";

// The same illustrated researcher from the Virtual Lab, with scripted greetings.
// This guide does not represent live AI activity or connect to the private lab.
const greetings = [
  {
    message: "Hi! Welcome to my little corner of computational genomics. Want to see how my research mind works?",
    label: "Meet my virtual lab",
    to: "/virtual-lab",
  },
  {
    message: "I'm curious about how genetics and biological context shape disease risk. Take a look at the projects behind those questions.",
    label: "Explore my research",
    to: "/portfolio",
  },
  {
    message: "Prefer reading the science? My publications and preprints are all together here.",
    label: "See publications",
    to: "/publications",
  },
  {
    message: "Have a question about my background, research or technical skills? You can try my existing public AI portfolio guide.",
    label: "Ask Rakshya AI",
    section: "ai-avatar",
  },
];

function PixelResearcher() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current?.getContext("2d");
    if (!c) return;
    c.clearRect(0, 0, 42, 42);
    const r = (x, y, w, h, color) => {
      c.fillStyle = color;
      c.fillRect(x, y, w, h);
    };
    // Hair, warm skin tone, the researcher's green jacket and a tiny raised hand.
    r(13, 6, 16, 2, "#2d2726"); r(11, 8, 20, 8, "#2d2726");
    r(10, 13, 5, 16, "#2d2726"); r(27, 12, 5, 17, "#2d2726");
    r(14, 13, 14, 12, "#c68759"); r(12, 17, 3, 6, "#c68759");
    r(27, 17, 3, 6, "#c68759"); r(15, 12, 5, 2, "#2d2726");
    r(20, 10, 7, 4, "#2d2726"); r(26, 13, 3, 3, "#2d2726");
    r(17, 17, 2, 3, "#3b3b32"); r(23, 17, 2, 3, "#3b3b32");
    r(19, 21, 4, 1, "#8b533c"); r(19, 25, 4, 3, "#c68759");
    r(14, 27, 14, 10, "#37664c"); r(17, 27, 8, 2, "#f9edda");
    r(11, 28, 5, 8, "#37664c"); r(10, 34, 4, 4, "#c68759");
    r(27, 27, 6, 6, "#37664c"); r(31, 21, 4, 10, "#37664c");
    r(31, 16, 4, 7, "#c68759"); r(32, 14, 2, 3, "#c68759");
    r(15, 36, 12, 3, "#4a514a"); r(15, 39, 5, 3, "#303a33");
    r(23, 39, 5, 3, "#303a33");
  }, []);
  return (
    <canvas
      ref={ref}
      width={42}
      height={42}
      aria-hidden="true"
      className="w-12 h-12"
      style={{ imageRendering: "pixelated" }}
    />
  );
}

export default function PortfolioGuide() {
  const [expanded, setExpanded] = useState(false);
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const greeting = greetings[index];
  useEffect(() => {
    let timer;
    // On small screens it stays collapsed until opened, so it won't cover the page.
    if (window.matchMedia("(min-width: 768px)").matches) {
      timer = window.setTimeout(() => setExpanded(true), 1100);
    }
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (!expanded) return;
    const close = (event) => {
      if (event.key === "Escape") setExpanded(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [expanded]);

  const openSection = () => {
    setExpanded(false);
    scroller.scrollTo(greeting.section, {
      smooth: !reduceMotion,
      duration: reduceMotion ? 0 : 500,
    });
  };
  return (
    <motion.aside
      aria-label="Illustrated portfolio guide"
      className="fixed z-40 bottom-4 right-4 sm:bottom-6 sm:right-6 flex flex-col items-end gap-3"
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.35 }}
    >
      <AnimatePresence>
        {expanded && (
          <motion.div
            id="portfolio-guide-bubble"
            key="bubble"
            role="region"
            aria-label="Portfolio guide greeting"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.95, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.95, y: 6 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            style={{ width: "min(300px, calc(100vw - 2rem))" }}
            className="relative rounded-2xl border border-rose-200 bg-white p-4 text-left shadow-xl"
          >
            <span aria-hidden="true" className="absolute right-6 -bottom-1.5 w-3 h-3 rotate-45 border-b border-r border-rose-200 bg-white" />
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-rose-700">My portfolio guide</span>
              <button type="button" className="rounded-full p-1 text-gray-500 hover:bg-rose-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400" onClick={() => setExpanded(false)} aria-label="Minimize portfolio guide">
                <HiXMark className="w-5 h-5" />
              </button>
            </div>
            <p aria-live="polite" className="mt-2 leading-relaxed text-sm font-medium text-gray-800">{greeting.message}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {greeting.to ? (
                <Link className="inline-flex rounded-full bg-rose-800 px-3 py-2 text-sm font-semibold text-white hover:bg-rose-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400" to={greeting.to} onClick={() => setExpanded(false)}>{greeting.label}</Link>
              ) : (
                <button className="rounded-full bg-rose-800 px-3 py-2 text-sm font-semibold text-white hover:bg-rose-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400" type="button" onClick={openSection}>{greeting.label}</button>
              )}
              <button type="button" className="px-2 py-2 text-sm font-semibold text-rose-800 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 rounded-md" onClick={() => setIndex((n) => (n + 1) % greetings.length)}>Next</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        type="button"
        aria-label={expanded ? "Minimize illustrated portfolio guide" : "Open illustrated portfolio guide"}
        aria-expanded={expanded}
        aria-controls={expanded ? "portfolio-guide-bubble" : undefined}
        onClick={() => setExpanded((open) => !open)}
        whileHover={reduceMotion ? undefined : { y: -3 }}
        className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-rose-200 bg-rose-50 shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-rose-300"
      >
        <PixelResearcher />
      </motion.button>
    </motion.aside>
  );
}
