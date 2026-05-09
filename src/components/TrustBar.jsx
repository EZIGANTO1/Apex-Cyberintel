import { useRevealAll } from './hooks/useReveal';
import '../Styles/Trust.css';


const TRUST_ITEMS = [
  { label: 'Africa-Focused Threat Intelligence' },
  { label: 'AI-Assisted Analysis' },
  { label: 'Plain-English Reports' },
  { label: 'Fast Response Time' },
  { label: 'Practical, Actionable Advice' },
];

export default function TrustBar() {
  const ref = useRevealAll();
  return (
    <section className="trust" aria-label="Trust indicators" ref={ref}>
      <div className="container">
        <div className="trust__inner">
          <span className="trust__label">Our promise</span>
          <ul className="trust__items">
            {TRUST_ITEMS.map((item, i) => (
              <li key={item.label} className={`trust__item reveal${i > 0 ? ` reveal-delay-${Math.min(i,3)}` : ''}`}>
                <span className="trust__dot" aria-hidden="true" />
                <span className="trust__item-text">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}