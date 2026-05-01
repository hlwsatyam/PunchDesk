export default function Loading() {
  return (
    <div className="pt-32 pb-20 container mx-auto max-w-7xl px-4 md:px-6">
      <div className="animate-pulse space-y-6">
        <div className="h-10 w-2/3 rounded-xl bg-white/5" />
        <div className="h-6 w-1/2 rounded-xl bg-white/5" />
        <div className="h-80 rounded-2xl bg-white/[0.03] border border-white/[0.06]" />
        <div className="grid grid-cols-3 gap-4">
          <div className="h-40 rounded-xl bg-white/[0.03] border border-white/[0.06]" />
          <div className="h-40 rounded-xl bg-white/[0.03] border border-white/[0.06]" />
          <div className="h-40 rounded-xl bg-white/[0.03] border border-white/[0.06]" />
        </div>
      </div>
    </div>
  );
}
