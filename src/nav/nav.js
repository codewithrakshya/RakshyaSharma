import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faLinkedinIn,
  faOrcid,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import rakshyaLogo from "../Images/rakshya-ai-logo.png";

const Navigation = () => {
  const [, setIsTop] = useState(true);
  const navigationLinks = [
    { label: "Home", to: "/" },
    { label: "Writing", to: "/writing" },
    { label: "Portfolio", to: "/portfolio" },
    { label: "Publications", to: "/publications" },
    { label: "Virtual Lab", to: "/virtual-lab" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Check if we are at the very top of the page
      setIsTop(window.scrollY === 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`absolute top-0 left-0 z-30 w-full transition-opacity duration-300  border-b border-blush-200 bg-blush-50 `}
    >
      <div className="relative flex items-center justify-center p-4">
        <Link
          to="/"
          className="absolute left-3 rounded-full md:left-5 focus:outline-none focus-visible:ring-4 focus-visible:ring-blush-300"
          aria-label="Rakshya Sharma home"
        >
          <img
            src={rakshyaLogo}
            alt=""
            className="portfolio-rose-logo w-10 h-10 rounded-full shadow-sm md:w-12 md:h-12"
          />
        </Link>
        <div className="flex min-w-0 flex-1 justify-start md:justify-center lg:flex-initial">
          <ul className="flex min-w-0 flex-row items-center gap-3 ml-12 overflow-x-auto whitespace-nowrap md:ml-16 md:gap-5 lg:gap-8">
            {navigationLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  end={link.to === "/"}
                  to={link.to}
                  className={({ isActive }) => `text-xs font-bold cursor-pointer sm:text-sm md:text-base lg:text-lg hover:text-blush-700 transition-colors ${isActive ? "text-blush-800 underline decoration-blush-400 underline-offset-[7px]" : "text-ink-800"}`}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="justify-end flex-1 hidden gap-4 pl-4 lg:flex">
          <a href="mailto:rakshyasharma09@gmail.com" aria-label="Email Rakshya">
            <FontAwesomeIcon icon={faEnvelope} className="text-xl hover:text-blush-600" />
          </a>
          <a
            href="https://github.com/codewithrakshya"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Rakshya on GitHub"
          >
            <FontAwesomeIcon
              icon={faGithub}
              className="text-xl hover:text-ink-700"
            />
          </a>
          <a
            href="https://www.linkedin.com/in/rakshyausharma"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Rakshya on LinkedIn"
          >
            <FontAwesomeIcon
              icon={faLinkedinIn}
              className="text-xl hover:text-blush-700"
            />
          </a>
          <a
            href="https://orcid.org/0000-0002-7026-6598"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Rakshya on ORCID"
          >
            <FontAwesomeIcon
              icon={faOrcid}
              className="text-xl hover:text-blush-700"
            />
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
