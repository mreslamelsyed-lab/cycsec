import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2 font-display font-bold tracking-tight', className)}>
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M16 2 L28 8 L28 20 C28 26 22 29 16 30 C10 29 4 26 4 20 L4 8 Z" stroke="url(#g)" strokeWidth="1.75" />
        <path d="M11 11 L21 21 M21 11 L11 21" stroke="#00D4FF" strokeWidth="2" strokeLinecap="round" />
        <defs>
          <linearGradient id="g" x1="4" y1="2" x2="28" y2="30">
            <stop stopColor="#168BFF" /><stop offset="1" stopColor="#00D4FF" />
          </linearGradient>
        </defs>
      </svg>
      <span className="text-fg text-lg">CYSEC<span className="text-accent-cyan">X</span></span>
    </span>
  );
}
