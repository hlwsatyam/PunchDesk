import { cn } from '@/lib/utils';

export default function GlassCard({ className, children, ...props }) {
  return (
    <div
      className={cn(
        'relative rounded-2xl backdrop-blur-xl bg-white/[0.03] border border-white/[0.08] shadow-2xl overflow-hidden',
        className
      )}
      {...props}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      {children}
    </div>
  );
}
