export default function PdfBookCard({ pdf, compact = false }) {
  const discountPct = pdf.originalPrice > pdf.price
    ? Math.round(((pdf.originalPrice - pdf.price) / pdf.originalPrice) * 100)
    : 0;

  return (
    <div className="pdf-visual-card">
      <div
        className="book-cover"
        style={{ background: pdf.coverGradient || 'linear-gradient(135deg, #4f46e5, #1e1b4b)' }}
      >
        <span className="book-badge">VVI 2027 PDF</span>
        <div className="book-title">{pdf.shortCoverTitle || pdf.subject}</div>
        <div className="book-footer">
          {pdf.className} • {pdf.pages}
        </div>
      </div>

      <div className="pdf-body">
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '6px', flexWrap: 'wrap', marginBottom: '6px' }}>
            <span className="pill">{pdf.subject}</span>
            {discountPct > 0 && <span className="pill pill-green">{discountPct}% OFF</span>}
          </div>
          <h3 style={{ fontSize: '1rem', fontWeight: 800, lineHeight: 1.38, marginBottom: '8px' }}>
            {pdf.title}
          </h3>
          {!compact && pdf.highlights && (
            <ul className="pdf-list">
              {pdf.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap', paddingTop: '8px', borderTop: '1px solid #f1f5f9' }}>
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
            📥 UPI डाउनलोड
          </a>
        </div>
      </div>
    </div>
  );
}
