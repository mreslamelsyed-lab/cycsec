import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <img
        src="/site-logo.png"
        alt="CYSECX Cybersecurity Logo"
        className="h-9 w-auto object-contain rounded"
      />
    </span>
  );
}
