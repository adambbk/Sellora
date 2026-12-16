import Link from 'next/link';
import { useId } from 'react';

const SIZES = {
  sm: { icon: 'size-9', text: 'text-base' },
  md: { icon: 'size-11', text: 'text-xl' },
  lg: { icon: 'size-14', text: 'text-2xl' },
} as const;

/**
 * Logo Sellora. Le fantôme et le texte suivent la couleur du thème (clair sur fond sombre),
 * l'icône a un halo bleu-turquoise pour rester bien visible.
 * `light` est conservé pour compatibilité : le logo est désormais toujours lisible sur fond sombre.
 */
export default function Logo({
  href = '/',
  className = '',
  size = 'lg',
}: {
  href?: string;
  className?: string;
  size?: keyof typeof SIZES;
  light?: boolean;
}) {
  const id = useId().replace(/:/g, '');
  const s = SIZES[size];
  return (
    <Link href={href} aria-label="Sellora, accueil" className={`inline-flex items-center gap-3 font-extrabold tracking-tight text-tx ${s.text} ${className}`}>
      <svg viewBox="0 0 48 48" className={`${s.icon} shrink-0 drop-shadow-[0_0_14px_rgba(56,189,248,.55)]`} role="img" aria-label="">
        <defs>
          <linearGradient id={`${id}-g`} x1="5" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#5EEAD4" />
            <stop offset="1" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
        <path d="M8 20.5c0-7.7 6.3-14 14-14h4c7.7 0 14 6.3 14 14v15.8c0 1.8-2 2.8-3.4 1.7l-3.2-2.4-3.2 2.4c-.8.6-1.8.6-2.6 0l-3.2-2.4-3.2 2.4c-.8.6-1.8.6-2.6 0l-3.2-2.4-3.2 2.4c-1.4 1.1-3.4.1-3.4-1.7V20.5Z" style={{ fill: 'rgb(var(--tx))' }} />
        <path d="M9 18.5h28l-2.5 7.2c-.7 2-3.6 2.4-4.9.7-1.4 1.8-4.1 1.8-5.5 0-1.4 1.8-4.1 1.8-5.5 0-1.4 1.8-4.2 1.3-4.9-.7L9 18.5Z" fill={`url(#${id}-g)`} />
        <path d="M13 18.5v5.1m8-5.1v7.9m8-7.9v7.9m7-7.9v5.1" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        <rect x="14" y="29" width="4" height="5" rx="1" fill="#3B82F6" />
        <rect x="20" y="27" width="4" height="7" rx="1" fill="#3B82F6" />
        <rect x="26" y="24" width="4" height="10" rx="1" fill="#34D399" />
        <path d="m30 29 5-6m-5 0h5v5" fill="none" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>SELLORA</span>
    </Link>
  );
}
