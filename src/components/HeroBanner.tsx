import { VirusVisual } from './VirusVisual';

interface HeroBannerProps {
  onBrowseAll: () => void;
}

export function HeroBanner({ onBrowseAll }: HeroBannerProps) {
  return (
    <section
      aria-label="Explore the microscopic world"
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#07152e] via-[#0a2142] to-[#051022] shadow-[0_14px_34px_-18px_rgba(6,17,36,0.55)]"
    >
      {/* Subtle deep ambient glow */}
      <div
        className="pointer-events-none absolute -right-12 -top-16 h-80 w-80 rounded-full bg-[#22b8a8]/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/3 h-40 w-72 rounded-full bg-[#2563eb]/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative grid min-h-[270px] grid-cols-1 items-center gap-6 px-7 py-9 md:min-h-[300px] md:grid-cols-[1.15fr_0.85fr] md:px-12 md:py-10">
        <div className="relative z-10 max-w-[520px]">
          <h1
            className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-[1.06] tracking-[-0.02em] text-[#35cbbd]"
            style={{ textWrap: 'balance' }}
          >
            Explore the Microscopic World
          </h1>
          <p className="mt-4 max-w-[40ch] text-[15px] leading-relaxed text-slate-200/90 md:text-[17px]">
            Discover the diverse forms, structures, and impact of viruses.
          </p>
          <div className="mt-7">
            <button
              type="button"
              onClick={onBrowseAll}
              className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#22b8a8] px-6 py-2.5 text-[13px] font-bold tracking-[0.04em] text-[#062321] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#3ad2c3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:translate-y-0"
            >
              Browse All Viruses
            </button>
          </div>
        </div>

        <div className="relative h-[220px] w-full md:h-[260px]">
          <VirusVisual id="bacteriophage-t4" variant="hero" animate />
        </div>
      </div>
    </section>
  );
}
