export interface HetmasMarkProps {
  variant?: 'light' | 'dark';
  showSubtitle?: boolean;
  className?: string;
}

export function HetmasMark({
  variant = 'dark',
  showSubtitle = false,
  className = '',
}: HetmasMarkProps) {
  const isLight = variant === 'light';
  const wordmarkColor = isLight ? 'text-[#FFFFFF]' : 'text-[#111315]';
  const subtitleColor = isLight ? 'text-[#A6ADB8]' : 'text-[#525866]';

  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span className={`font-display font-bold text-[20px] tracking-[-0.03em] ${wordmarkColor}`}>
        Hetmas
      </span>
      {showSubtitle && (
        <span className={`mt-1 text-[11px] font-medium tracking-[0.04em] ${subtitleColor}`}>
          Company Limited
        </span>
      )}
    </span>
  );
}
