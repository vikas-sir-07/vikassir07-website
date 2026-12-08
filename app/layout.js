import './globals.css';
import Link from 'next/link';
import { getSiteConfig } from './lib/content';
import StickyAppBanner from './components/StickyAppBanner';

export async function generateMetadata() {
  const config = getSiteConfig();
  let metadataBase;
  try {
    metadataBase = new URL(config.siteUrl);
  } catch {
    metadataBase = new URL('https://vikas-sir-website.vercel.app');
  }

  return {
    metadataBase,
    title: {
      default: `${config.siteName} — Class 10, 12 Arts & Commerce MCQs, SAQs & VVI Notes`,
      template: `%s | ${config.siteName}`,
    },
    description: config.tagline,
    openGraph: {
      type: 'website',
      locale: 'hi_IN',
      siteName: config.siteName,
      title: config.siteName,
      description: config.tagline,
    },
  };
}

export default function RootLayout({ children }) {
  const config = getSiteConfig();

  return (
    <html lang="hi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <header className="navbar">
          <div className="container nav-inner">
            <Link href="/" className="brand">
              <span className="brand-logo">VS</span>
              <span>{config.siteName}</span>
            </Link>
            <nav className="nav-links" aria-label="Main navigation">
              <Link href="/class/class-10">Class 10</Link>
              <Link href="/class/class-12-arts">12th Arts</Link>
              <Link href="/class/class-12-commerce">12th Commerce</Link>
              <Link href="/pdf-store">PDF Store</Link>
            </nav>
            <a
              href={config.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              📱 App खोलें
            </a>
          </div>
        </header>

        <main>{children}</main>

        <footer className="footer">
          <div className="container footer-grid">
            <div>
              <h4>{config.siteName}</h4>
              <p style={{ marginBottom: '10px' }}>
                Class 10, Class 12 Arts और Class 12 Commerce के छात्रों के लिए बोर्ड परीक्षा 2027 की सटीक और आसान हिंदी माध्यम तैयारी।
              </p>
              <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
                © {new Date().getFullYear()} {config.siteName}. All rights reserved.
              </div>
            </div>
            <div>
              <h4>Classes</h4>
              <ul>
                {config.classes.map((cls) => (
                  <li key={cls.slug}>
                    <Link href={`/class/${cls.slug}`}>{cls.name} MCQs & Notes</Link>
                  </li>
                ))}
                <li>
                  <Link href="/pdf-store">VVI Guess Paper PDF Store</Link>
                </li>
              </ul>
            </div>
            <div>
              <h4>Connect With Vikas Sir</h4>
              <ul>
                <li>
                  <a href={config.appUrl} target="_blank" rel="noopener noreferrer">
                    Vikas Sir Ki Class App
                  </a>
                </li>
                <li>
                  <a href={config.youtubeUrl} target="_blank" rel="noopener noreferrer">
                    YouTube Channel
                  </a>
                </li>
                <li>
                  <a href={config.whatsappUrl} target="_blank" rel="noopener noreferrer">
                    WhatsApp Help Desk
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </footer>

        <StickyAppBanner
          text={config.batchBannerText}
          appUrl={config.appUrl}
          buttonText={config.appButtonText}
        />
      </body>
    </html>
  );
}
