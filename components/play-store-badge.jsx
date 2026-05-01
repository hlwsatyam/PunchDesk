import Link from 'next/link';

export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.satyam.punchdesk';

export default function PlayStoreBadge({ className = '', size = 'md' }) {
  const h = size === 'lg' ? 'h-14' : 'h-12';
  return (
    <Link
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => typeof window !== 'undefined' && window.trackCTA?.('play_store_download')}
      className={`inline-flex items-center gap-3 rounded-xl bg-black border border-white/15 hover:border-primary/50 transition-all hover:-translate-y-0.5 px-4 ${h} ${className}`}
    >
      <svg viewBox="0 0 48 48" className="h-6 w-6 flex-shrink-0">
        <defs>
          <linearGradient id="ps-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#00d4ff" />
            <stop offset="1" stopColor="#0078ff" />
          </linearGradient>
          <linearGradient id="ps-b" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#00f076" />
            <stop offset="1" stopColor="#00b050" />
          </linearGradient>
          <linearGradient id="ps-c" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffe000" />
            <stop offset="1" stopColor="#ff9500" />
          </linearGradient>
          <linearGradient id="ps-d" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff3a44" />
            <stop offset="1" stopColor="#c30052" />
          </linearGradient>
        </defs>
        <path d="M6 4v40l22-20z" fill="url(#ps-a)" />
        <path d="M6 4l22 20 8-7.3L12 2.4A4 4 0 0 0 6 4z" fill="url(#ps-b)" />
        <path d="M6 44l22-20 8 7.3L12 45.6A4 4 0 0 1 6 44z" fill="url(#ps-d)" />
        <path d="M36 16.7L42 20a3 3 0 0 1 0 5l-6 3.3L28 24z" fill="url(#ps-c)" />
      </svg>
      <div className="text-left">
        <p className="text-[10px] text-neutral-400 leading-none">GET IT ON</p>
        <p className="text-sm font-semibold text-white leading-tight">Google Play</p>
      </div>
    </Link>
  );
}
