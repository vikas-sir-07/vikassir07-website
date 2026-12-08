import Link from 'next/link';
import { getSiteConfig, getAllChapters, getAllPdfs } from './lib/content';
import SearchBar from './components/SearchBar';
import ExamCountdown from './components/ExamCountdown';

export default function HomePage() {
  const config = getSiteConfig();
  const chapters = getAllChapters();
  const pdfs = getAllPdfs().filter((p) => p.featured).slice(0, 4);

  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="hero-badge">🎓 Board Exam 2027 • Free MCQs, SAQs & Notes</span>
          <h1>
            बोर्ड परीक्षा 2027 की पक्की तैयारी — <span style={{ color: '#fde68a' }}>{config.siteName}</span> के साथ
          </h1>
          <p>
            Class 10, Class 12 Arts और Class 12 Commerce के चैप्टर-वाइज इंटरैक्टिव MCQs (तुरंत उत्तर जाँच के साथ), VVI लघु उत्तरीय प्रश्न और प्रिंट-रेडी Guess Paper PDFs।
          </p>
          <SearchBar chapters={chapters} />
        </div>
      </section>

      <div className="container">
        <section className="section" style={{ paddingBottom: '12px' }}>
          <ExamCountdown
            title={config.examCountdownTitle}
            targetDate={config.examTargetDate}
            endDateLabel={config.examEndDateLabel}
          />
        </section>

        <section className="section">
          <div className="section-header">
            <div>
              <h2 className="section-title">अपनी कक्षा चुनें (Select Your Class)</h2>
              <p className="section-sub">2 क्लिक में सीधे अपने विषय के Free MCQs और VVI प्रश्न-उत्तर खोलें</p>
            </div>
          </div>

          <div className="grid-3">
            {config.classes.map((cls) => {
              const count = chapters.filter((c) => c.classSlug === cls.slug).length;
              return (
                <Link key={cls.slug} href={`/class/${cls.slug}`} className="card card-hover">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <span className="pill" style={{ background: `${cls.color}18`, color: cls.color }}>
                      {cls.badge}
                    </span>
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#64748b' }}>
                      {count} Chapters Live
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '8px' }}>{cls.name}</h3>
                  <p style={{ fontSize: '0.9rem', color: '#475569', marginBottom: '14px' }}>{cls.description}</p>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: cls.color }}>
                    चैप्टर्स देखें →
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="section" style={{ paddingTop: '10px' }}>
          <div className="section-header">
            <div>
              <h2 className="section-title">लोकप्रिय चैप्टर अभ्यास (Popular MCQ Chapters)</h2>
              <p className="section-sub">बिना लॉगिन के तुरंत ऑब्जेक्टिव प्रश्न हल करें और अपना स्कोर जाँचें</p>
            </div>
          </div>

          <div className="grid-2">
            {chapters.map((ch) => (
              <Link key={ch.slug} href={`/chapter/${ch.slug}`} className="card card-hover">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                  <span className="pill">{ch.className} • {ch.subject}</span>
                  <span className="pill pill-amber">{ch.mcqs.length} MCQs + {ch.saqs.length} SAQs</span>
                </div>
                <h3 style={{ fontSize: '1.04rem', fontWeight: 800, marginBottom: '8px', lineHeight: 1.4 }}>
                  {ch.shortTitle}
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#475569', marginBottom: '12px' }}>
                  {ch.metaDescription}
                </p>
                <span style={{ fontWeight: 700, fontSize: '0.88rem', color: '#1d4ed8' }}>
                  अभ्यास शुरू करें →
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="section" style={{ paddingTop: '10px' }}>
          <div className="section-header">
            <div>
              <h2 className="section-title">📥 VVI Guess Paper & Notes PDF Store</h2>
              <p className="section-sub">UPI से भुगतान करते ही PDF तुरंत आपके फोन में डाउनलोड हो जाएगी</p>
            </div>
            <Link href="/pdf-store" className="btn btn-outline btn-sm">
              सभी PDFs देखें →
            </Link>
          </div>

          <div className="grid-2">
            {pdfs.map((pdf) => (
              <div key={pdf.id} className="pdf-card">
                <div>
                  <span className="pill" style={{ marginBottom: '8px' }}>
                    {pdf.className} • {pdf.subject}
                  </span>
                  <h3 style={{ fontSize: '1.02rem', fontWeight: 800, marginBottom: '6px' }}>{pdf.title}</h3>
                  <div style={{ fontSize: '0.84rem', color: '#64748b' }}>📄 {pdf.pages}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
                  <div className="pdf-price-row">
                    <span className="pdf-price">₹{pdf.price}</span>
                    <span className="pdf-mrp">₹{pdf.originalPrice}</span>
                  </div>
                  <a
                    href={pdf.buyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    डाउनलोड करें
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
