import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getSiteConfig, getClassBySlug, getChaptersByClass, getAllPdfs } from '../../lib/content';

export function generateStaticParams() {
  const config = getSiteConfig();
  return config.classes.map((cls) => ({ slug: cls.slug }));
}

export function generateMetadata({ params }) {
  const cls = getClassBySlug(params.slug);
  if (!cls) return {};
  return {
    title: `${cls.name} VVI MCQs, SAQs & Notes (Board Exam 2027)`,
    description: cls.description,
    alternates: { canonical: `/class/${cls.slug}` },
  };
}

export default function ClassPage({ params }) {
  const cls = getClassBySlug(params.slug);
  if (!cls) notFound();

  const chapters = getChaptersByClass(cls.slug);
  const classPdfs = getAllPdfs().filter((p) => p.classSlug === cls.slug);

  const groupedBySubject = chapters.reduce((acc, ch) => {
    if (!acc[ch.subject]) acc[ch.subject] = [];
    acc[ch.subject].push(ch);
    return acc;
  }, {});

  return (
    <div className="container section">
      <div className="breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>{cls.name}</span>
      </div>

      <div className="chapter-header">
        <span className="pill" style={{ background: `${cls.color}18`, color: cls.color }}>
          {cls.badge}
        </span>
        <h1>{cls.name} — चैप्टर-वाइज VVI MCQs, SAQs और नोट्स (2027)</h1>
        <p style={{ color: '#475569' }}>{cls.description}</p>
      </div>

      {Object.keys(groupedBySubject).length === 0 ? (
        <div className="card">
          इस कक्षा के चैप्टर जल्द ही जोड़े जा रहे हैं।
        </div>
      ) : (
        Object.entries(groupedBySubject).map(([subject, list]) => (
          <section key={subject} style={{ marginBottom: '28px' }}>
            <h2 className="section-title" style={{ marginBottom: '14px' }}>
              📚 {subject}
            </h2>
            <div className="grid-2">
              {list.map((ch) => (
                <Link key={ch.slug} href={`/chapter/${ch.slug}`} className="card card-hover">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', gap: '8px' }}>
                    <span className="pill">Chapter {ch.chapterNumber}</span>
                    <span className="pill pill-amber">{ch.mcqs.length} MCQs • {ch.saqs.length} SAQs</span>
                  </div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, marginBottom: '8px' }}>{ch.shortTitle}</h3>
                  <p style={{ fontSize: '0.88rem', color: '#475569', marginBottom: '12px' }}>
                    {ch.metaDescription}
                  </p>
                  <span style={{ fontWeight: 700, fontSize: '0.88rem', color: '#1d4ed8' }}>
                    MCQs & उत्तर पढ़ें →
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))
      )}

      {classPdfs.length > 0 && (
        <section style={{ marginTop: '34px' }}>
          <h2 className="section-title" style={{ marginBottom: '14px' }}>
            📥 {cls.name} — VVI Guess Paper PDFs
          </h2>
          <div className="grid-2">
            {classPdfs.map((pdf) => (
              <div key={pdf.id} className="pdf-card">
                <div>
                  <span className="pill pill-green" style={{ marginBottom: '8px' }}>
                    {pdf.subject} • Instant Download
                  </span>
                  <h3 style={{ fontSize: '1.04rem', fontWeight: 800, marginBottom: '8px' }}>{pdf.title}</h3>
                  <ul className="pdf-list">
                    {pdf.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <div className="pdf-price-row">
                    <span className="pdf-price">₹{pdf.price}</span>
                    <span className="pdf-mrp">₹{pdf.originalPrice}</span>
                  </div>
                  <a href={pdf.buyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                    UPI से डाउनलोड करें
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
