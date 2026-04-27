import { useRevealAll } from './hooks/useReveal';
import '../Styles/WhyApex.css';

const WHY_ITEMS = [
  {
    num: '01',
    title: 'No jargon, no noise',
    body: 'Every report we produce is written for business owners, not security engineers. Clear risk ratings, clear actions.',
  },
  {
    num: '02',
    title: 'Right-sized recommendations',
    body: "We scope our findings to what's achievable for your budget and team. No £50k recommendations for a 15-person business.",
  },
  {
    num: '03',
    title: 'A single point of contact',
    body: "One dedicated adviser who understands your business, not a support ticket queue or rotating consultants.",
  },
  {
    num: '04',
    title: 'Vendor-neutral guidance',
    body: "We recommend what's right for you, not what earns us the best commission. Our incentives are aligned with yours.",
  },
];

const STATS = [
  { num: '43%', label: 'of cyberattacks target SMEs' },
  { num: '£3.4k', label: 'avg. cost of a breach for SMEs' },
  { num: '72h', label: 'GDPR breach notification window' },
  { num: '1 in 5', label: 'SMEs hit by ransomware last year' },
];

export default function WhyApex() {
  const ref = useRevealAll();

  return (
    <section className="section section--alt" id="why-apex" aria-labelledby="why-heading" ref={ref}>
      <div className="container">
        <div className="why__layout">
          <div className="reveal">
            <span className="label">Why choose us</span>
            <h2 className="section__title" id="why-heading">
              Designed for the way SMEs actually work
            </h2>
            <p className="section__desc">
              Enterprise security solutions were built for enterprise teams. We built ours for the rest.
            </p>

            <ul className="why__list">
              {WHY_ITEMS.map((item) => (
                <li key={item.num} className="why__item">
                  <span className="why__item-num" aria-hidden="true">{item.num}</span>
                  <div className="why__item-content">
                    <h4>{item.title}</h4>
                    <p>{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="why__visual reveal reveal-delay-1" aria-hidden="true">
            <div className="why__visual-bg" />
            <div className="why__shield">
              <svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M36 8L56 17V36C56 49 47 59 36 63C25 59 16 49 16 36V17L36 8Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="rgba(0,194,168,0.08)"
                />
                <path
                  d="M26 35l8 8 14-14"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="why__stats">
              {STATS.map((stat) => (
                <div key={stat.num} className="why__stat">
                  <div className="why__stat-num">{stat.num}</div>
                  <div className="why__stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
