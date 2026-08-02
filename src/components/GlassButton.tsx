import type { ReactNode } from 'react';

interface GlassButtonProps {
  children: ReactNode;
  href?: string;
  variant?: 'glass' | 'solid' | 'ghost';
  className?: string;
  onClick?: () => void;
}

export function GlassButton({ children, href, variant = 'glass', className = '', onClick }: GlassButtonProps) {
  const base =
    'inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300';

  const styles = {
    glass: 'glass-pill text-white hover:bg-white/[0.06]',
    solid: 'bg-[#3B82F6] text-white hover:bg-[#5B93F7] shadow-[0_0_0_1px_rgba(59,130,246,0.4)]',
    ghost: 'border border-white/15 text-white/80 hover:text-white hover:border-white/30',
  }[variant];

  const Tag = href ? 'a' : 'button';

  return (
    <Tag href={href} onClick={onClick} className={`${base} ${styles} ${className}`}>
      {children}
    </Tag>
  );
}
