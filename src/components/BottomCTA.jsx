import { useRevealAll } from './hooks/useReveal';
import '../Styles/BottomCTA.css';

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M3 7h8M7.5 4l3.5 3-3.5 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function BottomCTA() {
  const ref = useRevealAll();

  return (
    <section className="bcta" aria-labelledby="bcta-heading" ref={ref}>
      <div className="bcta__bg" aria-hidden="true" />
      <div className="container">
        <div className="bcta__inner reveal">
          <span className="label" style={{ textAlign: 'center', display: 'block' }}>
            Take the first step
          </span>
          <h2 className="bcta__title" id="bcta-heading">
            Find out if your business is at risk for free
          </h2>
          <p className="bcta__sub">
            Our free Cyber Risk Assessment takes less than 24 hours.
            You'll receive a clear, honest report showing exactly where your
            business is vulnerable and what to do about it.
            No obligation. No jargon. Just the truth.
          </p>
          <div className="bcta__actions">
            <a href="#contact" className="btn-primary bcta__btn">
              Request Your Free Assessment
              <ArrowIcon />
            </a>
            <a href="mailto:apexcyberintelfirm@gmail.com" className="btn-secondary">
              Or email us directly
            </a>
          </div>
          <p className="bcta__reassure">
            🔒 Your information is kept strictly confidential.
          </p>
        </div>
      </div>
    </section>
  );
}
