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
import ShareButtons from '../../components/ShareButtons';
import PdfBookCard from '../../components/PdfBookCard';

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
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <span className="pill">{ch.className}</span>
          <span className="pill pill-amber">{ch.subject}</span>
          {(ch.boardTags || []).map((tag) => (
            <span key={tag} className="pill pill-green">{tag}</span>
          ))}
        </div>

        <h1>{ch.title}</h1>
        <p style={{ color: '#475569', fontSize: '0.96rem' }}>{ch.intro}</p>

        {/* EduTips-Style Verified Author & Share Bar */}
        <div className="author-bar">
          <div className="author-info">
            <span className="brand-logo" style={{ width: '36px', height: '36px', fontSize: '0.85rem' }}>VS</span>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 800, fontSize: '0.9rem' }}>
                <span>{config.teacherName}</span>
                <span className="verified-tick" title="Verified Educator">✓</span>
              </div>
              <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                Updated: {ch.updatedAt || '2026-12-09'} • {ch.mcqs.length} MCQs &amp; {ch.saqs.length} VVI SAQs
              </div>
            </div>
          </div>
          <ShareButtons title={ch.title} />
        </div>
      </header>

      {/* Quick Jump / Table of Contents */}
      <div className="toc-bar">
        <span style={{ fontWeight: 800, fontSize: '0.86rem', color: '#334155' }}>📌 Quick Jump:</span>
        <div className="toc-links">
          <a href="#mcqs" className="toc-pill">1. Interactive MCQs ({ch.mcqs.length})</a>
          <a href="#saqs" className="toc-pill">2. VVI SAQs ({ch.saqs.length})</a>
          {matchedPdf && <a href="#pdf-bundle" className="toc-pill">3. Download PDF</a>}
        </div>
      </div>

      <section id="mcqs" style={{ marginBottom: '34px', scrollMarginTop: '84px' }}>
        <div className="section-header">
          <div>
            <h2 className="section-title">1. महत्वपूर्ण ऑब्जेक्टिव प्रश्न (Interactive MCQs)</h2>
            <p className="section-sub">किसी भी विकल्प पर क्लिक करें और तुरंत सही उत्तर व व्याख्या देखें</p>
          </div>
        </div>
        <McqQuiz mcqs={ch.mcqs} chapterTitle={ch.shortTitle} appUrl={config.appUrl} />
      </section>

      <section id="saqs" style={{ marginBottom: '34px', scrollMarginTop: '84px' }}>
        <div className="section-header">
          <div>
            <h2 className="section-title">2. महत्वपूर्ण लघु एवं दीर्घ उत्तरीय प्रश्न (VVI SAQs &amp; LAQs)</h2>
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
        <section id="pdf-bundle" style={{ marginBottom: '34px', scrollMarginTop: '84px' }}>
          <div className="section-header">
            <div>
              <div className="section-kicker">Exam 2027 Special</div>
              <h2 className="section-title">3. इस विषय का Complete VVI PDF डाउनलोड करें</h2>
            </div>
          </div>
          <PdfBookCard pdf={matchedPdf} />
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
