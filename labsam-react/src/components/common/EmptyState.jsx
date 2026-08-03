export default function EmptyState({ icon = 'fa-inbox', title = 'Aucune donnée', message, action }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <i className={`fa-solid ${icon}`} aria-hidden="true"></i>
      </div>
      <h4>{title}</h4>
      {message && <p>{message}</p>}
      {action}
    </div>
  );
}
