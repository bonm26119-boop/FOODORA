import React, { useEffect, useRef } from 'react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { formatETB } from '../../utils/formatters';

export default function CartPanel({
  isOpen,
  onClose,
  returnFocusRef,
  items,
  maxQuantity,
  subtotal,
  deliveryFeeBreakdown,
  deliveryFees,
  total,
  hasCityRestaurants,
  onIncrease,
  onDecrease,
  onRemove,
}) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      closeButtonRef.current?.focus();
      return;
    }

    if (wasOpenRef.current) {
      returnFocusRef.current?.focus();
      wasOpenRef.current = false;
    }
  }, [isOpen, returnFocusRef]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusableElements = dialogRef.current?.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusableElements?.length) {
        event.preventDefault();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const focusIsOutside = !dialogRef.current.contains(document.activeElement);

      if (event.shiftKey && (document.activeElement === firstElement || focusIsOutside)) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === lastElement || focusIsOutside)
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-panel-title"
      aria-describedby="cart-panel-notice"
      className="fixed inset-0 z-50"
    >
      <button
        type="button"
        aria-label="Close cart"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-charcoal/55"
      />

      <aside className="absolute inset-y-0 right-0 flex h-full w-full max-w-md flex-col bg-injera shadow-elevated">
        <header className="flex items-center justify-between gap-4 border-b border-charcoal/10 px-4 py-4 sm:px-6">
          <div>
            <h2 id="cart-panel-title" className="font-display text-xl font-bold text-forest">
              Sample Cart
            </h2>
            <p className="text-xs text-charcoal/65">
              {items.reduce((count, item) => count + item.quantity, 0)} items
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="rounded-xl border border-charcoal/15 bg-white p-2 text-charcoal hover:text-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-spice"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
          {!hasCityRestaurants && items.length > 0 && (
            <p role="status" className="rounded-xl bg-spice/10 px-3 py-2 text-sm text-charcoal">
              These sample dishes are from Addis Ababa
            </p>
          )}

          {items.length === 0 ? (
            <p className="py-8 text-center text-sm text-charcoal/70">Your cart is empty.</p>
          ) : (
            items.map(({ dish, restaurant, quantity }) => (
              <article
                key={dish.id}
                className="rounded-2xl border border-charcoal/10 bg-white p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-forest">{dish.name}</h3>
                    <p className="mt-0.5 text-xs text-charcoal/65">{restaurant.name}</p>
                    <p className="mt-1 text-sm font-semibold text-charcoal">
                      {formatETB(dish.price)} each
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(dish.id)}
                    aria-label={`Remove ${dish.name} from cart`}
                    className="rounded-lg p-2 text-charcoal/60 hover:bg-injera hover:text-spice focus:outline-none focus-visible:ring-2 focus-visible:ring-spice"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-3 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onDecrease(dish.id)}
                    aria-label={`Decrease ${dish.name} quantity`}
                    className="rounded-lg border border-charcoal/15 p-2 text-charcoal hover:bg-injera focus:outline-none focus-visible:ring-2 focus-visible:ring-spice"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span aria-live="polite" className="min-w-6 text-center font-semibold">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onIncrease(dish.id)}
                    disabled={quantity >= maxQuantity}
                    aria-label={`Increase ${dish.name} quantity`}
                    className="rounded-lg border border-charcoal/15 p-2 text-charcoal hover:bg-injera disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-spice"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))
          )}
        </div>

        <footer className="shrink-0 border-t border-charcoal/10 bg-white px-4 py-4 sm:px-6">
          <div className="flex justify-between gap-4 text-sm">
            <span>Subtotal</span>
            <span className="font-semibold">{formatETB(subtotal)}</span>
          </div>
          {deliveryFeeBreakdown.map((item) => (
            <div key={item.restaurantId} className="mt-2 flex justify-between gap-4 text-sm text-charcoal/75">
              <span>{item.restaurantName} delivery fee</span>
              <span>{formatETB(item.fee)}</span>
            </div>
          ))}
          {items.length > 0 && (
            <div className="mt-2 flex justify-between gap-4 text-sm">
              <span>Total delivery fees</span>
              <span className="font-semibold">{formatETB(deliveryFees)}</span>
            </div>
          )}
          <div className="mt-3 flex justify-between gap-4 border-t border-charcoal/10 pt-3 font-display text-lg font-extrabold text-forest">
            <span>Total</span>
            <span>{formatETB(total)}</span>
          </div>
          <p id="cart-panel-notice" className="mt-3 text-xs leading-relaxed text-charcoal/65">
            Orders and payments are not available yet.
          </p>
        </footer>
      </aside>
    </div>
  );
}
