import { useRevealAll } from './hooks/useReveal';
import '../Styles/Trust.css';

const TRUST_ITEMS = [
  {
    label: 'SME-first approach',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 2L14.5 4.5V9C14.5 12.5 12 15.5 9 16.5C6 15.5 3.5 12.5 3.5 9V4.5L9 2Z" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    label: 'No vendor lock-in',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.3" />
        <path d="M6 9l2 2 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: 'Plain-English reporting',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="3" y="7" width="12" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
        <path d="M6 7V5.5a3 3 0 0 1 6 0V7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'UK-based & GDPR-aware',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 2v14M2 9h14" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    label: 'Cyber Essentials aligned',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M3 9l3 3 9-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function TrustBar() {
  const ref = useRevealAll();

  return (
    <section className="trust" aria-label="Trust indicators" ref={ref}>
      <div className="container">
        <div className="trust__inner">
          <span className="trust__label">Built on</span>
          <ul className="trust__items">
            {TRUST_ITEMS.map((item, i) => (
              <li key={item.label} className={`trust__item reveal${i > 0 ? ` reveal-delay-${Math.min(i, 3)}` : ''}`}>
                <span className="trust__item-icon" aria-hidden="true">{item.icon}</span>
                <span className="trust__item-text">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
