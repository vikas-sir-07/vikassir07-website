import Link from 'next/link';
import { getSiteConfig, getAllChapters } from '../lib/content';
import StudyHubClient from '../components/StudyHubClient';

export const metadata = {
  title: 'Free Study Hub — Class 10, 12 Arts & Commerce MCQs & SAQs',
  description: 'सभी कक्षाओं और विषयों के इंटरैक्टिव MCQs व VVI लघु उत्तरीय प्रश्न एक ही जगह अभ्यास करें।',
  alternates: { canonical: '/study' },
};

export default function StudyPage() {
  const config = getSiteConfig();
  const chapters = getAllChapters();

  return (
    <div className="container section">
      <div className="breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>Study Hub</span>
      </div>

      <div className="chapter-header">
        <span className="pill">📚 100% Free &amp; Ad-Free Practice</span>
        <h1>All Chapters Study Hub (Board Exam 2027)</h1>
        <p style={{ color: '#475569' }}>
          अपनी कक्षा और विषय चुनकर सीधे चैप्टर-वाइज इंटरैक्टिव MCQs और VVI प्रश्न-उत्तर हल करें।
        </p>
      </div>

      <StudyHubClient chapters={chapters} classes={config.classes} />
    </div>
  );
}
