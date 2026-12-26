import { ArrowRight, X } from 'lucide-react';
import { useEffect } from 'react';
import { VIRUS_SPECIMENS, type InsightItem, type VirusSpecimen } from '../data/viruses';
import { VirusVisual } from './VirusVisual';

interface InfoModalProps {
  item: InsightItem | null;
  onClose: () => void;
  onInspectSpecimen: (specimen: VirusSpecimen) => void;
  onFilterByTrait: (item: InsightItem) => void;
}

export function InfoModal({
  item,
  onClose,
  onInspectSpecimen,
  onFilterByTrait,
}: InfoModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  const matching = VIRUS_SPECIMENS.filter((v) => v.traits.includes(item.id));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="insight-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-panel-in relative max-h-[88vh] w-full max-w-[600px] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl subtle-scroll">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold capitalize text-[#158c80]">{item.group}</p>
            <h2
              id="insight-modal-title"
              className="mt-0.5 font-display text-2xl font-bold tracking-tight text-[#0f1f33]"
            >
              {item.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close topic details"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-[14.5px] leading-relaxed text-slate-600">{item.fullDescription}</p>

        <ul className="mt-4 space-y-2 border-y border-slate-100 py-4 text-[13.5px] text-slate-700">
          {item.mechanismPoints.map((pt) => (
            <li key={pt} className="flex items-start gap-2.5">
              <span
                className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#22b8a8]"
                aria-hidden="true"
              />
              <span>{pt}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-bold text-[#0f1f33]">
              Specimens demonstrating {item.title}
            </h3>
            <button
              type="button"
              onClick={() => {
                onFilterByTrait(item);
                onClose();
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#158c80] hover:underline"
            >
              <span>Filter catalog</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {matching.slice(0, 4).map((specimen) => (
              <button
                key={specimen.id}
                type="button"
                onClick={() => {
                  onClose();
                  onInspectSpecimen(specimen);
                }}
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-2 text-left transition-colors hover:border-[#22b8a8]"
              >
                <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-[#091829]">
                  <VirusVisual id={specimen.id} variant="card" animate={false} />
                </div>
                <div className="min-w-0">
                  <div className="truncate font-display text-[13px] font-bold text-[#0f1f33]">
                    {specimen.name}
                  </div>
                  <div className="truncate text-[11.5px] text-slate-500">
                    {specimen.subtitle}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
