import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  getAllChapters,
  getChapterBySlug,
  getChaptersByClass,
  getPdfById,
  getSiteConfig,
} from '../../lib/content';
import McqQuiz from '../../components/McqQuiz';

export function generateStaticParams() {
  return getAllChapters().map((ch) => ({ slug: ch.slug }));
}

export function generateMetadata({ params }) {
  const ch = getChapterBySlug(params.slug);
  if (!ch) return {};
  return {
    title: ch.title,
    description: ch.metaDescription,
    keywords: ch.keywords,
    alternates: { canonical: `/chapter/${ch.slug}` },
    openGraph: {
      title: ch.title,
      description: ch.metaDescription,
      type: 'article',
    },
  };
}

export default function ChapterPage({ params }) {
  const ch = getChapterBySlug(params.slug);
  if (!ch) notFound();

  const config = getSiteConfig();
  const matchedPdf = getPdfById(ch.pdfId);
  const related = getChaptersByClass(ch.classSlug)
    .filter((item) => item.slug !== ch.slug)
    .slice(0, 4);

  // Google Rich Snippet FAQPage JSON-LD (ranks directly in Google Search)
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ch.saqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <article className="container section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href={`/class/${ch.classSlug}`}>{ch.className}</Link>
        <span>/</span>
        <span>{ch.subject}</span>
      </nav>

      <header className="chapter-header">
        <div className="tag-row">
          <span className="pill">{ch.className}</span>
          <span className="pill pill-amber">{ch.subject}</span>
          {(ch.boardTags || []).map((tag) => (
            <span key={tag} className="pill pill-green">{tag}</span>
          ))}
        </div>
        <h1>{ch.title}</h1>
        <p style={{ color: '#475569', fontSize: '0.96rem' }}>{ch.intro}</p>
      </header>

      <section style={{ marginBottom: '34px' }}>
        <div className="section-header">
          <div>
            <h2 className="section-title">1. महत्वपूर्ण ऑब्जेक्टिव प्रश्न (Interactive MCQs)</h2>
            <p className="section-sub">किसी भी विकल्प पर क्लिक करें और तुरंत सही उत्तर व व्याख्या देखें</p>
          </div>
        </div>
        <McqQuiz mcqs={ch.mcqs} chapterTitle={ch.shortTitle} appUrl={config.appUrl} />
      </section>

      <section style={{ marginBottom: '34px' }}>
        <div className="section-header">
          <div>
            <h2 className="section-title">2. महत्वपूर्ण लघु एवं दीर्घ उत्तरीय प्रश्न (VVI SAQs & LAQs)</h2>
            <p className="section-sub">बोर्ड परीक्षा 2027 में बार-बार पूछे जाने वाले सटीक उत्तर</p>
          </div>
        </div>

        {ch.saqs.map((item, idx) => (
          <div key={idx} className="saq-card">
            <span className="pill pill-amber">{item.marks}</span>
            <h3 className="saq-q">
              प्र. {idx + 1}: {item.q}
            </h3>
            <div className="saq-a">
              <strong>उत्तर:</strong> {item.a}
            </div>
          </div>
        ))}
      </section>

      {matchedPdf && (
        <section style={{ marginBottom: '34px' }}>
          <div
            className="pdf-card"
            style={{
              background: 'linear-gradient(135deg, #fffbeb 0%, #ffffff 100%)',
              borderColor: '#fcd34d',
            }}
          >
            <div>
              <span className="pill pill-amber" style={{ marginBottom: '8px' }}>
                🔥 Exam 2027 Special PDF Bundle
              </span>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '8px' }}>
                {matchedPdf.title}
              </h2>
              <ul className="pdf-list">
                {matchedPdf.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
              <div className="pdf-price-row">
                <span className="pdf-price">₹{matchedPdf.price}</span>
                <span className="pdf-mrp">₹{matchedPdf.originalPrice}</span>
                <span style={{ fontSize: '0.82rem', color: '#475569' }}>({matchedPdf.pages})</span>
              </div>
              <a
                href={matchedPdf.buyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                📥 UPI से तुरंत PDF डाउनलोड करें
              </a>
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section>
          <h2 className="section-title" style={{ marginBottom: '14px' }}>
            {ch.className} के अन्य अध्याय
          </h2>
          <div className="grid-2">
            {related.map((item) => (
              <Link key={item.slug} href={`/chapter/${item.slug}`} className="card card-hover">
                <span className="pill" style={{ marginBottom: '8px' }}>{item.subject}</span>
                <div style={{ fontWeight: 800, fontSize: '0.98rem' }}>{item.shortTitle}</div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
