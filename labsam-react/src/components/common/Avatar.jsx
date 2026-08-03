import { initialsFor } from '../../utils/roles';

export default function Avatar({ user, size = 'md', className = '', ...rest }) {
  const sizeClass = size === 'sm' ? 'avatar-sm' : size === 'lg' ? 'avatar-lg' : '';
  if (user?.photoDataUrl) {
    return (
      <div className={`avatar avatar-photo ${sizeClass} ${className}`} {...rest}>
        <img src={user.photoDataUrl} alt={`${user.prenom} ${user.nom}`} />
      </div>
    );
  }
  return (
    <div className={`avatar ${sizeClass} ${className}`} {...rest}>
      {initialsFor(user?.prenom, user?.nom)}
    </div>
  );
}
