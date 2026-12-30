import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { scroller } from "react-scroll";
import { HiXMark } from "react-icons/hi2";

// The same illustrated researcher from the Virtual Lab, with scripted greetings.
// This guide does not represent live AI activity or connect to the private lab.
const greetings = [
  {
    message: "Hi, I’m Rakshya! Curious how I work? Come meet my virtual lab.",
    label: "Meet my virtual lab",
    to: "/virtual-lab",
  },
  {
    message: "I study how genetics and biological context shape disease risk.",
    label: "Explore my research",
    to: "/portfolio",
  },
  {
    message: "Want to read the science? Here are my publications.",
    label: "See publications",
    to: "/publications",
  },
  {
    message: "Curious about my background or research? Ask my AI guide.",
    label: "Ask Rakshya AI",
    section: "ai-avatar",
  },
];

function NookResearcher() {
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true" className="w-14 h-14">
      <circle cx="40" cy="40" r="39" fill="#f9dce6"/>
      <circle cx="29" cy="13" r="12" fill="#372733"/>
      <rect x="13" y="11" width="54" height="57" rx="25" fill="#382834"/>
      <path d="M17 70 Q20 54 40 54 Q60 54 63 70 Q40 87 17 70" fill="#ac5076"/>
      <ellipse cx="40" cy="56" rx="9" ry="6" fill="#fff6e8"/>
      <ellipse cx="40" cy="37" rx="23" ry="21" fill="#d99c74"/>
      <path d="M16 34 Q14 10 40 10 Q65 11 64 33 Q53 31 46 20 Q36 31 16 34" fill="#382834"/>
      {[30,50].map(x => (
        <g key={x}>
          <circle cx={x} cy="38" r="8.6" fill="#fff8f21c" stroke="#503040" strokeWidth="2.3"/>
          <ellipse cx={x} cy="38" rx="2.4" ry="3.2" fill="#352131"/>
          <circle cx={x-0.6} cy="37" r="0.8" fill="white"/>
          <ellipse cx={x} cy="47" rx="4" ry="2" fill="#ec8189"/>
        </g>
      ))}
      <path d="M39 37h2M36 49q4 5 8 0" fill="none" stroke="#71384a" strokeWidth="2" strokeLinecap="round"/>
      <path d="M52 20l7 5m-9-1 6 5" stroke="#ffc3d0" strokeWidth="2.8" strokeLinecap="round"/>
    </svg>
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
            className="relative rounded-2xl border border-indigo-200 bg-white p-4 text-left shadow-xl"
          >
            <span aria-hidden="true" className="absolute right-6 -bottom-1.5 w-3 h-3 rotate-45 border-b border-r border-indigo-200 bg-white" />
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-700">Rakshya</span>
              <button type="button" className="rounded-full p-1 text-gray-500 hover:bg-indigo-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400" onClick={() => setExpanded(false)} aria-label="Minimize portfolio guide">
                <HiXMark className="w-5 h-5" />
              </button>
            </div>
            <p aria-live="polite" className="mt-2 leading-relaxed text-sm font-medium text-gray-800">{greeting.message}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {greeting.to ? (
                <Link className="inline-flex rounded-full bg-indigo-800 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400" to={greeting.to} onClick={() => setExpanded(false)}>{greeting.label}</Link>
              ) : (
                <button className="rounded-full bg-indigo-800 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400" type="button" onClick={openSection}>{greeting.label}</button>
              )}
              <button type="button" className="px-2 py-2 text-sm font-semibold text-indigo-800 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-md" onClick={() => setIndex((n) => (n + 1) % greetings.length)}>Next</button>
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
        className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-rose-200 bg-rose-50 shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300"
      >
        <NookResearcher />
      </motion.button>
    </motion.aside>
  );
}
