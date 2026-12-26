import { Bookmark, Package, User, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { formatCurrency } from '../data/viruses';
import type { CompletedOrder } from './CartDrawer';

export interface ResearcherProfile {
  name: string;
  email: string;
  institution: string;
}

interface AccountModalProps {
  open: boolean;
  profile: ResearcherProfile;
  savedCount: number;
  orders: CompletedOrder[];
  onClose: () => void;
  onSaveProfile: (profile: ResearcherProfile) => void;
  onClearHistory: () => void;
  onGoToSaved: () => void;
}

export function AccountModal({
  open,
  profile,
  savedCount,
  orders,
  onClose,
  onSaveProfile,
  onClearHistory,
  onGoToSaved,
}: AccountModalProps) {
  const [draft, setDraft] = useState<ResearcherProfile>(profile);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setDraft(profile);
    setSavedNotice(false);
  }, [profile, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      name: draft.name.trim() || 'Guest Researcher',
      email: draft.email.trim(),
      institution: draft.institution.trim(),
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-panel-in relative max-h-[88vh] w-full max-w-[540px] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl subtle-scroll">
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#edf2f7] text-[#0d2438]">
              <User className="h-5 w-5" />
            </span>
            <div>
              <h2
                id="account-modal-title"
                className="font-display text-lg font-bold text-[#0f1f33]"
              >
                Researcher Account
              </h2>
              <p className="text-xs text-slate-500">Preferences and history saved on this device</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close account modal"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Quick stats */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToSaved();
            }}
            className="flex items-center gap-3 rounded-xl border border-slate-200 p-3.5 text-left transition-colors hover:border-[#22b8a8]"
          >
            <Bookmark className="h-4 w-4 text-[#158c80]" />
            <div>
              <div className="font-mono text-base font-bold text-[#0f1f33] tabular-nums">
                {savedCount}
              </div>
              <div className="text-xs text-slate-500">Saved specimens</div>
            </div>
          </button>
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-3.5">
            <Package className="h-4 w-4 text-slate-600" />
            <div>
              <div className="font-mono text-base font-bold text-[#0f1f33] tabular-nums">
                {orders.length}
              </div>
              <div className="text-xs text-slate-500">Orders placed</div>
            </div>
          </div>
        </div>

        {/* Profile form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          <div>
            <label htmlFor="acc-name" className="block text-xs font-semibold text-slate-700">
              Display name
            </label>
            <input
              id="acc-name"
              type="text"
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              placeholder="Dr. Maya Lin"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-[#22b8a8] focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label htmlFor="acc-email" className="block text-xs font-semibold text-slate-700">
                Email
              </label>
              <input
                id="acc-email"
                type="email"
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                placeholder="maya@lab.org"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-[#22b8a8] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="acc-inst" className="block text-xs font-semibold text-slate-700">
                Institution
              </label>
              <input
                id="acc-inst"
                type="text"
                value={draft.institution}
                onChange={(e) => setDraft({ ...draft, institution: e.target.value })}
                placeholder="Virology Lab"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-[#22b8a8] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-medium text-[#158c80]">
              {savedNotice ? 'Profile updated' : ''}
            </span>
            <button
              type="submit"
              className="rounded-xl bg-[#0d2438] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#163653]"
            >
              Save Profile
            </button>
          </div>
        </form>

        {/* Order history */}
        <div className="mt-6 border-t border-slate-100 pt-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-[#0f1f33]">Order History</h3>
            {orders.length > 0 && (
              <button
                type="button"
                onClick={onClearHistory}
                className="text-xs font-medium text-slate-500 hover:text-rose-600"
              >
                Clear history
              </button>
            )}
          </div>

          {orders.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">No specimen orders placed yet.</p>
          ) : (
            <ul className="mt-3 divide-y divide-slate-100 text-sm">
              {orders.map((order) => (
                <li key={order.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div>
                    <div className="font-mono text-xs font-semibold text-slate-900">
                      {order.id} · {order.date}
                    </div>
                    <div className="text-xs text-slate-500">
                      {order.itemCount} {order.itemCount === 1 ? 'item' : 'items'}
                    </div>
                  </div>
                  <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                    {formatCurrency(order.total)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
