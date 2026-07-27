type IconProps = {
  className?: string;
};

const base = "h-6 w-6";

export function IconInstagram({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function IconFacebook({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M14.5 8.5H16.5V5.3C16.16 5.25 15 5.15 13.65 5.15C10.82 5.15 8.9 6.88 8.9 10.05V12.7H5.8V16.25H8.9V22H12.5V16.25H15.58L16.05 12.7H12.5V10.42C12.5 9.39 12.78 8.5 14.5 8.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconLinkedin({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="7.7" cy="8.2" r="1.3" fill="currentColor" />
      <path d="M7.7 11.2V17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M11.6 17V13.6C11.6 12.2 12.4 11.2 13.7 11.2C15 11.2 15.6 12.1 15.6 13.6V17"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M11.6 17V11.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconWhatsapp({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M6.3 17.6L4.5 21L8 19.25C9.16 19.86 10.5 20.2 11.9 20.2C16.3 20.2 20 16.65 20 12.1C20 7.55 16.3 4 11.9 4C7.5 4 3.8 7.55 3.8 12.1C3.8 13.9 4.35 15.55 5.3 16.85"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.2 10.4C9.2 10.4 9.6 12.1 11 13.4C12.4 14.7 13.9 15 13.9 15C14.4 15 15.2 14.1 15.4 13.7C15.6 13.3 14.6 12.6 14.3 12.5C14 12.4 13.8 12.5 13.6 12.7C13.4 12.9 13.1 13.2 12.8 13.1C12.5 13 11.7 12.6 11 11.9C10.4 11.3 10.1 10.6 10 10.3C9.9 10 10.1 9.8 10.3 9.6C10.5 9.4 10.6 9.2 10.5 8.9C10.4 8.6 9.9 7.5 9.5 7.5C9.1 7.5 8.3 8 8.3 8.9"
        fill="currentColor"
      />
    </svg>
  );
}

export function IconTarget({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4.6" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function IconVideo({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="3" y="6" width="13" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16.5 10.2L20.3 7.6C20.9 7.2 21.7 7.6 21.7 8.3V15.7C21.7 16.4 20.9 16.8 20.3 16.4L16.5 13.8"
        stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export function IconBrush({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M4 20C4 20 5 15.5 8 14C10 13 11.5 14.5 10.5 16.5C9 19.5 4 20 4 20Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M10 14L18.5 5.5C19.3 4.7 20.5 4.7 21 5.5C21.5 6.3 21.3 7.2 20.5 8L12 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconBadge({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="9.5" r="5.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 14L7.5 21L12 18.5L16.5 21L15 14" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9.6 9.5L11.2 11.1L14.6 7.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconPen({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M5 19.5L5.9 15.7L15.7 5.9C16.5 5.1 17.7 5.1 18.5 5.9C19.3 6.7 19.3 7.9 18.5 8.7L8.7 18.5L5 19.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M13.5 8L16.5 11" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconBrowser({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 8.5H21" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="6" cy="6.5" r="0.6" fill="currentColor" />
      <circle cx="8" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function IconMegaphone({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M4 10.5V13.5C4 14.3 4.7 15 5.5 15H7L9.5 19.5C9.9 20.2 11 19.9 11 19.1V15" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M7 10.5L15.5 6C16.2 5.6 17 6.1 17 6.9V17.1C17 17.9 16.2 18.4 15.5 18L7 13.5V10.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M19.5 9.5C20.3 10.3 20.3 13.7 19.5 14.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconSparkle({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 3L13.6 9.2C13.9 10.4 14.8 11.3 16 11.6L21 13L16 14.4C14.8 14.7 13.9 15.6 13.6 16.8L12 23L10.4 16.8C10.1 15.6 9.2 14.7 8 14.4L3 13L8 11.6C9.2 11.3 10.1 10.4 10.4 9.2L12 3Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

export function IconChart({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M4 20V4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M4 20H21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M7 17V12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 17V8.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M17 17V13.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function IconHeart({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 20.2C12 20.2 3.5 15.4 3.5 9.7C3.5 6.9 5.7 4.8 8.3 4.8C9.9 4.8 11.2 5.6 12 6.9C12.8 5.6 14.1 4.8 15.7 4.8C18.3 4.8 20.5 6.9 20.5 9.7C20.5 15.4 12 20.2 12 20.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconCheck({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7.7 12.3L10.4 15L16.3 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconArrowRight({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M4.5 12H19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M13.5 6.5L19 12L13.5 17.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconPlay({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.2 8.6L15.5 12L10.2 15.4V8.6Z" fill="currentColor" />
    </svg>
  );
}

export function IconGoogle({ className = base }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M20.5 12.2C20.5 11.5 20.44 10.9 20.34 10.3H12V13.9H16.9C16.68 15 16 15.9 15 16.5V18.8H17.9C19.6 17.3 20.5 15 20.5 12.2Z" fill="currentColor" opacity="0.9" />
      <path d="M12 21C14.4 21 16.4 20.2 17.9 18.8L15 16.5C14.2 17 13.2 17.3 12 17.3C9.7 17.3 7.7 15.8 7 13.7H4V16.1C5.5 19 8.5 21 12 21Z" fill="currentColor" opacity="0.7" />
      <path d="M7 13.7C6.8 13.1 6.7 12.6 6.7 12C6.7 11.4 6.8 10.9 7 10.3V7.9H4C3.4 9.1 3 10.5 3 12C3 13.5 3.4 14.9 4 16.1L7 13.7Z" fill="currentColor" opacity="0.5" />
      <path d="M12 6.7C13.3 6.7 14.5 7.2 15.5 8.1L18 5.6C16.4 4.1 14.4 3.2 12 3.2C8.5 3.2 5.5 5.2 4 8.1L7 10.5C7.7 8.4 9.7 6.7 12 6.7Z" fill="currentColor" opacity="0.3" />
    </svg>
  );
}
