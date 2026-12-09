import Link from 'next/link';
import { getSiteConfig, getAllPdfs } from '../lib/content';
import PdfStoreClient from '../components/PdfStoreClient';

export const metadata = {
  title: 'VVI Guess Paper & Handwritten Notes PDF Store (Board Exam 2027)',
  description: 'Class 10, Class 12 Arts और Class 12 Commerce के प्रिंट-रेडी VVI Guess Papers, MCQs और सटीक मॉडल उत्तर PDF तुरंत डाउनलोड करें।',
  alternates: { canonical: '/pdf-store' },
};

export default function PdfStorePage() {
  const config = getSiteConfig();
  const pdfs = getAllPdfs();

  return (
    <div className="container section">
      <div className="breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>PDF Store</span>
      </div>

      <div className="chapter-header">
        <span className="pill pill-green">⚡ Instant UPI Payment &amp; Auto Download</span>
        <h1>VVI Guess Paper &amp; Notes PDF Store (Board Exam 2027)</h1>
        <p style={{ color: '#475569' }}>
          बोर्ड परीक्षा के लिए सबसे चुनिंदा प्रश्नों के प्रिंट-रेडी PDFs। UPI से पेमेंट करते ही PDF अपने आप आपके फोन में डाउनलोड हो जाएगी।
        </p>
      </div>

      <PdfStoreClient pdfs={pdfs} classes={config.classes} />
    </div>
  );
}
