export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-obsidian px-6">
      <div className="space-y-6 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[2rem] border border-white/10 bg-white/5 shadow-luxury">
          <span className="font-display text-3xl text-champagne">A</span>
        </div>
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.45em] text-sand/70">
            Agucci Studio
          </p>
          <p className="font-display text-2xl text-champagne">
            Preparing your luxury salon experience
          </p>
        </div>
        <div className="mx-auto h-px w-40 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-full animate-shimmer bg-gradient-to-r from-transparent via-sand/80 to-transparent" />
        </div>
      </div>
    </main>
  );
}
