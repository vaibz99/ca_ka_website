"use client";

import { useState, useEffect } from "react";

const NAVY = "#0a1628";
const GOLD = "#c9a84c";

const NAV_LINKS = ["Services", "About", "Testimonials", "Contact"];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          zIndex: 100,
          padding: scrolled ? "14px clamp(20px, 5vw, 60px)" : "22px clamp(20px, 5vw, 60px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: scrolled
            ? "rgba(10, 22, 40, 0.85)"
            : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(201, 168, 76, 0.1)"
            : "1px solid transparent",
          transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* Logo mark */}
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect
              x="2"
              y="2"
              width="28"
              height="28"
              rx="6"
              stroke={GOLD}
              strokeWidth="1.5"
              fill="none"
              opacity="0.7"
            />
            <path
              d="M10 22V12l6-4 6 4v10"
              stroke={GOLD}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M13 22v-6h6v6"
              stroke={GOLD}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.6"
            />
          </svg>
          <div>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "clamp(1rem, 2vw, 1.2rem)",
                fontWeight: 700,
                color: "#fff",
                letterSpacing: "-0.02em",
              }}
            >
              Agarwal & Associates
            </span>
            <span
              style={{
                display: "block",
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.6rem",
                fontWeight: 400,
                color: GOLD,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                opacity: 0.8,
                marginTop: -1,
              }}
            >
              Chartered Accountants
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: "clamp(20px, 3vw, 40px)",
          }}
          className="desktop-nav"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.82rem",
                fontWeight: 500,
                color: "rgba(255,255,255,0.6)",
                textDecoration: "none",
                letterSpacing: "0.04em",
                transition: "color 0.25s ease",
                cursor: "pointer",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = GOLD)
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(255,255,255,0.6)")
              }
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.78rem",
              fontWeight: 600,
              color: NAVY,
              background: GOLD,
              padding: "8px 22px",
              borderRadius: "50px",
              textDecoration: "none",
              letterSpacing: "0.03em",
              transition: "all 0.3s ease",
              boxShadow: `0 2px 12px ${GOLD}33`,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#e6c86e";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = GOLD;
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Free Consultation
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{
            display: "none",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 8,
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            {menuOpen ? (
              <path
                d="M6 6l12 12M6 18L18 6"
                stroke="#fff"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            ) : (
              <>
                <path d="M4 7h16" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M4 12h12" stroke={GOLD} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M4 17h16" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </header>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99,
            background: "rgba(10, 22, 40, 0.95)",
            backdropFilter: "blur(20px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 32,
          }}
          onClick={() => setMenuOpen(false)}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "1.3rem",
                fontWeight: 600,
                color: "rgba(255,255,255,0.8)",
                textDecoration: "none",
                letterSpacing: "0.05em",
              }}
            >
              {link}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </>
  );
}
