import '../Styles/Hero.css';

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M3 7h8M7.5 4l3.5 3-3.5 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const HeroVisual = () => (
  <svg className="hero__svg" viewBox="0 0 500 460" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    {[...Array(6)].map((_, row) =>
      [...Array(6)].map((_, col) => (
        <circle key={`${row}-${col}`} cx={50 + col * 80} cy={30 + row * 80} r="1.8" fill="rgba(0,194,168,0.18)" />
      ))
    )}
    <circle cx="250" cy="230" r="170" stroke="rgba(0,194,168,0.07)" strokeWidth="1" strokeDasharray="5 6" />
    <circle cx="250" cy="230" r="115" stroke="rgba(0,194,168,0.11)" strokeWidth="1" />
    {[
      [250,230,100,90],[250,230,400,90],
      [250,230,100,370],[250,230,400,370],
      [250,230,50,230],[250,230,450,230],
      [250,230,250,55],[250,230,250,405],
    ].map(([x1,y1,x2,y2],i) => (
      <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(0,194,168,0.12)" strokeWidth="1" />
    ))}
    {[
      {cx:100,cy:90},{cx:400,cy:90},
      {cx:100,cy:370},{cx:400,cy:370},
      {cx:50,cy:230},{cx:450,cy:230},
      {cx:250,cy:55},{cx:250,cy:405},
    ].map(({cx,cy},i) => (
      <g key={i}>
        <circle cx={cx} cy={cy} r="11" fill="rgba(0,194,168,0.07)" stroke="rgba(0,194,168,0.28)" strokeWidth="1" />
        <circle cx={cx} cy={cy} r="3.5" fill="#00C2A8" />
      </g>
    ))}
    <circle cx="250" cy="230" r="62" fill="rgba(0,194,168,0.05)" stroke="rgba(0,194,168,0.22)" strokeWidth="1.5" />
    <path d="M250 198L275 210V232C275 248 264 261 250 265C236 261 225 248 225 232V210L250 198Z"
      stroke="#00C2A8" strokeWidth="2" fill="rgba(0,194,168,0.1)" />
    <path d="M242 232l6 6 12-12" stroke="#00C2A8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="250" cy="230" r="62" stroke="rgba(0,194,168,0.18)" strokeWidth="1">
      <animate attributeName="r" values="62;95;62" dur="3.5s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0.5;0;0.5" dur="3.5s" repeatCount="indefinite" />
    </circle>
    <rect x="340" y="140" width="108" height="28" rx="5" fill="rgba(10,14,26,0.92)" stroke="rgba(0,194,168,0.2)" strokeWidth="1"/>
    <text x="394" y="159" textAnchor="middle" fill="#00C2A8" fontSize="10" fontFamily="monospace">SCAN: ACTIVE</text>
    <rect x="52" y="140" width="108" height="28" rx="5" fill="rgba(10,14,26,0.92)" stroke="rgba(0,194,168,0.2)" strokeWidth="1"/>
    <text x="106" y="159" textAnchor="middle" fill="#00C2A8" fontSize="10" fontFamily="monospace">THREAT: LOW</text>
    <rect x="340" y="295" width="108" height="28" rx="5" fill="rgba(10,14,26,0.92)" stroke="rgba(0,194,168,0.2)" strokeWidth="1"/>
    <text x="394" y="314" textAnchor="middle" fill="#99A8C0" fontSize="10" fontFamily="monospace">AI: ENABLED</text>
    <rect x="52" y="295" width="108" height="28" rx="5" fill="rgba(10,14,26,0.92)" stroke="rgba(0,194,168,0.2)" strokeWidth="1"/>
    <text x="106" y="314" textAnchor="middle" fill="#99A8C0" fontSize="10" fontFamily="monospace">NODES: 8/8</text>
  </svg>
);

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="grid-bg" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />

      <div className="container">
        <div className="hero__layout">

          {/* Left: text */}
          <div className="hero__content">
            <div className="hero__badge">
              <span className="hero__badge-dot" aria-hidden="true" />
              Free Cyber Risk Assessment — Limited Slots Available
            </div>

            <h1 className="hero__title" id="hero-heading">
              Is Your Business <em>Safe</em> From Cyber Attacks?
            </h1>

            <p className="hero__sub">
              Apex CyberIntel Firm helps small businesses, startups, and organisations
              across Africa find and fix security weaknesses — before attackers do.
              Clear reports. Simple steps. No technical jargon.
            </p>

            <div className="hero__actions">
              <a href="#contact" className="btn-primary">
                Request a Free Cyber Risk Assessment
                <ArrowIcon />
              </a>
              <a href="#services" className="btn-secondary">
                See what we do
              </a>
            </div>

            <div className="hero__trust-hints">
              <span><span className="hero__check">✓</span> AI-assisted threat analysis</span>
              <span><span className="hero__check">✓</span> Fast turnaround</span>
              <span><span className="hero__check">✓</span> Africa-focused</span>
            </div>
          </div>

          {/* Right: abstract visual */}
          <div className="hero__visual-wrap" aria-hidden="true">
            <div className="hero__visual-glow" />
            <HeroVisual />
          </div>

        </div>
      </div>
    </section>
  );
}
