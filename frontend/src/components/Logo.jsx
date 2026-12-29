export const LogoMark = ({ size = 40, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true">
    <rect width="48" height="48" rx="10" fill="#08090B" stroke="rgba(255,255,255,0.12)" />
    <path d="M8 8h22L8 30z" fill="#FF5C00" />
    <path d="M40 40H18l22-22z" fill="#00D2FF" />
    <path d="M15 34V14h3.5l11 14V14H33v20h-3.5l-11-14v14z" fill="#F4F5F7" />
  </svg>
);

export const Logo = ({ light = true }) => (
  <div className="flex items-center gap-3" data-testid="brand-logo">
    <LogoMark size={40} />
    <div className="leading-none">
      <div className={`font-display text-xl font-extrabold uppercase tracking-tight ${light ? "text-white" : "text-black"}`}>
        National Industrial
      </div>
      <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#FF5C00]">Works</div>
    </div>
  </div>
);
