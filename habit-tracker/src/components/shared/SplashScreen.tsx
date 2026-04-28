export default function SplashScreen() {
  return (
    <div
      data-testid="splash-screen"
      className="min-h-screen flex flex-col items-center justify-center bg-zinc-950"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-emerald-500 flex items-center justify-center shadow-md shadow-emerald-500/20">
          <span className="text-black text-2xl font-bold">✓</span>
        </div>

        <h1 className="text-slate-100 text-3xl font-semibold tracking-tight">
          Habit Tracker
        </h1>

        <p className="text-zinc-500 text-sm text-center max-w-xs">
          Building better days, one habit at a time
        </p>
      </div>
    </div>
  );
}