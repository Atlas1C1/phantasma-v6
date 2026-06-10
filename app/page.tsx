import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import Countdown from "@/components/Countdown";
import CodeTabs from "@/components/CodeTabs";
import PhoenixVisual from "@/components/PhoenixVisual";

const ROM_ITEMS = ["Identity", "Authenticity", "Ownership", "Origin"];
const RAM_ITEMS = ["Level", "Inventory", "Abilities", "Experience"];

const STATS = [
  { value: 5656465, label: "Last Block", color: "c-cyan" },
  { value: 6257523, label: "Transactions", color: "c-pink" },
  { value: 135600704, label: "SOUL Circulation", color: "c-green" },
  { value: 250022610, label: "KCAL Circulation", color: "c-purple" },
  { value: 417465, label: "NFTs", color: "c-violet" },
  { value: 1078, label: "SOUL Masters", color: "c-orange" },
];

const CHAINS = [
  { name: "ethereum", cls: "chain-eth", symbol: "⟠" },
  { name: "BNB Chain", cls: "chain-bnb", symbol: "◆" },
  { name: "NEO", cls: "chain-neo", symbol: "N" },
  { name: "POLYGON", cls: "chain-poly", symbol: "⬡" },
];

export default function Home() {
  return (
    <main id="top">
      <Header />

      {/* ============ HERO ============ */}
      <section className="hero" aria-label="Hero">
        <div className="hero-bg" aria-hidden="true">
          <div className="stars" />
          <div className="grid-floor" />
        </div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <Reveal>
              <span className="hero-badge">
                The Home of Intelligent Digital Assets
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="hero-title">
                Digital Assets
                <br />
                That <span className="grad-text">Evolve</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="hero-sub">
                Phantasma SmartNFTs evolve, adapt, and interact with digital
                worlds.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="hero-actions">
                <a href="#smartnfts" className="btn btn-cyan">
                  Explore SmartNFTs <span className="arrow">›</span>
                </a>
                <a href="#developers" className="btn btn-outline">
                  Build on Phantasma
                </a>
              </div>
            </Reveal>
            <Reveal delay={400}>
              <p className="hero-eco">
                <span className="leaf" aria-hidden="true">
                  ☘
                </span>
                Carbon Negative Layer 1 Blockchain
              </p>
            </Reveal>
          </div>
          <Reveal className="hero-visual" delay={200}>
            <PhoenixVisual />
          </Reveal>
        </div>
      </section>

      {/* ============ SMARTNFT ARCHITECTURE ============ */}
      <section className="section" id="smartnfts">
        <div className="container arch-grid">
          <Reveal className="panel arch-panel">
            <p className="eyebrow c-cyan">Built Different</p>
            <div className="arch-inner">
              <div className="arch-copy">
                <h2 className="h2">
                  What Makes a<br />
                  SmartNFT Smart?
                </h2>
                <p className="muted">
                  SmartNFTs are programmable assets with a unique dual-layer
                  architecture.
                </p>
                <p className="underline-note">
                  Immutable identity. Dynamic evolution.
                </p>
                <a href="#developers" className="btn btn-outline btn-sm">
                  Learn More <span className="arrow">›</span>
                </a>
              </div>

              <div className="arch-diagram">
                <div className="mem-card mem-rom">
                  <div className="mem-head">
                    <span className="mem-title">ROM</span>
                    <span className="mem-tag">Immutable 🔒</span>
                  </div>
                  <ul>
                    {ROM_ITEMS.map((item) => (
                      <li key={item}>
                        <span className="dot dot-cyan" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="arch-core" aria-hidden="true">
                  <div className="core-cube">
                    <svg viewBox="0 0 40 40" className="core-bird">
                      <path
                        fill="#9bd8ff"
                        d="M20 6l3 7 7-3-3 7 6 3-6 3 3 7-7-3-3 7-3-7-7 3 3-7-6-3 6-3-3-7 7 3z"
                      />
                    </svg>
                  </div>
                  <span className="core-beam core-beam-l" />
                  <span className="core-beam core-beam-r" />
                </div>

                <div className="mem-card mem-ram">
                  <div className="mem-head">
                    <span className="mem-title">RAM</span>
                    <span className="mem-tag">Dynamic ⚡</span>
                  </div>
                  <ul>
                    {RAM_ITEMS.map((item) => (
                      <li key={item}>
                        <span className="dot dot-purple" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="panel compare-panel" delay={150}>
            <div className="compare-grid">
              <div className="nft-card nft-basic">
                <p className="nft-kicker">Traditional NFT</p>
                <p className="nft-tier muted">Basic</p>
                <div className="nft-art">
                  <svg viewBox="0 0 80 100" className="gem">
                    <defs>
                      <linearGradient id="lg-gem" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#6ea8ff" />
                        <stop offset="100%" stopColor="#4338ca" />
                      </linearGradient>
                    </defs>
                    <path
                      fill="url(#lg-gem)"
                      stroke="#9bd8ff"
                      strokeWidth="1.5"
                      d="M40 4 L70 30 L58 78 L40 96 L22 78 L10 30 Z"
                    />
                    <path
                      fill="rgba(255,255,255,0.25)"
                      d="M40 4 L55 28 L40 60 L25 28 Z"
                    />
                  </svg>
                </div>
                <div className="lvl-row">
                  <span>LVL 1</span>
                  <span className="lvl-bar">
                    <span className="lvl-fill lvl-fill-low" />
                  </span>
                  <span className="c-cyan">LVL 12</span>
                </div>
              </div>

              <div className="compare-arrow" aria-hidden="true">
                ➜
              </div>

              <div className="nft-card nft-smart">
                <p className="nft-kicker c-orange">Smart NFT</p>
                <p className="nft-tier c-orange">Legendary</p>
                <div className="nft-art">
                  <svg viewBox="0 0 80 100" className="sword">
                    <defs>
                      <linearGradient id="lg-blade" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#fff3c4" />
                        <stop offset="50%" stopColor="#fb923c" />
                        <stop offset="100%" stopColor="#e11d48" />
                      </linearGradient>
                    </defs>
                    <path
                      fill="url(#lg-blade)"
                      d="M62 6 L74 18 L36 64 L26 70 L22 66 L28 56 Z"
                    />
                    <path
                      fill="#fbbf24"
                      d="M20 60 L30 70 L24 78 L18 80 L12 74 L14 66 Z"
                    />
                    <circle cx="14" cy="84" r="6" fill="#f97316" />
                  </svg>
                </div>
                <div className="lvl-row">
                  <span>LVL 1</span>
                  <span className="lvl-bar">
                    <span className="lvl-fill lvl-fill-high" />
                  </span>
                  <span className="c-orange">LVL 88</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ INTELLIGENT OWNERSHIP ============ */}
      <section className="section" id="ownership">
        <div className="container">
          <Reveal>
            <p className="eyebrow c-cyan">Intelligent Ownership</p>
          </Reveal>
          <div className="feature-grid">
            <Reveal className="panel feature-card">
              <div className="feature-art art-nested" aria-hidden="true">
                <span className="mini-hex">🛡</span>
                <span className="mini-hex">⚙</span>
                <span className="mini-hex">🎒</span>
                <span className="mini-hex">📦</span>
              </div>
              <h3>Nested Assets</h3>
              <p className="muted">Assets within assets. Unlimited possibilities.</p>
            </Reveal>

            <Reveal className="panel feature-card" delay={100}>
              <div className="feature-art art-royalty" aria-hidden="true">
                <span className="royalty-step">👤</span>
                <span className="royalty-line" />
                <span className="royalty-step royalty-pct">5%</span>
                <span className="royalty-line" />
                <span className="royalty-step">👤</span>
              </div>
              <h3>Built-In Royalties</h3>
              <p className="muted">
                Creators earn automatically on every secondary sale.
              </p>
            </Reveal>

            <Reveal className="panel feature-card" delay={200}>
              <div className="feature-art art-pass" aria-hidden="true">
                <div className="pass-card">
                  <p className="pass-title">Premium Pass</p>
                  <Countdown />
                  <p className="pass-sub">HRS · MIN · SEC</p>
                </div>
              </div>
              <h3>Time-Limited Assets</h3>
              <p className="muted">
                Perfect for games, seasons and premium experiences.
              </p>
            </Reveal>

            <Reveal className="panel feature-card" delay={300}>
              <div className="feature-art art-layers" aria-hidden="true">
                <span className="layer layer-1" />
                <span className="layer layer-2" />
                <span className="layer layer-3" />
                <span className="layer-bird">🕊</span>
              </div>
              <h3>Multi-Layer Assets</h3>
              <p className="muted">
                Compose innovative assets with multiple layers of data.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ ECOSYSTEM ============ */}
      <section className="section" id="ecosystem">
        <div className="container">
          <Reveal>
            <p className="eyebrow c-cyan">The Phantasma Ecosystem</p>
          </Reveal>
          <div className="eco-grid">
            <Reveal className="panel eco-card eco-pavillion">
              <div className="eco-art" aria-hidden="true">
                <span className="neon-sign">PAVILLION</span>
                <span className="portal-glow" />
              </div>
              <h3>Pavillion</h3>
              <p className="muted">Your portal to digital assets.</p>
              <a
                href="https://phantasma.info"
                target="_blank"
                rel="noopener noreferrer"
                className="link-btn c-purple"
              >
                Enter Pavillion <span className="arrow">›</span>
              </a>
            </Reveal>

            <Reveal className="panel eco-card eco-ghost" delay={100}>
              <div className="eco-art eco-cards-art" aria-hidden="true">
                <span className="trading-card tc-1" />
                <span className="trading-card tc-2" />
                <span className="trading-card tc-3" />
              </div>
              <h3>GhostMarket</h3>
              <p className="muted">Trade and discover legendary NFTs.</p>
              <a
                href="https://ghostmarket.io"
                target="_blank"
                rel="noopener noreferrer"
                className="link-btn c-pink"
              >
                Explore Market <span className="arrow">›</span>
              </a>
            </Reveal>

            <Reveal className="panel eco-card eco-wallet" delay={200}>
              <div className="eco-art" aria-hidden="true">
                <div className="phone-mock">
                  <span className="phone-dot" />
                  <span className="phone-balance">2,456.89</span>
                  <span className="phone-row" />
                  <span className="phone-row" />
                  <span className="phone-row short" />
                </div>
              </div>
              <h3>Poltergeist</h3>
              <p className="muted">Your assets. Your control.</p>
              <a
                href="https://phantasma.info"
                target="_blank"
                rel="noopener noreferrer"
                className="link-btn c-green"
              >
                Open Wallet <span className="arrow">›</span>
              </a>
            </Reveal>

            <Reveal className="panel eco-card eco-dex" delay={300}>
              <div className="eco-art" aria-hidden="true">
                <div className="dex-mock">
                  <span className="dex-row">
                    <i className="dex-token t-soul">S</i> SOUL → 1,250.00
                  </span>
                  <span className="dex-row">
                    <i className="dex-token t-kcal">K</i> KCAL → 3,420.75
                  </span>
                  <span className="dex-planet" />
                </div>
              </div>
              <h3>Saturn DEX</h3>
              <p className="muted">
                Swap SOUL and KCAL to other assets on Phantasma.
              </p>
              <a
                href="https://phantasma.info"
                target="_blank"
                rel="noopener noreferrer"
                className="link-btn c-cyan"
              >
                Swap Assets <span className="arrow">›</span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ CROSS-CHAIN + DEVELOPERS ============ */}
      <section className="section" id="crosschain">
        <div className="container duo-grid">
          <Reveal className="panel duo-panel">
            <p className="eyebrow c-cyan">Cross-Chain Intelligence</p>
            <p className="muted">
              Lock the intelligence. Bridge the ownership. SmartNFTs across
              every major chain.
            </p>
            <div className="chain-map" aria-hidden="true">
              <div className="vault">
                <svg viewBox="0 0 24 24" fill="#9bd8ff" className="vault-icon">
                  <path d="M12 2l8 4.5v9L12 20l-8-4.5v-9L12 2zm0 2.3L6.2 7.5 12 10.7l5.8-3.2L12 4.3z" />
                </svg>
                <span>SmartNFT Vault</span>
              </div>
              {CHAINS.map((chain) => (
                <div key={chain.name} className={`chain-node ${chain.cls}`}>
                  <span className="chain-symbol">{chain.symbol}</span>
                  <span className="chain-name">{chain.name}</span>
                </div>
              ))}
            </div>
            <a href="#developers" className="btn btn-outline btn-sm">
              Learn More <span className="arrow">›</span>
            </a>
          </Reveal>

          <Reveal className="panel duo-panel" delay={150} >
            <div id="developers" className="dev-anchor" />
            <p className="eyebrow c-cyan">Built for Developers</p>
            <p className="muted">Powerful tools. Simple integration. Build the future.</p>
            <div className="dev-grid">
              <div className="dev-list">
                <ul className="check-list">
                  <li>Phantasma SDK</li>
                  <li>Unity Integration</li>
                  <li>API &amp; RPC Access</li>
                  <li>Comprehensive Docs</li>
                </ul>
                <a
                  href="https://docs.phantasma.info"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-cyan btn-sm"
                >
                  Start Building
                </a>
              </div>
              <CodeTabs />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section className="section section-tight" id="stats">
        <div className="container">
          <Reveal className="panel stats-panel">
            <dl className="stats-grid">
              {STATS.map((stat) => (
                <div className="stat" key={stat.label}>
                  <dt className="stat-label">{stat.label}</dt>
                  <dd className={`stat-value ${stat.color}`}>
                    <Counter end={stat.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="cta" id="cta">
        <div className="cta-bg" aria-hidden="true" />
        <div className="container cta-inner">
          <Reveal>
            <p className="eyebrow c-orange center">Join the Future</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="cta-title">
              Build Epic Experiences
              <br />
              Own the <span className="grad-text-warm">Future</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="muted center cta-sub">
              Phantasma is the foundation for the next generation of games,
              economies, and digital ownership.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="cta-actions">
              <a
                href="https://docs.phantasma.info"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-cyan"
              >
                Start Building <span className="arrow">›</span>
              </a>
              <a
                href="https://phantasma.info"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Download Wallet
              </a>
              <a href="#ecosystem" className="btn btn-outline">
                Explore Ecosystem
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="brand-name">PHANTASMA</span>
            <p className="muted small">
              © 2026 Phantasma. All rights reserved.
            </p>
          </div>
          <ul className="socials" aria-label="Social links">
            {[
              { label: "GitHub", href: "https://github.com/phantasma-io" },
              { label: "Discord", href: "https://discord.gg/phantasma" },
              { label: "Twitter", href: "https://x.com/phantasmachain" },
              { label: "Telegram", href: "https://t.me/phantasma_io" },
              { label: "YouTube", href: "https://www.youtube.com/@phantasma_io" },
            ].map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
          <span className="lang-pill">EN ▾</span>
        </div>
      </footer>
    </main>
  );
}