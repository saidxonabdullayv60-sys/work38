import { ArrowUp, ArrowUpRight } from "lucide-react";

const socialLinks = [
  { href: "https://discord.com", label: "Discord", text: "Discord" },
  { href: "https://www.instagram.com", label: "Instagram", text: "Instagram" },
  { href: "https://www.youtube.com", label: "YouTube", text: "YouTube" },
  { href: "https://github.com", label: "GitHub", text: "GitHub" },
];

export default function Footer() {
  return (
    <footer className="site-footer section-shell" id="contact">
      <div className="footer-cta">
        <span className="eyebrow">Your next level starts here</span>
        <h2>
          READY TO
          <br />
          <span className="text-gradient">JOIN THE GAME?</span>
        </h2>
        <a className="neon-button" href="https://discord.com" target="_blank" rel="noreferrer">
          Join the community <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>

      <div className="footer-divider" />

      <div className="footer-bottom">
        <a className="brand footer-brand" href="#home" aria-label="TitanX home">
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

        <p>© {new Date().getFullYear()} TitanX Gaming Studio. Play beyond.</p>

        <div className="footer-socials" aria-label="Social links">
          {socialLinks.map((link) => {
            return (
              <a
                key={link.label}
                href={link.href}
                aria-label={link.label}
                target="_blank"
                rel="noreferrer"
              >
                {link.text}
              </a>
            );
          })}
        </div>

        <a className="back-to-top" href="#home">
          Back to top <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
