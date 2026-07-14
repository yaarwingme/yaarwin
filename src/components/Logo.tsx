type LogoProps = {
  className?: string;
  showText?: boolean;
};

export default function Logo({ className = '', showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        viewBox="0 0 48 48"
        className="h-9 w-9 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="yaarLogoGrad" x1="0" y1="0" x2="48" y2="48">
            <stop offset="0%" stopColor="#00FF88" />
            <stop offset="100%" stopColor="#00C96B" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="12" fill="#000000" stroke="url(#yaarLogoGrad)" strokeWidth="2" />
        <path
          d="M14 30 L14 18 Q14 14 18 14 L20 14"
          stroke="url(#yaarLogoGrad)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 30 L22 18 M22 22 Q26 14 32 18 L32 30"
          stroke="url(#yaarLogoGrad)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="37" cy="16" r="2.5" fill="url(#yaarLogoGrad)" />
      </svg>
      {showText && (
        <span className="font-display text-xl font-bold tracking-tight text-yaar-white">
          Yaar<span className="text-yaar-green">Win</span>
        </span>
      )}
    </div>
  );
}
