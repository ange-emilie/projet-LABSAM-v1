export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const pages = [];
  for (let i = 1; i <= totalPages; i++) pages.push(i);

  return (
    <div className="pagination">
      <button className="pagination-btn" disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Page précédente">
        <i className="fa-solid fa-chevron-left"></i>
      </button>
      {pages.map((p) => (
        <button key={p} className={`pagination-btn ${p === page ? 'active' : ''}`} onClick={() => onChange(p)}>
          {p}
        </button>
      ))}
      <button className="pagination-btn" disabled={page >= totalPages} onClick={() => onChange(page + 1)} aria-label="Page suivante">
        <i className="fa-solid fa-chevron-right"></i>
      </button>
    </div>
  );
}
