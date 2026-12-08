import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container section" style={{ textAlign: 'center', padding: '64px 16px' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '10px' }}>पेज नहीं मिला (404)</h1>
      <p style={{ color: '#475569', marginBottom: '20px' }}>
        आप जिस अध्याय या पेज को खोज रहे हैं वह उपलब्ध नहीं है।
      </p>
      <Link href="/" className="btn btn-primary">
        होम पेज पर वापस जाएँ
      </Link>
    </div>
  );
}
