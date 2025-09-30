import { icons } from 'lucide-react';

export function Icon({ name, className = 'w-6 h-6', ...props }) {
  const LucideIcon = icons[name];

  if (!LucideIcon) {
    // Return a default icon or null if the name is invalid
    return null; 
  }

  return <LucideIcon className={className} {...props} />;
}