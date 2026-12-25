import './UserAvatar.css';

/**
 * Shows Google profile photo if available.
 * Falls back to a coloured circle with the user's first letter.
 *
 * Props:
 *  user   — the auth user object { name, avatar }
 *  size   — 'sm' | 'md' | 'lg'  (default: 'md')
 */
export function UserAvatar({ user, size = 'md' }) {
  const initial = user?.name ? user.name.trim()[0].toUpperCase() : '?';
  const hasPhoto = !!user?.avatar;

  return (
    <div className={`user-avatar user-avatar-${size}`} aria-label={user?.name ?? 'User'}>
      {hasPhoto ? (
        <img
          src={user.avatar}
          alt={user.name}
          className="user-avatar-img"
          referrerPolicy="no-referrer"   // needed for Google profile photos
          onError={e => {
            // If the image fails to load fall back to initial
            e.currentTarget.style.display = 'none';
            e.currentTarget.nextSibling.style.display = 'flex';
          }}
        />
      ) : null}
      {/* Always render the initial — hidden when photo loads fine */}
      <span
        className="user-avatar-initial"
        style={{ display: hasPhoto ? 'none' : 'flex' }}
      >
        {initial}
      </span>
    </div>
  );
}
