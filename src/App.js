import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Helmet from "react-helmet";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Navigation from "./nav/nav";
import Footer from "./pages/Footer";
import Blog from "./pages/Blogs/Blog";
import BlogPost from "./pages/Blogs/BlogPost";
const Main = lazy(() => import("./pages/main"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const Publications = lazy(() => import("./pages/Publications"));
const VirtualLab = lazy(() => import("./pages/VirtualLab"));
const About = lazy(() => import("./pages/About"));

const portfolioTheme = createTheme({
  palette: {
    primary: { main: "#995f70", dark: "#6e4050", light: "#c0919c", contrastText: "#ffffff" },
    background: { default: "#faf0f1", paper: "#ffffff" },
    text: { primary: "#402e35", secondary: "#6a5257" },
    divider: "#e7d8db",
  },
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        notchedOutline: { borderColor: "#d3bcc1" },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={portfolioTheme}>
    <div className="App font-poppins bg-blush-50 text-ink-900">
      <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute", pointerEvents: "none" }}>
        <defs>
          <filter id="portfolio-rose-logo" colorInterpolationFilters="sRGB">
            {/* Map the original logo's dark-to-light tones to rose-to-white. */}
            <feColorMatrix type="matrix" values="
              0.1076 0.3619 0.0365 0 0.4941
              0.1475 0.4963 0.0501 0 0.3059
              0.1351 0.4543 0.0459 0 0.3647
              0 0 0 1 0" />
          </filter>
        </defs>
      </svg>
      <Helmet>
        <title>Rakshya Sharma | Bioinformatician</title>
        <meta
          name="description"
          content="Portfolio of Rakshya Sharma, a San Francisco-based bioinformatician and quantitative research analyst."
        />
        <link rel="canonical" href="https://rakshyausharma.com" />
        <meta
          property="og:title"
          content="Rakshya Sharma | Bioinformatician"
        />
        <meta
          property="og:description"
          content="Research portfolio spanning computational biology, statistical genetics, population health, and reproducible workflows."
        />
        <meta property="og:url" content="https://rakshyausharma.com" />
        <meta property="og:type" content="profile" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Rakshya Sharma",
            url: "https://rakshyausharma.com",
            jobTitle: "Bioinformatician",
            affiliation: {
              "@type": "Organization",
              name: "University of California, San Francisco",
            },
            alumniOf: {
              "@type": "CollegeOrUniversity",
              name: "University of California, Santa Cruz",
            },
            sameAs: [
              "https://www.linkedin.com/in/rakshyausharma",
              "https://github.com/codewithrakshya",
              "https://orcid.org/0000-0002-7026-6598",
            ],
          })}
        </script>
      </Helmet>
      <BrowserRouter>
        <Suspense fallback={<div>Loading...</div>}>
          <Navigation />
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/blog/:id" element={<BlogPost />} />{" "}
            {/* Dynamic route first */}
            <Route path="/blog" element={<Blog />} />
            <Route path="/writing" element={<Blog />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/publications" element={<Publications />} />
            <Route path="/virtual-lab" element={<VirtualLab />} />
          </Routes>
          <Footer />
        </Suspense>
      </BrowserRouter>
    </div>
    </ThemeProvider>
  );
}

export default App;
