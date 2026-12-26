import { Bug, Crosshair, GitBranch, PawPrint, PersonStanding, Share2 } from 'lucide-react';
import {
  ABILITIES,
  EVOLUTION_STAGES,
  SPECIALIZATIONS,
  VIRUS_SPECIMENS,
  type EvolutionStage,
  type InsightItem,
  type TraitId,
  type VirusSpecimen,
} from '../data/viruses';

interface BottomInsightsProps {
  activeEvolutionId: string;
  onSelectEvolution: (id: string) => void;
  onSelectInsight: (item: InsightItem) => void;
  onPickSpecimen: (specimen: VirusSpecimen) => void;
}

function getInsightIcon(id: TraitId) {
  switch (id) {
    case 'target-cells':
      return Crosshair;
    case 'host-range':
      return PawPrint;
    case 'replication':
      return GitBranch;
    case 'infection':
      return Bug;
    case 'transmission':
      return Share2;
    case 'evasion':
      return PersonStanding;
  }
}

export function BottomInsights({
  activeEvolutionId,
  onSelectEvolution,
  onSelectInsight,
  onPickSpecimen,
}: BottomInsightsProps) {
  const activeStage: EvolutionStage =
    EVOLUTION_STAGES.find((s) => s.id === activeEvolutionId) ?? EVOLUTION_STAGES[0];
  const exampleViruses = activeStage.exampleIds
    .map((id) => VIRUS_SPECIMENS.find((v) => v.id === id))
    .filter((v): v is VirusSpecimen => Boolean(v));

  return (
    <section
      aria-label="Viral specializations, abilities, and evolution"
      className="mx-auto mt-10 max-w-[1280px] px-5 pb-12 lg:px-8"
    >
      <div className="rounded-2xl bg-[#f3f6f9] p-6 ring-1 ring-slate-200/70 md:p-7">
        <div className="grid grid-cols-1 gap-7 xl:grid-cols-[1fr_1fr_1.05fr] xl:gap-6">
          {/* Specializations */}
          <div>
            <h2 className="font-display text-[19px] font-bold tracking-tight text-[#0f1f33]">
              Specializations
            </h2>
            <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {SPECIALIZATIONS.map((item) => {
                const Icon = getInsightIcon(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectInsight(item)}
                    className="group flex flex-col items-start rounded-xl border border-slate-200/80 bg-white p-3.5 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[#22b8a8]/60 hover:shadow-[0_10px_22px_-16px_rgba(15,23,42,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#e8edf2] text-[#0d2438] transition-colors group-hover:bg-[#22b8a8]/15 group-hover:text-[#158c80]">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span className="mt-3 font-display text-[14px] font-bold text-[#0f1f33]">
                      {item.title}
                    </span>
                    <span className="mt-1 line-clamp-3 text-[12px] leading-[1.45] text-slate-500">
                      {item.shortDescription}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Abilities */}
          <div>
            <h2 className="font-display text-[19px] font-bold tracking-tight text-[#0f1f33]">
              Abilities
            </h2>
            <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {ABILITIES.map((item) => {
                const Icon = getInsightIcon(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectInsight(item)}
                    className="group flex flex-col items-start rounded-xl border border-slate-200/80 bg-white p-3.5 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[#22b8a8]/60 hover:shadow-[0_10px_22px_-16px_rgba(15,23,42,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#e8edf2] text-[#0d2438] transition-colors group-hover:bg-[#22b8a8]/15 group-hover:text-[#158c80]">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span className="mt-3 font-display text-[14px] font-bold text-[#0f1f33]">
                      {item.title}
                    </span>
                    <span className="mt-1 line-clamp-3 text-[12px] leading-[1.45] text-slate-500">
                      {item.shortDescription}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Evolution interactive timeline */}
          <div className="flex flex-col">
            <h2 className="font-display text-[19px] font-bold tracking-tight text-[#0f1f33]">
              Evolution
            </h2>
            <div className="mt-3.5 flex flex-1 flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5">
              {/* Timeline track & interactive stage nodes */}
              <div className="relative pt-1">
                <div
                  className="absolute left-[10%] right-[10%] top-[14px] h-[2px] bg-slate-200"
                  aria-hidden="true"
                />
                <div
                  role="tablist"
                  aria-label="Viral evolution stages"
                  className="relative grid grid-cols-4 gap-1"
                >
                  {EVOLUTION_STAGES.map((stage) => {
                    const active = stage.id === activeStage.id;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => onSelectEvolution(stage.id)}
                        className="group flex flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-4"
                      >
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all duration-150 ${
                            active
                              ? 'scale-110 border-[#22b8a8]/30 bg-[#22b8a8] shadow-[0_0_0_4px_rgba(34,184,168,0.16)]'
                              : 'border-white bg-slate-300 group-hover:bg-slate-400'
                          }`}
                        />
                        <span
                          className={`mt-2.5 text-[12px] font-semibold leading-tight transition-colors ${
                            active ? 'text-[#0f1f33]' : 'text-slate-500 group-hover:text-slate-800'
                          }`}
                        >
                          {stage.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active stage detail readout */}
              <div
                key={activeStage.id}
                className="animate-panel-in mt-4 border-t border-slate-100 pt-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[12px] font-medium text-[#158c80]">
                    {activeStage.eraLabel}
                  </span>
                  <div className="flex flex-wrap items-center gap-2 text-[12px] text-slate-500">
                    {exampleViruses.map((virus, idx) => (
                      <span key={virus.id} className="inline-flex items-center gap-2">
                        {idx > 0 && <span aria-hidden="true">·</span>}
                        <button
                          type="button"
                          onClick={() => onPickSpecimen(virus)}
                          className="font-medium text-slate-700 underline-offset-2 hover:text-[#158c80] hover:underline"
                        >
                          {virus.name}
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-600">
                  {activeStage.summary}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
