import { useRevealAll } from './hooks/useReveal';
import '../Styles/WhatWeDo.css';

const PILLARS = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 3L22 7V14C22 19 18.5 23 14 24.5C9.5 23 6 19 6 14V7L14 3Z" stroke="currentColor" strokeWidth="1.5" fill="rgba(0,194,168,0.06)" />
        <path d="M10 14l3 3 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'We find your weaknesses',
    body: 'We look at your systems, tools, and online presence to spot security gaps that cybercriminals could exploit.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="5" width="20" height="18" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 11h10M9 15h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'We give you a clear report',
    body: 'No technical jargon. You get a simple, prioritised list of what to fix — written for business owners, not IT experts.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="9" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 14l3 3 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'You take back control',
    body: 'With our guidance, you fix the right things first — protecting your customers, your data, and your business reputation.',
  },
];

export default function WhatWeDo() {
  const ref = useRevealAll();

  return (
    <section className="section section--alt" id="what-we-do" aria-labelledby="wwd-heading" ref={ref}>
      <div className="container">
        <header className="section__header center reveal">
          <span className="label">What we do</span>
          <h2 className="section__title" id="wwd-heading">
            We protect your business in 3 simple steps
          </h2>
          <p className="section__desc">
            You don't need to understand cybersecurity to be protected from it.
            That's our job. Here's how we work.
          </p>
        </header>

        <div className="wwd__grid">
          {PILLARS.map((p, i) => (
            <div key={p.title} className={`wwd__card reveal${i > 0 ? ` reveal-delay-${i}` : ''}`}>
              <div className="wwd__step">{String(i + 1).padStart(2, '0')}</div>
              <div className="wwd__icon">{p.icon}</div>
              <h3 className="wwd__title">{p.title}</h3>
              <p className="wwd__body">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
