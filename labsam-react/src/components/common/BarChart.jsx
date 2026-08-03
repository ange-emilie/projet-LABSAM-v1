export default function BarChart({ data, color = 'var(--color-primary)', height = 220 }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  const width = 640;
  const padding = 32;
  const barGap = 18;
  const barWidth = (width - padding * 2) / data.length - barGap;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="bar-chart" preserveAspectRatio="xMidYMid meet">
      {data.map((d, i) => {
        const barHeight = ((height - padding * 2) * d.value) / max;
        const x = padding + i * (barWidth + barGap);
        const y = height - padding - barHeight;
        return (
          <g key={d.label}>
            <rect x={x} y={y} width={barWidth} height={barHeight} rx="6" fill={color} opacity="0.9">
              <title>{`${d.label}: ${d.value}`}</title>
            </rect>
            <text x={x + barWidth / 2} y={height - padding + 16} textAnchor="middle" className="bar-chart-label">
              {d.label}
            </text>
            <text x={x + barWidth / 2} y={y - 6} textAnchor="middle" className="bar-chart-value">
              {d.value}
            </text>
          </g>
        );
      })}
      <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} className="bar-chart-axis" />
    </svg>
  );
}
