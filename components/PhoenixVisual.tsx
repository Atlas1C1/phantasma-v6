const NODES = [
  { label: "Gaming", x: "2%", y: "6%", icon: "gamepad" },
  { label: "Marketplaces", x: "78%", y: "6%", icon: "cart" },
  { label: "SmartNFTs", x: "-2%", y: "40%", icon: "cube" },
  { label: "Wallets", x: "82%", y: "40%", icon: "wallet" },
  { label: "Creators", x: "6%", y: "74%", icon: "person" },
  { label: "Digital Worlds", x: "74%", y: "74%", icon: "globe" },
] as const;

function NodeIcon({ name }: { name: string }) {
  switch (name) {
    case "gamepad":
      return (
        <path d="M7 10h2v2H7v2H5v-2H3v-2h2V8h2v2zm10-1a1.2 1.2 0 110 2.4A1.2 1.2 0 0117 9zm3 3a1.2 1.2 0 110 2.4A1.2 1.2 0 0120 12zM2 8c0-2 2-3 4-3h12c2 0 4 1 4 3l1 7c0 2-1 3-3 3s-3-2-4-3H8c-1 1-2 3-4 3s-3-1-3-3l1-7z" />
      );
    case "cart":
      return (
        <path d="M3 4h2l2.4 10.4A2 2 0 009.4 16H18a2 2 0 002-1.6L21.6 7H6M9.5 20a1 1 0 110-2 1 1 0 010 2zm8 0a1 1 0 110-2 1 1 0 010 2z" />
      );
    case "cube":
      return (
        <path d="M12 2l8 4.5v9L12 20l-8-4.5v-9L12 2zm0 2.3L6.2 7.5 12 10.7l5.8-3.2L12 4.3zM6 9.3v5l5 2.8v-5L6 9.3zm12 0l-5 2.8v5l5-2.8v-5z" />
      );
    case "wallet":
      return (
        <path d="M4 6a2 2 0 012-2h12a2 2 0 012 2v2h-6a3 3 0 000 6h6v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 7a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z" />
      );
    case "person":
      return (
        <path d="M12 4a4 4 0 110 8 4 4 0 010-8zm0 10c4 0 8 2 8 5v1H4v-1c0-3 4-5 8-5z" />
      );
    default:
      return (
        <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 2c1.4 0 2.7 2.7 3 6H9c.3-3.3 1.6-6 3-6zM5 12c0-.7.1-1.4.2-2h2.9a25 25 0 000 4H5.2A8.7 8.7 0 015 12zm.9 4h2.5c.3 1.5.8 2.8 1.4 3.7A8.1 8.1 0 015.9 16zm0-8a8.1 8.1 0 013.9-3.7c-.6.9-1.1 2.2-1.4 3.7H5.9zM12 20c-1.4 0-2.7-2.7-3-6h6c-.3 3.3-1.6 6-3 6zm3.2-.3c.6-.9 1.1-2.2 1.4-3.7h2.5a8.1 8.1 0 01-3.9 3.7zm.7-5.7a25 25 0 000-4h2.9a8.7 8.7 0 010 4h-2.9zm-.3-6c-.3-1.5-.8-2.8-1.4-3.7A8.1 8.1 0 0118.1 8h-2.5z" />
      );
  }
}

export default function PhoenixVisual() {
  return (
    <div className="phoenix-stage" aria-hidden="true">
      <svg className="phoenix-links" viewBox="0 0 600 520">
        <g stroke="rgba(60,180,255,0.35)" strokeWidth="1.5" fill="none">
          <path d="M90 70 L240 170" />
          <path d="M510 70 L370 170" />
          <path d="M55 240 L230 260" />
          <path d="M545 240 L375 260" />
          <path d="M110 420 L250 340" />
          <path d="M495 420 L355 340" />
        </g>
        <g fill="#3fd0ff">
          <circle cx="240" cy="170" r="3" className="link-dot" />
          <circle cx="370" cy="170" r="3" className="link-dot" />
          <circle cx="230" cy="260" r="3" className="link-dot" />
          <circle cx="375" cy="260" r="3" className="link-dot" />
          <circle cx="250" cy="340" r="3" className="link-dot" />
          <circle cx="355" cy="340" r="3" className="link-dot" />
        </g>
      </svg>

      <svg className="phoenix-bird" viewBox="0 0 400 420">
        <defs>
          <linearGradient id="lg-wing" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5aa9ff" />
            <stop offset="45%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
          <linearGradient id="lg-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffd28a" />
            <stop offset="45%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#d946ef" />
          </linearGradient>
          <radialGradient id="rg-base" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="rgba(63,208,255,0.85)" />
            <stop offset="60%" stopColor="rgba(99,102,241,0.35)" />
            <stop offset="100%" stopColor="rgba(99,102,241,0)" />
          </radialGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <ellipse cx="200" cy="395" rx="150" ry="24" fill="url(#rg-base)" />
        <ellipse
          cx="200"
          cy="395"
          rx="100"
          ry="14"
          fill="none"
          stroke="rgba(63,208,255,0.6)"
          strokeWidth="2"
        />
        <ellipse
          cx="200"
          cy="395"
          rx="60"
          ry="8"
          fill="none"
          stroke="rgba(63,208,255,0.8)"
          strokeWidth="2"
        />

        <g filter="url(#glow)">
          <path
            className="wing wing-left"
            fill="url(#lg-wing)"
            opacity="0.9"
            d="M192 150 C150 90 95 55 30 50 C70 95 85 125 75 160 C110 150 135 158 150 175 C120 180 100 195 92 215 C130 208 158 215 172 235 C158 252 152 268 154 285 C175 268 188 250 195 230 Z"
          />
          <path
            className="wing wing-right"
            fill="url(#lg-wing)"
            opacity="0.9"
            d="M208 150 C250 90 305 55 370 50 C330 95 315 125 325 160 C290 150 265 158 250 175 C280 180 300 195 308 215 C270 208 242 215 228 235 C242 252 248 268 246 285 C225 268 212 250 205 230 Z"
          />
          <path
            fill="url(#lg-body)"
            d="M200 95 C214 120 218 150 212 180 C226 210 224 250 200 290 C176 250 174 210 188 180 C182 150 186 120 200 95 Z"
          />
          <path
            fill="url(#lg-body)"
            opacity="0.85"
            d="M200 280 C212 310 210 345 196 380 C202 350 196 330 186 318 C194 340 188 360 176 372 C184 345 178 325 168 312 C184 305 194 295 200 280 Z"
          />
          <circle cx="200" cy="100" r="10" fill="#ffe9c4" />
        </g>
      </svg>

      {NODES.map((node) => (
        <div
          key={node.label}
          className="hex-node"
          style={{ left: node.x, top: node.y }}
        >
          <svg viewBox="0 0 100 110" className="hex-shape">
            <path
              d="M50 4 L94 30 V80 L50 106 L6 80 V30 Z"
              fill="rgba(10,14,30,0.85)"
              stroke="rgba(63,208,255,0.7)"
              strokeWidth="2"
            />
          </svg>
          <svg viewBox="0 0 24 24" className="hex-icon" fill="#3fd0ff">
            <NodeIcon name={node.icon} />
          </svg>
          <span className="hex-label">{node.label}</span>
        </div>
      ))}
    </div>
  );
}