import { Search, ShoppingCart, User, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { VirusSpecimen } from '../data/viruses';

export type NavTab = 'home' | 'categories' | 'saved';

interface HeaderProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  searchResults: VirusSpecimen[];
  onPickSpecimen: (specimen: VirusSpecimen) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAccount: () => void;
}

export function Header({
  activeTab,
  onSelectTab,
  searchQuery,
  onSearchChange,
  searchResults,
  onPickSpecimen,
  cartCount,
  onOpenCart,
  onOpenAccount,
}: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const navItems: Array<{ id: NavTab; label: string }> = [
    { id: 'home', label: 'Home' },
    { id: 'categories', label: 'Categories' },
    { id: 'saved', label: 'Saved' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-3.5 md:flex-nowrap md:gap-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => {
            onSelectTab('home');
            onSearchChange('');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <circle cx="18" cy="18" r="9" fill="#0d2b3e" />
            <circle cx="15" cy="15" r="2" fill="#28c7b7" />
            <circle cx="21" cy="16" r="1.5" fill="#28c7b7" />
            <circle cx="18" cy="21.5" r="1.8" fill="#5eead4" />
            <path
              d="M18 3v6M18 27v6M3 18h6M27 18h6M7.4 7.4l4.2 4.2M24.4 24.4l4.2 4.2M28.6 7.4l-4.2 4.2M11.6 24.4l-4.2 4.2"
              stroke="#0d2b3e"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="18" cy="3" r="2.2" fill="#1aa89c" />
            <circle cx="18" cy="33" r="2.2" fill="#1aa89c" />
            <circle cx="3" cy="18" r="2.2" fill="#1aa89c" />
            <circle cx="33" cy="18" r="2.2" fill="#1aa89c" />
            <circle cx="7.4" cy="7.4" r="1.9" fill="#0d2b3e" />
            <circle cx="28.6" cy="28.6" r="1.9" fill="#0d2b3e" />
            <circle cx="28.6" cy="7.4" r="1.9" fill="#0d2b3e" />
            <circle cx="7.4" cy="28.6" r="1.9" fill="#0d2b3e" />
          </svg>
          <span className="font-display text-[19px] font-bold tracking-tight text-[#0d2438]">
            ViroStore
          </span>
        </button>

        {/* Search input */}
        <div
          ref={searchBoxRef}
          className="relative order-3 w-full md:order-2 md:max-w-[390px] md:flex-1"
        >
          <label htmlFor="viro-search" className="sr-only">
            Search viruses
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="viro-search"
            type="search"
            value={searchQuery}
            onFocus={() => setSearchOpen(true)}
            onChange={(e) => {
              onSearchChange(e.target.value);
              setSearchOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setSearchOpen(false);
              } else if (e.key === 'Enter' && searchResults.length > 0) {
                onSelectTab('categories');
                setSearchOpen(false);
              }
            }}
            placeholder="Search viruses..."
            className="w-full rounded-full border border-transparent bg-[#edf1f5] py-2 pl-10 pr-9 text-sm text-slate-800 placeholder:text-slate-500 transition-colors focus:border-[#22b8a8]/60 focus:bg-white focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}

          {searchOpen && searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
              {searchResults.length === 0 ? (
                <div className="px-4 py-4 text-sm text-slate-500">
                  No specimens match “{searchQuery}”.
                </div>
              ) : (
                <ul className="max-h-72 overflow-y-auto divide-y divide-slate-100 subtle-scroll">
                  {searchResults.slice(0, 6).map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onPickSpecimen(item);
                          setSearchOpen(false);
                        }}
                        className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors hover:bg-slate-50"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-slate-900">
                            {item.name}
                          </div>
                          <div className="truncate text-xs text-slate-500">
                            {item.subtitle} · {item.genomeCategory}
                          </div>
                        </div>
                        <span className="shrink-0 font-mono text-xs font-medium text-slate-600 tabular-nums">
                          {item.sizeRange}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Navigation + actions */}
        <div className="order-2 flex shrink-0 items-center gap-4 md:order-3 lg:gap-7">
          <nav aria-label="Primary navigation" className="flex items-center gap-4 lg:gap-6">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`relative whitespace-nowrap shrink-0 py-1.5 text-sm font-medium transition-colors ${
                    active ? 'text-[#189c8e]' : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#22b8a8] transition-opacity duration-150 ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          <div className="hidden h-5 w-px bg-slate-200 sm:block" aria-hidden="true" />

          <div className="flex items-center gap-3 lg:gap-5">
            <button
              type="button"
              onClick={onOpenAccount}
              className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg py-1.5 text-sm font-medium text-slate-700 transition-colors hover:text-slate-950"
            >
              <User className="h-[18px] w-[18px] text-slate-700" aria-hidden="true" />
              <span className="hidden sm:inline">Account</span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg py-1.5 text-sm font-medium text-slate-700 transition-colors hover:text-slate-950"
              aria-label={`Open cart, ${cartCount} items`}
            >
              <ShoppingCart className="h-[18px] w-[18px] text-slate-700" aria-hidden="true" />
              <span className="hidden sm:inline">Cart</span>
              <span className="inline-flex min-w-[20px] items-center justify-center rounded-md bg-[#0d2438] px-1.5 py-0.5 font-mono text-[11px] font-semibold leading-none text-white tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
