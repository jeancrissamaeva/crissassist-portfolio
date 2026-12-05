interface CrissAssistLogoProps {
  showMonogram?: boolean;
  size?: 'sm' | 'md';
}

export function CrissAssistLogo({
  showMonogram = true,
  size = 'md',
}: CrissAssistLogoProps) {
  const textClass =
    size === 'sm' ? 'text-xl sm:text-2xl' : 'text-xl sm:text-2xl';
  const boxSize =
    size === 'sm' ? 'w-11 h-11 sm:w-12 sm:h-12' : 'w-11 h-11 sm:w-12 sm:h-12';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      {showMonogram && (
        <span
          className={`${boxSize} rounded-full bg-white border border-primary-container/80 p-1 flex items-center justify-center shadow-sm shrink-0 overflow-hidden group-hover:scale-105 transition-transform`}
        >
          <img
            src="./assets/aistudio/brand_logo_aeb8fe20.png"
            alt="CrissAssist logo"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain"
          />
        </span>
      )}
      <span
        className={`font-display ${textClass} tracking-tight inline-flex items-baseline`}
      >
        <span className="font-extrabold text-secondary">Criss</span>
        <span className="font-normal text-primary-ink">Ass</span>
        <span className="font-normal text-primary-ink relative inline-block">
          ı
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="w-2.5 h-2.5 text-primary-ink absolute left-1/2 -translate-x-1/2 -top-[0.14em]"
            fill="currentColor"
          >
            <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
          </svg>
        </span>
        <span className="font-normal text-primary-ink">st</span>
      </span>
    </span>
  );
}
