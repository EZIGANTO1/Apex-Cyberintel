import '../Styles/FooterStyles.css';

// ─── Social Icons ─────────────────────────────────────────
const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.3" />
    <path d="M5 7.5V13M5 5.5v.5M8.5 13V10c0-1.38.9-2.5 2.5-2.5s2.5 1.12 2.5 2.5V13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);
const TikTokIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path d="M12 2c.3 1.8 1.4 2.8 3 3v2.2c-1.1 0-2.1-.3-3-.9V12a5 5 0 1 1-3.5-4.8V9.4a2.8 2.8 0 1 0 2 2.7V2h1.5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const XIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);
const WhatsAppIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.3" />
    <path d="M6 7.5c0 3 2.5 5 5 5l.5-1.5-1.5-.5c-.3.3-.7.7-1 .5C8 10.7 7.3 10 7 9c-.2-.3.2-.7.5-1L7 6.5 5.5 6c-.1.5-.5.9-.5 1.5z" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="14" height="14" rx="4" stroke="currentColor" strokeWidth="1.3" />
    <circle cx="9" cy="9" r="3.2" stroke="currentColor" strokeWidth="1.3" />
    <circle cx="13" cy="5" r="0.8" fill="currentColor" />
  </svg>
);
const ThreadsIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path d="M12 8.5c-.5-2-2-3-3.5-3C6.5 5.5 5 7 5 9s1.5 3.5 3.5 3.5c1.5 0 2.5-.8 3-2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    <path d="M12 6v6c0 1-1 2-2.5 2S7 13.5 7 12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);
const TelegramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path d="M2.5 9l12-5-4 11-3-4-5-2z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M7.5 12.5l1.5-2.5 3-2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const YouTubeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <rect x="2" y="4" width="14" height="10" rx="3" stroke="currentColor" strokeWidth="1.3" />
    <path d="M7.5 7l4 2-4 2V7z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
  </svg>
);
const EmailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="1.5" y="3.5" width="13" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
    <path d="M1.5 5.5l6.5 4 6.5-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);
const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 2.5h3l1 3-1.5 1a8 8 0 0 0 3 3l1-1.5 3 1v3C13 13.5 10 14 8 12A11 11 0 0 1 2 4c0-1.5.5-1.5 1-1.5z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SOCIAL_LINKS = [
  { href: 'https://www.linkedin.com/in/apex-cyberintel-firm-nig-a053283bb', label: 'LinkedIn',          Icon: LinkedInIcon  },
  { href: 'https://www.tiktok.com/@apex.cyberintel',                         label: 'TikTok',            Icon: TikTokIcon    },
  { href: 'https://x.com/CyberintelApex',                                    label: 'X (Twitter)',       Icon: XIcon         },
  { href: 'https://www.instagram.com/apexcyberintel',                        label: 'Instagram',         Icon: InstagramIcon },
  { href: 'https://www.threads.com/@apexcyberintel',                         label: 'Threads',           Icon: ThreadsIcon   },
  { href: 'https://t.me/Apexcyberintelfirm',                                 label: 'Telegram',          Icon: TelegramIcon  },
  { href: 'https://www.youtube.com/@ApexCyberIntelFirm',                     label: 'YouTube',           Icon: YouTubeIcon   },
  { href: 'https://whatsapp.com/channel/0029VbCRYil5a2470kgm712P',           label: 'WhatsApp Channel',  Icon: WhatsAppIcon  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">

        {/* Top — logo + tagline + socials */}
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#" className="footer__logo" aria-label="Apex CyberIntel Firm home">
              <img src="/logo.jpg" alt="Apex CyberIntel Firm" className="footer__logo-img" />
            </a>
            <p className="footer__tagline">
              Build. Secure. Control.
              <span>Security-first protection for SMEs in Nigeria and beyond.</span>
            </p>
          </div>

          <nav className="footer__social" aria-label="Social media links">
            {SOCIAL_LINKS.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={`Apex CyberIntel Firm on ${label}`}
                rel="noopener noreferrer"
                target="_blank"
                className="footer__social-link"
              >
                <Icon />
              </a>
            ))}
          </nav>
        </div>

        {/* Mid — nav columns */}
        <div className="footer__mid">
          <div className="footer__col">
            <h4 className="footer__col-title">Services</h4>
            <ul>
              <li><a href="#services">Security Health Check</a></li>
              <li><a href="#services">Cyber Insurance Readiness</a></li>
              <li><a href="#services">Ongoing Protection</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Company</h4>
            <ul>
              <li><a href="#why-apex">Why Apex</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="/privacy">Privacy Policy</a></li>
              <li><a href="/terms">Terms of Service</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Get in Touch</h4>
            <ul>
              <li>
                <a href="mailto:apexcyberintelfirm@gmail.com" className="footer__contact-item">
                  <EmailIcon /> apexcyberintelfirm@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+2348086348297" className="footer__contact-item">
                  <PhoneIcon /> +234 808 634 8297
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/apexcyberintel"
                  className="footer__contact-item"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <TelegramIcon /> Telegram Channel
                </a>
              </li>
              <li>
                <a
                  href="https://whatsapp.com/channel/0029VbCRYil5a2470kgm712P"
                  className="footer__contact-item"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon /> WhatsApp Channel
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom — copyright + legal */}
        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {year} Apex CyberIntel Firm&reg;. All rights reserved.
          </p>
          <nav className="footer__legal" aria-label="Legal links">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
          </nav>
        </div>

      </div>
    </footer>
  );
}
