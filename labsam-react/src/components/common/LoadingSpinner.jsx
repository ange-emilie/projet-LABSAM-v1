export default function LoadingSpinner({ label = 'Chargement...', inline = false }) {
  return (
    <div className={inline ? 'loading-inline' : 'loading-block'}>
      <span className="ui-spinner" aria-hidden="true"></span>
      <span>{label}</span>
    </div>
  );
}
