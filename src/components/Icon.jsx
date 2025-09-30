import { icons } from 'lucide-react';

export function Icon({ name, className = 'w-6 h-6', ...props }) {
  const LucideIcon = icons[name];

  if (!LucideIcon) {
    // Inline SVG fallback to avoid bundler complaints about unknown icon names
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        {...props}
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <circle cx="12" cy="16" r="1" />
      </svg>
    )
  }

  return <LucideIcon className={className} {...props} />;
}