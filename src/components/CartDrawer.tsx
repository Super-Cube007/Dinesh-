import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import {
  SPECIMEN_FORMATS,
  formatCurrency,
  getSpecimenPrice,
  VIRUS_SPECIMENS,
  type SpecimenFormatId,
  type VirusVisualId,
} from '../data/viruses';
import { VirusVisual } from './VirusVisual';

export interface CartItem {
  specimenId: VirusVisualId;
  formatId: SpecimenFormatId;
  quantity: number;
}

export interface CompletedOrder {
  id: string;
  date: string;
  customerName: string;
  email: string;
  total: number;
  itemCount: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  defaultName: string;
  defaultEmail: string;
  onClose: () => void;
  onUpdateQty: (specimenId: VirusVisualId, formatId: SpecimenFormatId, delta: number) => void;
  onRemoveItem: (specimenId: VirusVisualId, formatId: SpecimenFormatId) => void;
  onCompleteOrder: (order: CompletedOrder) => void;
}

export function CartDrawer({
  open,
  items,
  defaultName,
  defaultEmail,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCompleteOrder,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [customerName, setCustomerName] = useState(defaultName);
  const [email, setEmail] = useState(defaultEmail);
  const [institution, setInstitution] = useState('');
  const [lastOrder, setLastOrder] = useState<CompletedOrder | null>(null);

  useEffect(() => {
    if (open) {
      setCustomerName(defaultName);
      setEmail(defaultEmail);
      if (items.length > 0 && step === 'confirmed') {
        setStep('cart');
      }
    }
  }, [open, defaultName, defaultEmail, items.length, step]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const enriched = items
    .map((item) => {
      const specimen = VIRUS_SPECIMENS.find((v) => v.id === item.specimenId);
      const format = SPECIMEN_FORMATS.find((f) => f.id === item.formatId);
      if (!specimen || !format) return null;
      const unitPrice = getSpecimenPrice(specimen, item.formatId);
      return { ...item, specimen, format, unitPrice, lineTotal: unitPrice * item.quantity };
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const subtotal = enriched.reduce((sum, e) => sum + e.lineTotal, 0);
  const totalCount = enriched.reduce((sum, e) => sum + e.quantity, 0);
  const academicDiscount = subtotal >= 75 ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - academicDiscount;

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const order: CompletedOrder = {
      id: `VS-${Math.floor(10000 + Math.random() * 89999)}`,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      customerName: customerName.trim() || 'Guest Researcher',
      email: email.trim() || 'researcher@example.edu',
      total,
      itemCount: totalCount,
    };
    setLastOrder(order);
    onCompleteOrder(order);
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-panel-in flex h-full w-full max-w-[440px] flex-col bg-white shadow-2xl">
        {/* Drawer header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-2">
            <h2 className="font-display text-lg font-bold text-[#0f1f33]">
              {step === 'cart'
                ? 'Specimen Cart'
                : step === 'checkout'
                  ? 'Order Details'
                  : 'Order Confirmed'}
            </h2>
            {step === 'cart' && totalCount > 0 && (
              <span className="font-mono text-xs text-slate-500 tabular-nums">({totalCount})</span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer body */}
        <div className="subtle-scroll flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && lastOrder ? (
            <div className="flex flex-col items-center py-10 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#22b8a8]/15 text-[#158c80]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#0f1f33]">
                Specimen order recorded
              </h3>
              <p className="mt-2 max-w-[30ch] text-sm text-slate-600">
                Reference <span className="font-mono font-semibold text-slate-900">{lastOrder.id}</span>{' '}
                is saved to your Account history.
              </p>

              <dl className="mt-6 w-full space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate-500">Recipient</dt>
                  <dd className="font-medium text-slate-900">{lastOrder.customerName}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Email</dt>
                  <dd className="font-medium text-slate-900">{lastOrder.email}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Items</dt>
                  <dd className="font-mono font-medium text-slate-900 tabular-nums">
                    {lastOrder.itemCount}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-2">
                  <dt className="font-semibold text-slate-700">Total</dt>
                  <dd className="font-mono font-bold text-slate-900 tabular-nums">
                    {formatCurrency(lastOrder.total)}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => {
                  setStep('cart');
                  onClose();
                }}
                className="mt-6 w-full rounded-xl bg-[#0d2438] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#163653]"
              >
                Continue Exploring
              </button>
            </div>
          ) : enriched.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <ShoppingBag className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-[#0f1f33]">
                Your cart is empty
              </h3>
              <p className="mt-1.5 max-w-[26ch] text-sm text-slate-500">
                Select any virus specimen to add digital atlases, lab models, or print packs.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
              >
                Browse Catalog
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form id="viro-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div>
                <label htmlFor="checkout-name" className="block text-xs font-semibold text-slate-700">
                  Full name
                </label>
                <input
                  id="checkout-name"
                  required
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Dr. Elena Park"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#22b8a8] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-email" className="block text-xs font-semibold text-slate-700">
                  Email address
                </label>
                <input
                  id="checkout-email"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="elena.park@university.edu"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#22b8a8] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-institution"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Institution or lab (optional)
                </label>
                <input
                  id="checkout-institution"
                  type="text"
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  placeholder="Department of Microbiology"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#22b8a8] focus:outline-none"
                />
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
                Simulated educational storefront checkout — no real payment is collected. Orders
                are stored locally inside your browser Account panel.
              </div>
            </form>
          ) : (
            <ul className="divide-y divide-slate-100">
              {enriched.map((entry) => (
                <li
                  key={`${entry.specimenId}-${entry.formatId}`}
                  className="flex gap-3.5 py-4 first:pt-0"
                >
                  <div className="h-[68px] w-[96px] shrink-0 overflow-hidden rounded-lg bg-[#091829]">
                    <VirusVisual id={entry.specimen.id} variant="card" animate={false} />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate font-display text-sm font-bold text-[#0f1f33]">
                          {entry.specimen.name}
                        </h3>
                        <p className="text-xs text-slate-500">{entry.format.label}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(entry.specimenId, entry.formatId)}
                        aria-label={`Remove ${entry.specimen.name}`}
                        className="rounded p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="inline-flex items-center rounded-lg border border-slate-200">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.specimenId, entry.formatId, -1)}
                          aria-label="Decrease quantity"
                          className="flex h-7 w-7 items-center justify-center text-slate-600 hover:bg-slate-50"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-7 text-center font-mono text-xs font-semibold text-slate-900 tabular-nums">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(entry.specimenId, entry.formatId, 1)}
                          aria-label="Increase quantity"
                          className="flex h-7 w-7 items-center justify-center text-slate-600 hover:bg-slate-50"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                        {formatCurrency(entry.lineTotal)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer summary */}
        {enriched.length > 0 && step !== 'confirmed' && (
          <div className="border-t border-slate-200 bg-slate-50/70 px-6 py-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">{formatCurrency(subtotal)}</span>
              </div>
              {academicDiscount > 0 ? (
                <div className="flex justify-between text-[#158c80]">
                  <span>Academic bundle savings (10%)</span>
                  <span className="font-mono tabular-nums">-{formatCurrency(academicDiscount)}</span>
                </div>
              ) : (
                <p className="text-xs text-slate-500">
                  Add {formatCurrency(75 - subtotal)} more for automatic 10% bundle savings.
                </p>
              )}
              <div className="flex justify-between border-t border-slate-200 pt-2 font-bold text-[#0f1f33]">
                <span>Total</span>
                <span className="font-mono tabular-nums">{formatCurrency(total)}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-4 w-full rounded-xl bg-[#22b8a8] px-4 py-3 text-sm font-bold text-[#052422] transition-colors hover:bg-[#3ad2c3]"
              >
                Proceed to Checkout
              </button>
            ) : (
              <div className="mt-4 flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="viro-checkout-form"
                  className="flex-1 rounded-xl bg-[#0d2438] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#163653]"
                >
                  Place Order · {formatCurrency(total)}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
