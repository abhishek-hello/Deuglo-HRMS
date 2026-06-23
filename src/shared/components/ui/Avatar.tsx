import { avatarColors, getInitials } from '@/src/features/employees/utils/format';

interface AvatarProps {
  firstName: string;
  lastName: string;
  size?: number;
}

export function Avatar({ firstName, lastName, size = 40 }: AvatarProps): JSX.Element {
  const initials = getInitials(firstName, lastName);
  const { bg, fg } = avatarColors(`${firstName}${lastName}`);
  return (
    <div
      aria-hidden
      style={{
        width: size,
        height: size,
        backgroundColor: bg,
        color: fg,
        borderRadius: size * 0.25,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 600,
        fontSize: size * 0.36,
        letterSpacing: '0.02em',
        flexShrink: 0,
      }}
    >
      {initials}
    </div>
  );
}
