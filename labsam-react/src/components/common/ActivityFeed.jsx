import EmptyState from './EmptyState';

function timeAgo(dateString) {
  const diffMs = Date.now() - new Date(dateString).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "à l'instant";
  if (mins < 60) return `il y a ${mins} min`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `il y a ${hours} h`;
  const days = Math.floor(hours / 24);
  return `il y a ${days} j`;
}

export default function ActivityFeed({ items }) {
  if (!items || items.length === 0) {
    return <EmptyState icon="fa-clock-rotate-left" title="Aucune activité récente" />;
  }
  return (
    <ul className="activity-feed">
      {items.map((item) => (
        <li key={item.id}>
          <span className="activity-icon">
            <i className={`fa-solid ${item.icon}`} aria-hidden="true"></i>
          </span>
          <div>
            <p>{item.text}</p>
            <span className="activity-time">{timeAgo(item.date)}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
