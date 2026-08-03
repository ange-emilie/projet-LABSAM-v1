import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../data/db';
import { useAuth } from '../context/AuthContext';
import EmptyState from '../components/common/EmptyState';

export default function Notifications() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = useState(() => db.listNotifications(user.id));

  function refresh() {
    setItems(db.listNotifications(user.id));
  }

  function handleOpen(n) {
    if (!n.read) {
      db.markNotificationRead(n.id);
      refresh();
    }
    if (n.link) navigate(n.link);
  }

  function handleMarkAll() {
    db.markAllNotificationsRead(user.id);
    refresh();
  }

  const unread = items.filter((n) => !n.read).length;

  return (
    <>
      <div className="page-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 10 }}>
        <div>
          <h1>Notifications</h1>
          <p>{unread > 0 ? `${unread} notification${unread > 1 ? 's' : ''} non lue${unread > 1 ? 's' : ''}` : 'Vous êtes à jour.'}</p>
        </div>
        {unread > 0 && (
          <button className="btn btn-outline btn-sm" onClick={handleMarkAll}>
            <i className="fa-solid fa-check-double"></i> Tout marquer comme lu
          </button>
        )}
      </div>

      <div className="panel-card">
        {items.length === 0 ? (
          <EmptyState icon="fa-bell" title="Aucune notification" message="Vous serez averti ici des événements qui vous concernent." />
        ) : (
          items.map((n) => (
            <div
              key={n.id}
              className="history-item"
              style={{ cursor: 'pointer', background: n.read ? 'transparent' : 'var(--color-primary-soft)', borderRadius: 'var(--radius-md)', padding: '12px 10px' }}
              onClick={() => handleOpen(n)}
            >
              <div className="history-item-left">
                <span className="history-type-icon">
                  <i className={`fa-solid ${n.icon}`}></i>
                </span>
                <div>
                  <div className="table-user-name">
                    {n.title} {!n.read && <span className="badge-nav" style={{ marginLeft: 6 }}>nouveau</span>}
                  </div>
                  <div className="table-user-email">{n.body}</div>
                </div>
              </div>
              <span className="activity-time">{formatDate(n.date)}</span>
            </div>
          ))
        )}
      </div>
    </>
  );
}

function formatDate(value) {
  try {
    return new Date(value).toLocaleString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  } catch {
    return value;
  }
}
