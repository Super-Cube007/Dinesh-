import { Bookmark, Check, Pause, Play, ShoppingCart, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  SPECIMEN_FORMATS,
  formatCurrency,
  getSpecimenPrice,
  getTagStyle,
  type SpecimenFormatId,
  type VirusSpecimen,
} from '../data/viruses';
import { VirusVisual, type LayerVisibility } from './VirusVisual';

interface SpecimenModalProps {
  specimen: VirusSpecimen | null;
  saved: boolean;
  onClose: () => void;
  onToggleSave: (id: VirusSpecimen['id']) => void;
  onAddToCart: (specimen: VirusSpecimen, formatId: SpecimenFormatId) => void;
}

export function SpecimenModal({
  specimen,
  saved,
  onClose,
  onToggleSave,
  onAddToCart,
}: SpecimenModalProps) {
  const [formatId, setFormatId] = useState<SpecimenFormatId>('digital-atlas');
  const [isPlaying, setIsPlaying] = useState(true);
  const [justAdded, setJustAdded] = useState(false);
  const [layers, setLayers] = useState<LayerVisibility>({
    shell: true,
    spikes: true,
    genome: true,
  });

  useEffect(() => {
    setFormatId('digital-atlas');
    setIsPlaying(true);
    setJustAdded(false);
    setLayers({ shell: true, spikes: true, genome: true });
  }, [specimen?.id]);

  useEffect(() => {
    if (!specimen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [specimen, onClose]);

  if (!specimen) return null;

  const price = getSpecimenPrice(specimen, formatId);

  const handleAdd = () => {
    onAddToCart(specimen, formatId);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const toggleLayer = (key: keyof LayerVisibility) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const specs: Array<{ label: string; value: string }> = [
    { label: 'Genome', value: specimen.genomeDetail },
    { label: 'Dimensions', value: specimen.sizeRange },
    { label: 'Morphology', value: specimen.shape },
    { label: 'Family', value: specimen.family },
    { label: 'Envelope', value: specimen.enveloped ? 'Lipid bilayer' : 'Non-enveloped' },
    { label: 'Biosafety Level', value: specimen.biosafetyLevel },
    { label: 'Primary Host', value: specimen.host },
    { label: 'Identified', value: String(specimen.discoveredYear) },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="specimen-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-panel-in relative flex max-h-[92vh] w-full max-w-[960px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl md:grid md:grid-cols-[1.08fr_1fr]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close specimen details"
          className="absolute right-3.5 top-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm ring-1 ring-slate-200 transition-colors hover:bg-slate-100 hover:text-slate-950"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left: Interactive microscopy viewer */}
        <div
          className={`relative flex flex-col justify-between bg-gradient-to-br ${specimen.bgGradient} p-5 text-white`}
        >
          <div className="flex items-center justify-between gap-3 pr-10 md:pr-0">
            <span
              className={`rounded-md px-2.5 py-0.5 text-[11px] font-semibold ${getTagStyle(
                specimen.tagTone
              )}`}
            >
              {specimen.tagLabel}
            </span>

            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/20"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{isPlaying ? 'Pause' : 'Animate'}</span>
            </button>
          </div>

          <div className="relative my-4 aspect-[4/3] w-full overflow-hidden rounded-xl ring-1 ring-white/10">
            <VirusVisual
              id={specimen.id}
              variant="modal"
              animate={isPlaying}
              layers={layers}
            />
          </div>

          {/* Layer inspection controls */}
          <div>
            <p className="mb-2 text-[11px] font-medium text-slate-300">Inspect structural layers</p>
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { key: 'shell', label: specimen.enveloped ? 'Envelope' : 'Capsid' },
                  { key: 'spikes', label: 'Surface Proteins' },
                  { key: 'genome', label: 'Genetic Core' },
                ] as Array<{ key: keyof LayerVisibility; label: string }>
              ).map((layer) => {
                const active = layers[layer.key];
                return (
                  <button
                    key={layer.key}
                    type="button"
                    onClick={() => toggleLayer(layer.key)}
                    aria-pressed={active}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#22b8a8] text-[#052422]'
                        : 'bg-white/10 text-slate-200 hover:bg-white/20'
                    }`}
                  >
                    {layer.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Scientific details + purchase controls */}
        <div className="subtle-scroll flex flex-col overflow-y-auto p-6">
          <div className="pr-8">
            <h2
              id="specimen-modal-title"
              className="font-display text-2xl font-bold tracking-tight text-[#0f1f33]"
            >
              {specimen.name}
            </h2>
            <p className="mt-0.5 text-sm font-medium text-[#158c80]">
              {specimen.subtitle} · {specimen.family}
            </p>
          </div>

          <p className="mt-3.5 text-[14px] leading-relaxed text-slate-600">{specimen.overview}</p>

          {/* Key structural features */}
          <ul className="mt-4 space-y-1.5 text-[13px] text-slate-700">
            {specimen.keyFeatures.map((feat) => (
              <li key={feat} className="flex items-start gap-2">
                <span
                  className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#22b8a8]"
                  aria-hidden="true"
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          {/* Specifications table */}
          <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 border-y border-slate-100 py-4 text-[12.5px]">
            {specs.map((row) => (
              <div key={row.label}>
                <dt className="text-slate-500">{row.label}</dt>
                <dd className="font-medium text-slate-900 tabular-nums">{row.value}</dd>
              </div>
            ))}
          </dl>

          {/* Format selector */}
          <div className="mt-4">
            <p className="text-xs font-semibold text-slate-700">Select edition</p>
            <div className="mt-2 space-y-2">
              {SPECIMEN_FORMATS.map((fmt) => {
                const active = fmt.id === formatId;
                const fmtPrice = getSpecimenPrice(specimen, fmt.id);
                return (
                  <button
                    key={fmt.id}
                    type="button"
                    onClick={() => setFormatId(fmt.id)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                      active
                        ? 'border-[#22b8a8] bg-[#22b8a8]/6'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold text-slate-900">{fmt.label}</div>
                      <div className="text-[11.5px] text-slate-500">{fmt.description}</div>
                    </div>
                    <span className="shrink-0 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                      {formatCurrency(fmtPrice)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-5 flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleAdd}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0d2438] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#163653]"
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4 text-[#4ee1d2]" />
                  <span>Added to Cart</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="h-4 w-4" />
                  <span>Add to Cart · {formatCurrency(price)}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(specimen.id)}
              aria-pressed={saved}
              aria-label={saved ? 'Remove from saved' : 'Save specimen'}
              className={`flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl border transition-colors ${
                saved
                  ? 'border-[#22b8a8] bg-[#22b8a8]/10 text-[#158c80]'
                  : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
