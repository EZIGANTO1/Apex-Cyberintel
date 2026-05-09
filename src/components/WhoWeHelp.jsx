import { useRevealAll } from './hooks/useReveal';
import '../Styles/WhoWeHelp.css';

const AUDIENCES = [
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <rect x="3" y="6" width="20" height="15" rx="2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M8 6V5a5 5 0 0 1 10 0v1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M10 13h6M13 10v6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
    title: 'Small Businesses',
    body: "You handle customer data every day. One breach can cost you your reputation — and your business. We help you stay protected.",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <path d="M13 3L22 7.5V13C22 18 18 22 13 23.5C8 22 4 18 4 13V7.5L13 3Z" stroke="currentColor" strokeWidth="1.4" fill="rgba(0,194,168,0.06)" />
        <path d="M9.5 13l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Startups',
    body: "Moving fast means you may have missed critical security steps. We do a quick, affordable check so you can grow with confidence.",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <rect x="3" y="4" width="20" height="18" rx="2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M8 10h10M8 14h6M8 18h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
    title: 'Financial Services',
    body: "Banks, fintechs, and lending platforms are top targets for cybercriminals in Africa. We help you stay ahead of the threat.",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <circle cx="13" cy="10" r="4" stroke="currentColor" strokeWidth="1.4" />
        <path d="M5 22c0-4 3.6-7 8-7s8 3 8 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
    title: 'Healthcare & NGOs',
    body: "Organisations that handle sensitive personal data have a duty to protect it. We help you meet that responsibility affordably.",
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <rect x="4" y="4" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="14" y="4" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="4" y="14" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="14" y="14" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
    title: 'Any Organisation With Data',
    body: "If you store customer information, process payments, or run any digital system — you need to know your risk level. We can tell you.",
  },
];

export default function WhoWeHelp() {
  const ref = useRevealAll();

  return (
    <section className="section" id="who-we-help" aria-labelledby="wwh-heading" ref={ref}>
      <div className="container">
        <header className="section__header reveal">
          <span className="label">Who we help</span>
          <h2 className="section__title" id="wwh-heading">
            Built for organisations that can't afford a data breach
          </h2>
          <p className="section__desc">
            You don't need to be a large company to be a target. Cybercriminals
            actively go after smaller organisations because they assume the security is weaker.
          </p>
        </header>

        <ul className="wwh__grid">
          {AUDIENCES.map((a, i) => (
            <li key={a.title} className={`wwh__card reveal${i > 0 ? ` reveal-delay-${Math.min(i, 3)}` : ''}`}>
              <div className="wwh__icon">{a.icon}</div>
              <h3 className="wwh__title">{a.title}</h3>
              <p className="wwh__body">{a.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
