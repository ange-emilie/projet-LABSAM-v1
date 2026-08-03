import { useMemo, useState } from 'react';
import { db } from '../../data/db';
import EmptyState from '../../components/common/EmptyState';

export default function JournalAudit() {
  const [entries] = useState(() => db.listActivity());
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter((e) => e.text.toLowerCase().includes(q));
  }, [entries, query]);

  return (
    <>
      <div className="page-title">
        <h1>Journal d'audit</h1>
        <p>Historique complet des événements système : comptes, publications, validations.</p>
      </div>

      <div className="toolbar">
        <div className="toolbar-search">
          <i className="fa-solid fa-magnifying-glass"></i>
          <input type="text" placeholder="Rechercher un événement..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      <div className="panel-card">
        {filtered.length === 0 ? (
          <EmptyState icon="fa-clipboard-list" title="Aucun événement" message="Aucun événement ne correspond à cette recherche." />
        ) : (
          filtered.map((e) => (
            <div className="history-item" key={e.id}>
              <div className="history-item-left">
                <span className="history-type-icon">
                  <i className={`fa-solid ${e.icon}`}></i>
                </span>
                <div className="table-user-name">{e.text}</div>
              </div>
              <span className="activity-time">{formatDate(e.date)}</span>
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
