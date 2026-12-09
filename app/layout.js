import './globals.css';
import Link from 'next/link';
import { getSiteConfig, getAllChapters } from './lib/content';
import PromoBanner from './components/PromoBanner';
import MobileBottomNav from './components/MobileBottomNav';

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
      default: `${config.siteName} — Class 10, 12 Arts & Commerce Free MCQs, SAQs & VVI Notes`,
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
  const chapters = getAllChapters();

  const artsChapters = chapters.filter((c) => c.classSlug === 'class-12-arts');
  const commChapters = chapters.filter((c) => c.classSlug === 'class-12-commerce');
  const tenChapters = chapters.filter((c) => c.classSlug === 'class-10');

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
        <PromoBanner slides={config.promoSlides} appUrl={config.appUrl} />

        <header className="navbar">
          <div className="container nav-inner">
            <Link href="/" className="brand">
              <span className="brand-logo">VS</span>
              <div>
                <div className="brand-name">{config.siteName}</div>
                <div className="brand-sub">Board Exam 2027 Portal</div>
              </div>
            </Link>

            <nav className="nav-links" aria-label="Main navigation">
              <Link href="/study" className="nav-link">Study Hub</Link>
              <Link href="/class/class-10" className="nav-link">Class 10</Link>
              <Link href="/class/class-12-arts" className="nav-link">12th Arts</Link>
              <Link href="/class/class-12-commerce" className="nav-link">12th Commerce</Link>
              <Link href="/pdf-store" className="nav-link">PDF Store</Link>
            </nav>

            <a
              href={config.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              📱 Open App
            </a>
          </div>
        </header>

        <main>{children}</main>

        {/* PW-Style Mega SEO Directory */}
        <section className="seo-directory" aria-label="Board and Subject Study Directory">
          <div className="container">
            <div style={{ marginBottom: '20px' }}>
              <div className="section-kicker">Quick Study Directory</div>
              <h2 style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                WBCHSE &amp; Bihar Board 2027 — Free MCQs, SAQs &amp; VVI Notes Links
              </h2>
            </div>
            <div className="seo-dir-grid">
              <div className="seo-dir-col">
                <h4>Class 12 Arts Notes &amp; MCQs</h4>
                <ul>
                  <li><Link href="/class/class-12-arts">All Class 12 Arts Chapters</Link></li>
                  {artsChapters.map((c) => (
                    <li key={c.slug}><Link href={`/chapter/${c.slug}`}>{c.subject}: {c.shortTitle}</Link></li>
                  ))}
                </ul>
              </div>
              <div className="seo-dir-col">
                <h4>Class 12 Commerce Notes</h4>
                <ul>
                  <li><Link href="/class/class-12-commerce">All Class 12 Commerce Chapters</Link></li>
                  {commChapters.map((c) => (
                    <li key={c.slug}><Link href={`/chapter/${c.slug}`}>{c.subject}: {c.shortTitle}</Link></li>
                  ))}
                </ul>
              </div>
              <div className="seo-dir-col">
                <h4>Class 10 Matric Notes</h4>
                <ul>
                  <li><Link href="/class/class-10">All Class 10 Chapters</Link></li>
                  {tenChapters.map((c) => (
                    <li key={c.slug}><Link href={`/chapter/${c.slug}`}>{c.subject}: {c.shortTitle}</Link></li>
                  ))}
                </ul>
              </div>
              <div className="seo-dir-col">
                <h4>Popular Exam Resources</h4>
                <ul>
                  <li><Link href="/study">Interactive MCQ Study Hub</Link></li>
                  <li><Link href="/pdf-store">VVI Guess Paper PDF Store (2027)</Link></li>
                  <li><a href={config.appUrl} target="_blank" rel="noopener noreferrer">Daily 9 PM Toppers Board App</a></li>
                  <li><a href={config.youtubeUrl} target="_blank" rel="noopener noreferrer">Free One-Shot Video Classes</a></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <footer className="footer">
          <div className="container footer-grid">
            <div>
              <h4>{config.siteName}</h4>
              <p style={{ marginBottom: '10px', color: '#94a3b8' }}>
                Class 10, Class 12 Arts और Class 12 Commerce के हिंदी माध्यम छात्रों के लिए 100% Ad-Free स्टडी पोर्टल।
              </p>
              <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                © {new Date().getFullYear()} {config.siteName}. All rights reserved.
              </div>
            </div>
            <div>
              <h4>Study Material</h4>
              <ul>
                {config.classes.map((cls) => (
                  <li key={cls.slug}>
                    <Link href={`/class/${cls.slug}`}>{cls.name} MCQs &amp; Notes</Link>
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
                    WhatsApp Support
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </footer>

        <MobileBottomNav appUrl={config.appUrl} />
      </body>
    </html>
  );
}
