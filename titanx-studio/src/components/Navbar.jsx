import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#features", label: "Features" },
  { href: "#showcase", label: "Showcase" },
  { href: "#contact", label: "Contact" },
];

function TitanXLogo() {
  return (
    <a className="brand" href="#home" aria-label="TitanX home">
      <svg
        className="brand__mark"
        viewBox="0 0 42 42"
        role="img"
        aria-label="TitanX mark"
      >
        <path
          d="M7 7h10l18 28H25L7 7Zm28 0H25L7 35h10L35 7Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="bevel"
        />
        <path d="M18 18h6v6h-6z" fill="#ff2a54" />
      </svg>
      <span className="brand__wordmark">
        TITAN<span>X</span>
      </span>
    </a>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="site-nav glass-panel" aria-label="Main navigation">
        <TitanXLogo />

        <div className="site-nav__links">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <a className="site-nav__cta neon-button" href="#showcase">
          Enter the Arena <ArrowUpRight size={16} aria-hidden="true" />
        </a>

        <button
          className="site-nav__toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-nav glass-panel"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu}>
                {link.label}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ))}
            <a
              className="mobile-nav__cta neon-button"
              href="#showcase"
              onClick={closeMenu}
            >
              Enter the Arena <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
