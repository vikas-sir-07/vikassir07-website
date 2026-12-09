import Link from 'next/link';
import { getSiteConfig, getAllChapters, getAllPdfs, slugifySubject } from './lib/content';
import SearchBar from './components/SearchBar';
import ExamCountdown from './components/ExamCountdown';
import PdfBookCard from './components/PdfBookCard';

export default function HomePage() {
  const config = getSiteConfig();
  const chapters = getAllChapters();
  const pdfs = getAllPdfs().filter((p) => p.featured).slice(0, 4);

  return (
    <>
      {/* 1. PW-Style Clean Light Hero (Bina Photo/Poster Ke) */}
      <section className="hero-light">
        <div className="container hero-grid">
          <div>
            <div className="hero-pills">
              <span className="hero-pill">🎓 Board Exam 2027 • WBCHSE &amp; Bihar Board</span>
              <span className="hero-pill hero-pill-green">✓ 0 Ads • 100% Free Practice</span>
            </div>

            <h1 className="hero-title">
              बोर्ड परीक्षा 2027 की स्मार्ट तैयारी —{' '}
              <span className="hero-highlight">{config.siteName}</span> के साथ
            </h1>

            <p className="hero-desc">
              Class 10, Class 12 Arts और Class 12 Commerce के चैप्टर-वाइज इंटरैक्टिव MCQs (तुरंत उत्तर व व्याख्या सहित), VVI लघु उत्तरीय प्रश्न और प्रिंट-रेडी Guess Paper PDFs — बिना किसी विज्ञापन (Ads) के।
            </p>

            <SearchBar chapters={chapters} />

            <div className="hero-quick-links">
              <span>लोकप्रिय खोज:</span>
              <Link href="/chapter/class-12-arts-political-science-cold-war-era" className="quick-chip">शीत युद्ध MCQ</Link>
              <Link href="/chapter/class-12-arts-hindi-andha-yug-mcq" className="quick-chip">अंधा युग</Link>
              <Link href="/chapter/class-12-commerce-accountancy-partnership-fundamentals" className="quick-chip">Partnership Rules</Link>
              <Link href="/pdf-store" className="quick-chip">VVI PDFs</Link>
            </div>
          </div>

          {/* Right Side Clean Mission & Countdown Card */}
          <div className="hero-mission-card">
            <div className="mission-head">
              <div>
                <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#0f172a' }}>
                  🎯 {config.examCountdownTitle}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600 }}>
                  Last Exam Target: {config.examEndDateLabel}
                </div>
              </div>
              <span className="live-dot">Active</span>
            </div>

            <ExamCountdown targetDate={config.examTargetDate} />

            <ul className="mission-checklist">
              <li>
                <span className="check-icon">✓</span>
                <span>हर अध्याय के VVI MCQs + व्याख्या (बिना लॉगिन)</span>
              </li>
              <li>
                <span className="check-icon">✓</span>
                <span>2-अंक और 5-अंक के सटीक बोर्ड मॉडल उत्तर</span>
              </li>
              <li>
                <span className="check-icon">✓</span>
                <span>App पर रोज़ 9 PM Honour Board व ₹399 Full Batch</span>
              </li>
            </ul>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <Link href="/study" className="btn btn-primary btn-sm">
                📚 अभ्यास शुरू करें
              </Link>
              <a href={config.appUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                📱 App खोलें
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        {/* 2. Trust Stats Strip */}
        <section className="stats-strip" aria-label="Platform Highlights">
          {config.trustStats.map((st, idx) => (
            <div key={idx} className="stat-card" style={{ background: st.bg }}>
              <div className="stat-val" style={{ color: st.color }}>{st.value}</div>
              <div className="stat-lbl">{st.label}</div>
            </div>
          ))}
        </section>

        {/* 3. PW-Style Pastel Category Cards with Clickable Subject Pills */}
        <section className="section">
          <div className="section-header">
            <div>
              <div className="section-kicker">Exam Categories</div>
              <h2 className="section-title">अपनी कक्षा और विषय चुनें</h2>
              <p className="section-sub">सीधे अपने विषय पर क्लिक करें और फ्री ऑब्जेक्टिव व सब्जेक्टिव अभ्यास शुरू करें</p>
            </div>
            <Link href="/study" className="btn btn-outline btn-sm">
              सभी चैप्टर्स देखें →
            </Link>
          </div>

          <div className="grid-3">
            {config.classes.map((cls) => {
              const count = chapters.filter((c) => c.classSlug === cls.slug).length;
              return (
                <div
                  key={cls.slug}
                  className="category-card"
                  style={{ background: cls.softBg, borderColor: cls.borderColor }}
                >
                  <div>
                    <div className="cat-top">
                      <div>
                        <span className="pill" style={{ background: '#fff', color: cls.color, marginBottom: '8px' }}>
                          {cls.badge} • {count} Chapters
                        </span>
                        <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a' }}>{cls.name}</h3>
                      </div>
                      <span className="cat-icon" style={{ background: cls.color }}>
                        {cls.slug === 'class-10' ? '10' : cls.slug === 'class-12-arts' ? '12A' : '12C'}
                      </span>
                    </div>

                    <p style={{ fontSize: '0.88rem', color: '#475569', marginTop: '8px' }}>{cls.description}</p>

                    <div className="subject-pills">
                      {cls.subjects.map((sub) => (
                        <Link
                          key={sub}
                          href={`/class/${cls.slug}#subject-${slugifySubject(sub)}`}
                          className="subject-pill"
                        >
                          {sub}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <Link href={`/class/${cls.slug}`} className="cat-footer" style={{ color: cls.color }}>
                    <span>Explore {cls.name}</span>
                    <span>→</span>
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. Popular Chapters Section */}
        <section className="section" style={{ paddingTop: '6px' }}>
          <div className="section-header">
            <div>
              <div className="section-kicker">Free Practice</div>
              <h2 className="section-title">लोकप्रिय चैप्टर अभ्यास (Interactive MCQs + SAQs)</h2>
              <p className="section-sub">विकल्प पर क्लिक करते ही तुरंत सही उत्तर और व्याख्या देखें</p>
            </div>
          </div>

          <div className="grid-2">
            {chapters.map((ch) => (
              <Link key={ch.slug} href={`/chapter/${ch.slug}`} className="card card-hover">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                  <span className="pill">{ch.className} • {ch.subject}</span>
                  <span className="pill pill-amber">{ch.mcqs.length} MCQs • {ch.saqs.length} SAQs</span>
                </div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, marginBottom: '8px', lineHeight: 1.4 }}>
                  {ch.shortTitle}
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#475569', marginBottom: '12px' }}>
                  {ch.metaDescription}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 800, fontSize: '0.88rem', color: '#4f46e5' }}>
                    अभ्यास शुरू करें →
                  </span>
                  <span style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 600 }}>
                    By {config.teacherName} ✓
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 5. Visual PDF Book Store Section */}
        <section className="section" style={{ paddingTop: '6px' }}>
          <div className="section-header">
            <div>
              <div className="section-kicker">Instant Auto-Delivery</div>
              <h2 className="section-title">📥 VVI Guess Paper &amp; Handwritten Notes Store</h2>
              <p className="section-sub">UPI से भुगतान करते ही प्रिंट-रेडी PDF तुरंत आपके फोन में डाउनलोड हो जाएगी</p>
            </div>
            <Link href="/pdf-store" className="btn btn-outline btn-sm">
              सभी PDFs देखें →
            </Link>
          </div>

          <div className="grid-2">
            {pdfs.map((pdf) => (
              <PdfBookCard key={pdf.id} pdf={pdf} compact />
            ))}
          </div>
        </section>

        {/* 6. PW-Style Phone Mockup App Showcase */}
        <section className="section">
          <div className="app-showcase">
            <div>
              <span className="hero-pill" style={{ background: 'rgba(255,255,255,0.12)', color: '#fde68a', borderColor: 'rgba(255,255,255,0.22)' }}>
                📱 Official Learning App
              </span>
              <h2 style={{ fontSize: 'clamp(1.45rem, 3vw, 2rem)', fontWeight: 800, margin: '12px 0 10px', lineHeight: 1.25 }}>
                पूरी तैयारी के लिए जुड़ें — {config.siteName} App के साथ
              </h2>
              <p style={{ color: '#cbd5e1', fontSize: '0.94rem' }}>
                रोज़ की लाइव क्लासेस, डेली क्विज़ रैंकिंग, Vikas AI डाउट सॉल्वर और सिर्फ ₹399 में बोर्ड परीक्षा 2027 का पूरा बैच।
              </p>

              <div className="app-feature-grid">
                <div className="app-feat-item">🎥 Daily Live &amp; Recorded Classes</div>
                <div className="app-feat-item">🏆 Daily 9 PM Toppers Honour Board</div>
                <div className="app-feat-item">⭐ Top 10 Star Supporters — Free English Batch</div>
                <div className="app-feat-item">🤖 Instant Vikas AI Doubt Solver</div>
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <a href={config.appUrl} target="_blank" rel="noopener noreferrer" className="btn btn-amber">
                  📱 Vikas Sir Ki Class App खोलें →
                </a>
              </div>
            </div>

            {/* Realistic Pure-CSS Phone Preview of the App */}
            <div className="phone-frame" aria-hidden="true">
              <div className="phone-notch" />
              <div className="phone-screen">
                <div className="phone-app-bar">
                  <div style={{ fontSize: '0.7rem', opacity: 0.85, fontWeight: 700 }}>
                    Vikas Sir Ki Class • Daily 9:00 PM
                  </div>
                  <div style={{ fontSize: '0.98rem', fontWeight: 800 }}>
                    ⭐ Top 10 Star Supporters
                  </div>
                </div>
                <div className="phone-tabs">
                  <div className="phone-tab">Quiz Topper</div>
                  <div className="phone-tab">Consistent</div>
                  <div className="phone-tab active">Star ⭐</div>
                </div>
                <div className="phone-board">
                  <div className="phone-row">
                    <span>🥇 #1 Rahul • 12 Arts</span>
                    <span style={{ color: '#4f46e5' }}>8 Ref</span>
                  </div>
                  <div className="phone-row">
                    <span>🥈 #2 Priya • Class 10</span>
                    <span style={{ color: '#4f46e5' }}>6 Ref</span>
                  </div>
                  <div className="phone-row">
                    <span>🥉 #3 Aman • 12 Comm</span>
                    <span style={{ color: '#4f46e5' }}>5 Ref</span>
                  </div>
                  <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '9px', padding: '8px', fontSize: '0.7rem', color: '#92400e', fontWeight: 700 }}>
                    🏆 Top 10 ko 15 April 2027 se English Speaking Batch bilkul FREE!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Join Our YouTube Family */}
        <section className="section" style={{ paddingTop: '8px' }}>
          <div className="section-header">
            <div>
              <div className="section-kicker">Free Video Lectures</div>
              <h2 className="section-title">Join Our YouTube Family</h2>
              <p className="section-sub">One-Shot मैराथन क्लासेस और मॉडल पेपर हल करने के लिए चैनल से जुड़ें</p>
            </div>
          </div>
          <div className="grid-2">
            {config.youtubeChannels.map((ch, idx) => (
              <div key={idx} className="yt-card">
                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  <div className="yt-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                    </svg>
                  </div>
                  <div>
                    <span className="pill" style={{ marginBottom: '6px' }}>{ch.tag}</span>
                    <h3 style={{ fontSize: '1.08rem', fontWeight: 800, marginBottom: '4px' }}>{ch.name}</h3>
                    <p style={{ fontSize: '0.86rem', color: '#475569', marginBottom: '12px' }}>{ch.desc}</p>
                    <a
                      href={ch.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-dark btn-sm"
                    >
                      YouTube पर जुड़ें →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 8. Student Reviews */}
        <section className="section" style={{ paddingTop: '8px' }}>
          <div className="section-header">
            <div>
              <div className="section-kicker">Students Love Us</div>
              <h2 className="section-title">छात्रों का अनुभव</h2>
            </div>
          </div>
          <div className="grid-3">
            {config.reviews.map((rev, idx) => (
              <div key={idx} className="review-card">
                <div>
                  <div style={{ color: '#f59e0b', fontSize: '0.95rem', marginBottom: '8px' }}>★★★★★</div>
                  <p style={{ fontSize: '0.9rem', color: '#334155' }}>“{rev.text}”</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingTop: '10px', borderTop: '1px solid #f1f5f9' }}>
                  <span className="avatar-circle" style={{ background: rev.color }}>{rev.initials}</span>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>{rev.name}</div>
                    <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600 }}>{rev.classLabel}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
