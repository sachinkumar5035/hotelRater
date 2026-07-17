import { Compass, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-slate-600 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-primary" />
          <span>Trusted stays, real traveler ratings.</span>
        </div>
        <div className="flex items-center gap-4">
          <span>© 2026 HotelRater</span>
          <span className="flex items-center gap-1"><Sparkles className="h-4 w-4 text-accent" /> Curated experiences</span>
        </div>
      </div>
    </footer>
  );
}
