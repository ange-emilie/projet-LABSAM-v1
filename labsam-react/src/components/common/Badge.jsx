const TONE_CLASS = {
  success: 'badge-success',
  danger: 'badge-danger',
  warning: 'badge-warning',
  info: 'badge-info',
  neutral: 'badge-neutral',
};

export default function Badge({ tone = 'neutral', children }) {
  return <span className={`ui-badge ${TONE_CLASS[tone] || TONE_CLASS.neutral}`}>{children}</span>;
}
