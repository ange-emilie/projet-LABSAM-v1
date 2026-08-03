export default function KpiCard({ icon, number, label, change, trend = 'up', accent }) {
  return (
    <div className="kpi-card" style={accent ? { borderLeft: `4px solid ${accent}` } : undefined}>
      <span className="kpi-icon">
        <i className={`fa-solid ${icon}`} aria-hidden="true"></i>
      </span>
      <div className="kpi-number">{number}</div>
      <div className="kpi-label">{label}</div>
      {change && (
        <div className={`kpi-change ${trend}`}>
          <i className={`fa-solid ${trend === 'up' ? 'fa-arrow-up' : trend === 'down' ? 'fa-arrow-down' : 'fa-minus'}`}></i> {change}
        </div>
      )}
    </div>
  );
}
