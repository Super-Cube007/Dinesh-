import { Bookmark, Plus } from 'lucide-react';
import { formatCurrency, getTagStyle, type VirusSpecimen } from '../data/viruses';
import { VirusVisual } from './VirusVisual';

interface SpecimenCardProps {
  specimen: VirusSpecimen;
  selected?: boolean;
  saved: boolean;
  onInspect: (specimen: VirusSpecimen) => void;
  onToggleSave: (id: VirusSpecimen['id']) => void;
  onQuickAdd: (specimen: VirusSpecimen) => void;
  showPrice?: boolean;
}

export function SpecimenCard({
  specimen,
  selected = false,
  saved,
  onInspect,
  onToggleSave,
  onQuickAdd,
  showPrice = false,
}: SpecimenCardProps) {
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-xl bg-white transition-all duration-150 hover:-translate-y-0.5 ${
        selected
          ? 'ring-[1.5px] ring-[#22b8a8] shadow-[0_10px_28px_-14px_rgba(34,184,168,0.45)]'
          : 'border border-slate-200/90 shadow-[0_4px_16px_-10px_rgba(15,23,42,0.16)] hover:border-slate-300 hover:shadow-[0_12px_26px_-14px_rgba(15,23,42,0.24)]'
      }`}
    >
      {/* Visual viewport */}
      <button
        type="button"
        onClick={() => onInspect(specimen)}
        className={`relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br ${specimen.bgGradient} p-2 text-left focus-visible:outline-2 focus-visible:-outline-offset-2`}
        aria-label={`Inspect ${specimen.name}`}
      >
        <div className="h-full w-full overflow-hidden rounded-lg transition-transform duration-300 ease-out group-hover:scale-[1.035]">
          <VirusVisual id={specimen.id} variant="card" animate={false} />
        </div>

        {/* Bottom-right category label matching the reference card design */}
        <span
          className={`pointer-events-none absolute bottom-3.5 right-3.5 rounded-md px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.01em] shadow-sm ${getTagStyle(
            specimen.tagTone
          )}`}
        >
          {specimen.tagLabel}
        </span>
      </button>

      {/* Card copy */}
      <div className="flex flex-1 flex-col px-4 pb-4 pt-3.5">
        <div className="flex items-start justify-between gap-2">
          <button
            type="button"
            onClick={() => onInspect(specimen)}
            className="min-w-0 flex-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <h3 className="truncate font-display text-[15px] font-bold tracking-[0.01em] text-[#0f1f33] transition-colors group-hover:text-[#158c80]">
              {specimen.displayName}
            </h3>
            <p className="mt-0.5 text-[13px] font-medium text-slate-700">{specimen.subtitle}</p>
          </button>

          <button
            type="button"
            onClick={() => onToggleSave(specimen.id)}
            aria-label={saved ? `Remove ${specimen.name} from saved` : `Save ${specimen.name}`}
            aria-pressed={saved}
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
              saved
                ? 'bg-[#22b8a8]/12 text-[#169185]'
                : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
          </button>
        </div>

        <p className="mt-2 line-clamp-2 text-[12.5px] leading-[1.48] text-slate-500">
          {specimen.summary}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <div className="flex items-center gap-1.5 text-[12px] text-slate-500 tabular-nums">
            <span>{specimen.genomeCategory}</span>
            <span aria-hidden="true">·</span>
            <span>{specimen.sizeRange}</span>
          </div>

          <button
            type="button"
            onClick={() => onQuickAdd(specimen)}
            className="inline-flex shrink-0 items-center gap-1 rounded-md px-2.5 py-1 text-[12px] font-semibold text-[#0d2438] transition-colors hover:bg-[#edf3f7] hover:text-[#169185]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{showPrice ? `Add · ${formatCurrency(specimen.basePrice)}` : 'Add'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
