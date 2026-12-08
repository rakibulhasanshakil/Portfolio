import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import "../CSS/Navbar.css";

const links = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  //{ label: "Gallery", to: "/gallery" },
  { label: "Skills", to: "/skills" },
  { label: "Resume", to: "/resume" },
  //{ label: "About Me", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // close mobile menu on navigation
  useEffect(() => setIsOpen(false), [location.pathname]);

  // add a stronger background once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
        <div className="nav-inner">
          <NavLink to="/" className="nav-brand" aria-label="RH Shakil — home">
            <motion.span
              className="nav-logo"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              RH
            </motion.span>
            <span className="nav-name">
              <span className="nav-title">RH SHAKIL</span>
              <span className="nav-tagline">AI Developer • Researcher</span>
            </span>
          </NavLink>

          <nav className="nav-links" aria-label="Main">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end className="nav-link">
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="nav-pill"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}
                    <span className={`nav-link-label ${isActive ? "is-active" : ""}`}>{l.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <a href="/Me/RAKIBUL_HASAN_SHAKIL_CV.pdf" download className="btn nav-cta">
            Download CV
          </a>

          <button
            className="nav-toggle"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((o) => !o)}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            {links.map((l, i) => (
              <motion.div
                key={l.to}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 * i }}
              >
                <NavLink to={l.to} end className="mobile-link">
                  {l.label}
                </NavLink>
              </motion.div>
            ))}
            <a href="/Me/RAKIBUL_HASAN_SHAKIL_CV.pdf" download className="btn mobile-cta">
              Download CV
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
