import { useEffect, useMemo, useState } from 'react';
import { AccountModal, type ResearcherProfile } from './components/AccountModal';
import { BottomInsights } from './components/BottomInsights';
import { CartDrawer, type CartItem, type CompletedOrder } from './components/CartDrawer';
import { Header, type NavTab } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { InfoModal } from './components/InfoModal';
import { SpecimenCard } from './components/SpecimenCard';
import { SpecimenModal } from './components/SpecimenModal';
import {
  ABILITIES,
  SPECIALIZATIONS,
  VIRUS_SPECIMENS,
  type InsightItem,
  type SpecimenFormatId,
  type TraitId,
  type VirusSpecimen,
  type VirusVisualId,
} from './data/viruses';
import { Bookmark, X } from 'lucide-react';

type CatalogFilter = 'all' | 'DNA' | 'RNA' | 'Retrovirus' | 'enveloped' | 'non-enveloped';
type SortOption = 'featured' | 'size-asc' | 'size-desc' | 'price-asc';

const STORAGE_KEYS = {
  saved: 'virostore_saved_v1',
  cart: 'virostore_cart_v1',
  orders: 'virostore_orders_v1',
  profile: 'virostore_profile_v1',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilter>('all');
  const [activeTraitFilter, setActiveTraitFilter] = useState<TraitId | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedCardId, setSelectedCardId] = useState<VirusVisualId>('bacteriophage-t4');
  const [activeEvolutionId, setActiveEvolutionId] = useState<string>('viral-origins');

  const [savedIds, setSavedIds] = useState<VirusVisualId[]>(() =>
    readJson<VirusVisualId[]>(STORAGE_KEYS.saved, [])
  );
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    readJson<CartItem[]>(STORAGE_KEYS.cart, [])
  );
  const [orders, setOrders] = useState<CompletedOrder[]>(() =>
    readJson<CompletedOrder[]>(STORAGE_KEYS.orders, [])
  );
  const [profile, setProfile] = useState<ResearcherProfile>(() =>
    readJson<ResearcherProfile>(STORAGE_KEYS.profile, {
      name: '',
      email: '',
      institution: '',
    })
  );

  const [inspectedSpecimen, setInspectedSpecimen] = useState<VirusSpecimen | null>(null);
  const [activeInsight, setActiveInsight] = useState<InsightItem | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedIds));
    } catch {
      // ignore storage quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cartItems));
    } catch {
      // ignore
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // ignore
    }
  }, [profile]);

  const showToast = (message: string) => {
    setToast(message);
  };

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const matchesSearch = (v: VirusSpecimen, q: string) => {
    const query = q.trim().toLowerCase();
    if (!query) return true;
    return (
      v.name.toLowerCase().includes(query) ||
      v.subtitle.toLowerCase().includes(query) ||
      v.tagLabel.toLowerCase().includes(query) ||
      v.summary.toLowerCase().includes(query) ||
      v.genomeCategory.toLowerCase().includes(query) ||
      v.family.toLowerCase().includes(query) ||
      v.shape.toLowerCase().includes(query)
    );
  };

  const searchResults = useMemo(
    () => VIRUS_SPECIMENS.filter((v) => matchesSearch(v, searchQuery)),
    [searchQuery]
  );

  const featuredSpecimens = useMemo(
    () => VIRUS_SPECIMENS.filter((v) => v.featured),
    []
  );

  const filteredCatalog = useMemo(() => {
    const base = VIRUS_SPECIMENS.filter((v) => {
      if (!matchesSearch(v, searchQuery)) return false;
      if (activeTraitFilter && !v.traits.includes(activeTraitFilter)) return false;
      switch (catalogFilter) {
        case 'DNA':
          return v.genomeCategory === 'DNA';
        case 'RNA':
          return v.genomeCategory === 'RNA';
        case 'Retrovirus':
          return v.genomeCategory === 'Retrovirus';
        case 'enveloped':
          return v.enveloped;
        case 'non-enveloped':
          return !v.enveloped;
        default:
          return true;
      }
    });

    const sorted = [...base];
    switch (sortBy) {
      case 'size-asc':
        sorted.sort((a, b) => a.sizeNm - b.sizeNm);
        break;
      case 'size-desc':
        sorted.sort((a, b) => b.sizeNm - a.sizeNm);
        break;
      case 'price-asc':
        sorted.sort((a, b) => a.basePrice - b.basePrice);
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }
    return sorted;
  }, [searchQuery, catalogFilter, activeTraitFilter, sortBy]);

  const savedSpecimens = useMemo(
    () => VIRUS_SPECIMENS.filter((v) => savedIds.includes(v.id)),
    [savedIds]
  );

  const activeTraitMeta = useMemo(() => {
    if (!activeTraitFilter) return null;
    return [...SPECIALIZATIONS, ...ABILITIES].find((t) => t.id === activeTraitFilter) ?? null;
  }, [activeTraitFilter]);

  const handleToggleSave = (id: VirusVisualId) => {
    const specimen = VIRUS_SPECIMENS.find((v) => v.id === id);
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        if (specimen) showToast(`Removed ${specimen.name} from Saved`);
        return prev.filter((item) => item !== id);
      } else {
        if (specimen) showToast(`Saved ${specimen.name}`);
        return [...prev, id];
      }
    });
  };

  const handleAddToCart = (
    specimen: VirusSpecimen,
    formatId: SpecimenFormatId = 'digital-atlas'
  ) => {
    setCartItems((prev) => {
      const idx = prev.findIndex(
        (item) => item.specimenId === specimen.id && item.formatId === formatId
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [...prev, { specimenId: specimen.id, formatId, quantity: 1 }];
    });
    showToast(`Added ${specimen.name} to Cart`);
  };

  const handleUpdateQty = (
    specimenId: VirusVisualId,
    formatId: SpecimenFormatId,
    delta: number
  ) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.specimenId === specimenId && item.formatId === formatId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (specimenId: VirusVisualId, formatId: SpecimenFormatId) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.specimenId === specimenId && item.formatId === formatId))
    );
  };

  const handleCompleteOrder = (order: CompletedOrder) => {
    setOrders((prev) => [order, ...prev]);
    setCartItems([]);
    showToast(`Order ${order.id} confirmed`);
  };

  const handleInspect = (specimen: VirusSpecimen) => {
    setSelectedCardId(specimen.id);
    setInspectedSpecimen(specimen);
  };

  const handleSelectTab = (tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filterButtons: Array<{ id: CatalogFilter; label: string }> = [
    { id: 'all', label: 'All Specimens' },
    { id: 'DNA', label: 'DNA' },
    { id: 'RNA', label: 'RNA' },
    { id: 'Retrovirus', label: 'Retrovirus' },
    { id: 'enveloped', label: 'Enveloped' },
    { id: 'non-enveloped', label: 'Non-enveloped' },
  ];

  return (
    <div className="min-h-screen bg-[#edf1f5] text-[#0f172a]">
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        searchQuery={searchQuery}
        onSearchChange={(q) => setSearchQuery(q)}
        searchResults={searchResults}
        onPickSpecimen={handleInspect}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />

      {/* Primary white content surface matching the ViroStore reference */}
      <main className="mx-auto max-w-[1280px] px-5 pt-4 lg:px-8">
        <div className="rounded-b-2xl rounded-t-none bg-transparent md:rounded-2xl md:bg-white md:px-10 md:pb-10 md:pt-5 md:shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
          {/* Breadcrumb label matching "Home" above the hero */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[13.5px] font-medium text-slate-600">
              {activeTab === 'home'
                ? 'Home'
                : activeTab === 'categories'
                  ? 'Categories'
                  : 'Saved'}
              {searchQuery.trim() && activeTab !== 'home' && (
                <span className="text-slate-400"> · Search: “{searchQuery.trim()}”</span>
              )}
            </p>
            {activeTab !== 'home' && (
              <button
                type="button"
                onClick={() => {
                  setActiveTab('home');
                  setSearchQuery('');
                  setCatalogFilter('all');
                  setActiveTraitFilter(null);
                }}
                className="text-xs font-medium text-slate-500 hover:text-[#158c80]"
              >
                Back to Home
              </button>
            )}
          </div>

          {activeTab === 'home' && (
            <>
              <HeroBanner
                onBrowseAll={() => {
                  setActiveTraitFilter(null);
                  setCatalogFilter('all');
                  setActiveTab('categories');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />

              {/* Featured Virus Specimens */}
              <section aria-labelledby="featured-heading" className="mt-8">
                <div className="mb-4 flex items-end justify-between gap-4">
                  <h2
                    id="featured-heading"
                    className="font-display text-[22px] font-bold tracking-tight text-[#0f1f33]"
                  >
                    Featured Virus Specimens
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('categories')}
                    className="whitespace-nowrap text-[13px] font-semibold text-[#158c80] hover:underline"
                  >
                    View all {VIRUS_SPECIMENS.length}
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {featuredSpecimens.map((specimen) => (
                    <SpecimenCard
                      key={specimen.id}
                      specimen={specimen}
                      selected={selectedCardId === specimen.id}
                      saved={savedIds.includes(specimen.id)}
                      onInspect={handleInspect}
                      onToggleSave={handleToggleSave}
                      onQuickAdd={(s) => handleAddToCart(s)}
                    />
                  ))}
                </div>
              </section>
            </>
          )}

          {activeTab === 'categories' && (
            <section aria-labelledby="categories-heading" className="animate-panel-in">
              <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 md:flex-row md:items-end">
                <div>
                  <h1
                    id="categories-heading"
                    className="font-display text-2xl font-bold tracking-tight text-[#0f1f33]"
                  >
                    Specimen Catalog
                  </h1>
                  <p className="mt-1 text-sm text-slate-500">
                    Filter by genome structure, lipid envelope, or biological specialization.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <label htmlFor="sort-select" className="text-xs font-medium text-slate-500">
                    Sort
                  </label>
                  <select
                    id="sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 focus:border-[#22b8a8] focus:outline-none"
                  >
                    <option value="featured">Featured first</option>
                    <option value="size-asc">Size: smallest first</option>
                    <option value="size-desc">Size: largest first</option>
                    <option value="price-asc">Price: low to high</option>
                  </select>
                </div>
              </div>

              {/* Filter controls */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#f1f5f9] p-1">
                  {filterButtons.map((btn) => {
                    const active = catalogFilter === btn.id;
                    return (
                      <button
                        key={btn.id}
                        type="button"
                        onClick={() => setCatalogFilter(btn.id)}
                        className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'bg-white text-[#0f1f33] shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {btn.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2.5">
                  {activeTraitMeta && (
                    <button
                      type="button"
                      onClick={() => setActiveTraitFilter(null)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#22b8a8]/12 px-2.5 py-1 text-xs font-semibold text-[#158c80] hover:bg-[#22b8a8]/20"
                    >
                      <span>Trait: {activeTraitMeta.title}</span>
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {filteredCatalog.length}{' '}
                    {filteredCatalog.length === 1 ? 'specimen' : 'specimens'}
                  </span>
                </div>
              </div>

              {filteredCatalog.length === 0 ? (
                <div className="my-12 rounded-2xl border border-dashed border-slate-200 py-14 text-center">
                  <p className="font-display text-base font-bold text-[#0f1f33]">
                    No matching specimens found
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Try clearing your search query or switching genome filters.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setCatalogFilter('all');
                      setActiveTraitFilter(null);
                    }}
                    className="mt-4 rounded-xl bg-[#0d2438] px-4 py-2 text-xs font-semibold text-white hover:bg-[#163653]"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredCatalog.map((specimen) => (
                    <SpecimenCard
                      key={specimen.id}
                      specimen={specimen}
                      selected={selectedCardId === specimen.id}
                      saved={savedIds.includes(specimen.id)}
                      onInspect={handleInspect}
                      onToggleSave={handleToggleSave}
                      onQuickAdd={(s) => handleAddToCart(s)}
                      showPrice
                    />
                  ))}
                </div>
              )}
            </section>
          )}

          {activeTab === 'saved' && (
            <section aria-labelledby="saved-heading" className="animate-panel-in">
              <div className="flex items-end justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <h1
                    id="saved-heading"
                    className="font-display text-2xl font-bold tracking-tight text-[#0f1f33]"
                  >
                    Saved Specimens
                  </h1>
                  <p className="mt-1 text-sm text-slate-500">
                    Your bookmarked specimens stored locally in this browser.
                  </p>
                </div>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {savedSpecimens.length} saved
                </span>
              </div>

              {savedSpecimens.length === 0 ? (
                <div className="my-12 rounded-2xl border border-dashed border-slate-200 py-14 text-center">
                  <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                    <Bookmark className="h-5 w-5" />
                  </span>
                  <p className="mt-3 font-display text-base font-bold text-[#0f1f33]">
                    No saved specimens yet
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Click the bookmark icon on any virus card to save it here for quick reference.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('categories')}
                    className="mt-4 rounded-xl bg-[#22b8a8] px-4 py-2 text-xs font-bold text-[#052422] hover:bg-[#3ad2c3]"
                  >
                    Browse Specimens
                  </button>
                </div>
              ) : (
                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {savedSpecimens.map((specimen) => (
                    <SpecimenCard
                      key={specimen.id}
                      specimen={specimen}
                      selected={selectedCardId === specimen.id}
                      saved
                      onInspect={handleInspect}
                      onToggleSave={handleToggleSave}
                      onQuickAdd={(s) => handleAddToCart(s)}
                      showPrice
                    />
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      </main>

      {/* Bottom Specializations / Abilities / Evolution trio band */}
      <BottomInsights
        activeEvolutionId={activeEvolutionId}
        onSelectEvolution={setActiveEvolutionId}
        onSelectInsight={(item) => setActiveInsight(item)}
        onPickSpecimen={handleInspect}
      />

      {/* Quiet footer */}
      <footer className="mx-auto max-w-[1280px] px-5 pb-8 text-center text-xs text-slate-500 lg:px-8">
        ViroStore educational specimen archive · Scientific reference models and layered microscopy previews
      </footer>

      {/* Interactive modals & drawers */}
      <SpecimenModal
        specimen={inspectedSpecimen}
        saved={inspectedSpecimen ? savedIds.includes(inspectedSpecimen.id) : false}
        onClose={() => setInspectedSpecimen(null)}
        onToggleSave={handleToggleSave}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        defaultName={profile.name}
        defaultEmail={profile.email}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onCompleteOrder={handleCompleteOrder}
      />

      <AccountModal
        open={accountOpen}
        profile={profile}
        savedCount={savedIds.length}
        orders={orders}
        onClose={() => setAccountOpen(false)}
        onSaveProfile={(next) => {
          setProfile(next);
          showToast('Profile saved');
        }}
        onClearHistory={() => {
          setOrders([]);
          showToast('Order history cleared');
        }}
        onGoToSaved={() => handleSelectTab('saved')}
      />

      <InfoModal
        item={activeInsight}
        onClose={() => setActiveInsight(null)}
        onInspectSpecimen={handleInspect}
        onFilterByTrait={(item) => {
          setActiveTraitFilter(item.id);
          setCatalogFilter('all');
          handleSelectTab('categories');
        }}
      />

      {/* Subtle transient feedback toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-panel-in fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#0d2438] px-4 py-2 text-xs font-semibold text-white shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
