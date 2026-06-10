"use client";

import { useEffect, useState } from "react";

type NavItem = {
  label: string;
  href: string;
  items: { label: string; href: string }[];
};

const NAV: NavItem[] = [
  {
    label: "Ecosystem",
    href: "#ecosystem",
    items: [
      { label: "Pavillion", href: "#ecosystem" },
      { label: "GhostMarket", href: "#ecosystem" },
      { label: "Poltergeist", href: "#ecosystem" },
      { label: "Saturn DEX", href: "#ecosystem" },
    ],
  },
  {
    label: "SmartNFTs",
    href: "#smartnfts",
    items: [
      { label: "Architecture", href: "#smartnfts" },
      { label: "Nested Assets", href: "#ownership" },
      { label: "Royalties", href: "#ownership" },
    ],
  },
  {
    label: "Developers",
    href: "#developers",
    items: [
      { label: "Phantasma SDK", href: "#developers" },
      { label: "Unity Integration", href: "#developers" },
      { label: "API & RPC", href: "#developers" },
    ],
  },
  {
    label: "Community",
    href: "#cta",
    items: [
      { label: "Discord", href: "https://discord.gg/phantasma" },
      { label: "Telegram", href: "https://t.me/phantasma_io" },
      { label: "Twitter / X", href: "https://x.com/phantasmachain" },
    ],
  },
  {
    label: "About",
    href: "#stats",
    items: [
      { label: "Chain Stats", href: "#stats" },
      { label: "Cross-Chain", href: "#crosschain" },
    ],
  },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="header-inner">
        <a href="#top" className="brand" aria-label="Phantasma home">
          <svg viewBox="0 0 40 40" className="brand-mark" aria-hidden="true">
            <defs>
              <linearGradient id="lg-brand" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#27c6ff" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
            <path
              fill="url(#lg-brand)"
              d="M20 3l4 9 9-4-4 9 8 3-8 3 4 9-9-4-4 9-4-9-9 4 4-9-8-3 8-3-4-9 9 4z"
            />
          </svg>
          <span className="brand-name">PHANTASMA</span>
        </a>

        <nav className="main-nav" aria-label="Main">
          <ul>
            {NAV.map((item) => (
              <li key={item.label} className="nav-item">
                <a href={item.href} className="nav-link">
                  {item.label}
                  <span className="caret" aria-hidden="true">
                    ▾
                  </span>
                </a>
                <ul className="dropdown">
                  {item.items.map((sub) => (
                    <li key={sub.label}>
                      <a href={sub.href}>{sub.label}</a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <a href="#ecosystem" className="btn btn-gradient btn-sm">
            Explore Ecosystem
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile">
          <ul>
            {NAV.map((item) => (
              <li key={item.label}>
                <a href={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#ecosystem"
                className="btn btn-gradient btn-sm"
                onClick={() => setMenuOpen(false)}
              >
                Explore Ecosystem
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}