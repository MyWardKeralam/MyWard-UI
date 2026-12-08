export function MemberAvatar({ className = 'h-[38px] w-[38px]', rounded = 'rounded-full' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`${className} ${rounded} shrink-0 bg-[#E8F7EE]`}
      aria-label="Smt. Suma Nair"
    >
      <defs>
        <linearGradient id="wardAvatarBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D1FAE5" />
          <stop offset="100%" stopColor="#A7F3D0" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill="url(#wardAvatarBg)" />
      {/* Hair */}
      <circle cx="32" cy="24" r="14" fill="#1E293B" />
      {/* Face */}
      <circle cx="32" cy="26" r="11" fill="#FDBA74" />
      {/* Bindi */}
      <circle cx="32" cy="21" r="1.4" fill="#B91C1C" />
      {/* Eyes */}
      <circle cx="28" cy="25" r="1.2" fill="#0F172A" />
      <circle cx="36" cy="25" r="1.2" fill="#0F172A" />
      {/* Smile */}
      <path
        d="M28.5 30 Q32 33 35.5 30"
        fill="none"
        stroke="#9A3412"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Kerala Kasavu Saree drape */}
      <path d="M12 64 C14 46, 50 46, 52 64 Z" fill="#FFFBEB" />
      <path d="M18 48 L44 64 L38 64 L14 52 Z" fill="#0E5631" />
      <path d="M17 49 L42 64" stroke="#F59E0B" strokeWidth="1.8" />
    </svg>
  );
}
