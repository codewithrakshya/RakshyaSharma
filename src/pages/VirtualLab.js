import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet";

const TOUR_PATH = "/virtual-lab-tour/index.html";
const OWNER_URL = "https://computational-genomics-office.rakshyausharma.chatgpt.site";

export default function VirtualLab() {
  const frameRef = useRef(null);
  const [height, setHeight] = useState(1050);

  // The locally served tour is a standalone, presentation-only document.
  // Observe its layout to avoid scrollbars or impact on the existing site's styles.
  useEffect(() => {
    const frame = frameRef.current;
    let observer;
    function measure() {
      observer?.disconnect();
      try {
        const doc = frame?.contentDocument;
        const main = doc?.querySelector("main");
        if (!main) return;
        const resize = () => setHeight(Math.ceil(main.getBoundingClientRect().height) + 4);
        resize();
        if (typeof ResizeObserver !== "undefined") {
          observer = new ResizeObserver(resize);
          observer.observe(main);
        }
      } catch {
        // The visitor can still scroll the iframe if the browser denies measurement.
      }
    }
    frame?.addEventListener("load", measure);
    measure();
    return () => {
      frame?.removeEventListener("load", measure);
      observer?.disconnect();
    };
  }, []);

  return (
    <main className="min-h-screen pt-24 pb-8 bg-blush-50">
      <Helmet>
        <title>Virtual Lab | Rakshya U. Sharma</title>
        <meta name="description" content="A public, illustrated tour of Rakshya Sharma's AI-assisted computational genomics workflow and human-led scientific review." />
        <link rel="canonical" href="https://rakshyausharma.com/virtual-lab" />
        <meta property="og:title" content="Virtual Lab | Rakshya U. Sharma" />
        <meta property="og:url" content="https://rakshyausharma.com/virtual-lab" />
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3 flex-wrap">
        <span className="text-sm font-medium text-blush-800">Research portfolio / Virtual Lab</span>
        <a
          href={OWNER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-blush-900 bg-white border border-blush-200 rounded-lg hover:bg-blush-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blush-500"
          aria-label="Owner Login — opens the separate authenticated private Lab HQ"
        >
          <span aria-hidden="true">🔒</span> Owner Login
        </a>
      </div>
      <iframe
        ref={frameRef}
        src={TOUR_PATH}
        title="Read-only Computational Genomics Lab visitor tour"
        className="block w-full border-0 max-w-7xl mx-auto"
        style={{ height: height + "px" }}
        referrerPolicy="no-referrer"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-sm text-ink-600">
        The public tour is independent of my private Lab HQ. It contains no private files, real task records, or access to AI agents.
      </div>
    </main>
  );
}
