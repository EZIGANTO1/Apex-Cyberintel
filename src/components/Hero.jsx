import '../Styles/Hero.css';

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M3 7h8M7.5 4l3.5 3-3.5 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="grid-bg" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />

      <div className="container">
        <div className="hero__layout">

          {/* ── Left: text content ── */}
          <div className="hero__content">
            <div className="hero__badge" aria-label="Status: Security health checks now available">
              <span className="hero__badge-dot" aria-hidden="true" />
              Security health checks now available
            </div>

            <h1 className="hero__title" id="hero-heading">
              Cyber threats don't<br />
              target size.<br />
              They target <em>weakness.</em>
            </h1>

            <p className="hero__sub">
              Apex CyberIntel delivers enterprise-grade security intelligence for small and
              medium-sized businesses; clear, actionable, and built around how SMEs actually operate.
            </p>

            <div className="hero__actions">
              <a href="#contact" className="btn-primary">
                Get a Security Health Check
                <ArrowIcon />
              </a>
              <a href="#services" className="btn-secondary">
                View our services
              </a>
            </div>

            <div className="hero__scroll" aria-hidden="true">
              <span className="hero__scroll-line" />
              Scroll to explore
            </div>
          </div>

          {/* ── Right: hero image ── */}
          <div className="hero__image-wrap" aria-hidden="true">
            <div className="hero__image-glow" />
            <img
              src="/hero-image.png"
              alt="Cyber threat illustration — hooded hacker at a laptop surrounded by security warning icons"
              className="hero__image"
              loading="eager"
              decoding="async"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
