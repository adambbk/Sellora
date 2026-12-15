import Link from 'next/link';

export default function Logo({
  href = '/',
  className = '',
  light = false,
}: {
  href?: string;
  className?: string;
  light?: boolean;
}) {
  return (
    <Link href={href} aria-label="Sellora, accueil" className={`inline-flex items-center gap-2.5 font-bold tracking-tight ${className}`}>
      <svg viewBox="0 0 48 48" className="size-9 shrink-0" role="img" aria-label="">
        <defs>
          <linearGradient id="sellora-purple" x1="5" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#927BFF" />
            <stop offset="1" stopColor="#5935F5" />
          </linearGradient>
        </defs>
        {/* Silhouette inspired by a chat ghost, integrated with a shop awning. */}
        <path d="M8 20.5c0-7.7 6.3-14 14-14h4c7.7 0 14 6.3 14 14v15.8c0 1.8-2 2.8-3.4 1.7l-3.2-2.4-3.2 2.4c-.8.6-1.8.6-2.6 0l-3.2-2.4-3.2 2.4c-.8.6-1.8.6-2.6 0l-3.2-2.4-3.2 2.4c-1.4 1.1-3.4.1-3.4-1.7V20.5Z" fill={light ? '#FFFFFF' : '#171D50'} />
        <path d="M9 18.5h28l-2.5 7.2c-.7 2-3.6 2.4-4.9.7-1.4 1.8-4.1 1.8-5.5 0-1.4 1.8-4.1 1.8-5.5 0-1.4 1.8-4.2 1.3-4.9-.7L9 18.5Z" fill="url(#sellora-purple)" />
        <path d="M13 18.5v5.1m8-5.1v7.9m8-7.9v7.9m7-7.9v5.1" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        <rect x="14" y="29" width="4" height="5" rx="1" fill="#927BFF" />
        <rect x="20" y="27" width="4" height="7" rx="1" fill="#927BFF" />
        <rect x="26" y="24" width="4" height="10" rx="1" fill="#927BFF" />
        <path d="m30 29 5-6m-5 0h5v5" fill="none" stroke={light ? '#171D50' : '#FFFFFF'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={light ? 'text-white' : 'text-[#171D50]'}>SELLORA</span>
    </Link>
  );
}
