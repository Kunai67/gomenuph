"use client";

import { X, AlertCircle, Info } from "lucide-react";
import { useEffect, useRef } from "react";
import { MenuItem } from "../lib/types";

interface ItemDetailModalProps {
  item: MenuItem;
  currency: string;
  onClose: () => void;
}

export default function ItemDetailModal({
  item,
  currency,
  onClose,
}: ItemDetailModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handler);

    closeButtonRef.current?.focus();

    const previouslyFocused = document.activeElement as HTMLElement;

    return () => {
      document.removeEventListener("keydown", handler);
      previouslyFocused?.focus();
    };
  }, [onClose]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-modal-title"
      aria-describedby="item-modal-description"
    >
      <div
        ref={modalRef}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl dark:bg-zinc-900"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          onClick={onClose}
          className="absolute right-3 top-3 z-10 rounded-full bg-black/60 p-1 text-white transition hover:bg-black/80 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black/60"
          aria-label="Close item details"
        >
          <X size={16} />
        </button>

        {item.image ? (
          <div className="relative h-64 w-full overflow-hidden rounded-t-2xl bg-zinc-100 dark:bg-zinc-800">
            <img
              src={item.image}
              alt={item.name}
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="relative h-4 w-full overflow-hidden rounded-t-2xl"></div>
        )}

        <div className="p-6">
          <div className="mb-4 flex items-start justify-between">
            <div className="flex-1">
              <h2
                id="item-modal-title"
                className="text-2xl font-bold text-zinc-900 dark:text-zinc-100"
              >
                {item.name}
              </h2>
              <div className="mt-2 flex flex-wrap gap-2">
                {item.soldOut && (
                  <span
                    className="inline-flex items-center gap-1 rounded-full bg-zinc-200 px-3 py-1 text-sm font-medium text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300"
                    role="status"
                    aria-label="This item is sold out"
                  >
                    Sold Out
                  </span>
                )}
                {item.popular && !item.soldOut && (
                  <span
                    className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-3 py-1 text-sm font-medium text-rose-700 dark:bg-rose-900 dark:text-rose-200"
                    role="status"
                    aria-label="This is a popular item"
                  >
                    Popular
                  </span>
                )}
              </div>
            </div>
            <div className="ml-4 text-right">
              <p className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
                {currency}
                {item.price.toFixed(2)}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {item.description && (
              <div>
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  Description
                </h3>
                <p
                  id="item-modal-description"
                  className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300"
                >
                  {item.description}
                </p>
              </div>
            )}

            {item.allergens && (
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950">
                <div className="flex items-start gap-2">
                  <AlertCircle
                    className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400"
                    size={20}
                  />
                  <div>
                    <h3 className="mb-1 font-semibold text-amber-900 dark:text-amber-100">
                      Allergen Information
                    </h3>
                    <p className="text-sm text-amber-800 dark:text-amber-200">
                      {item.allergens}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {item.nutritionalInfo && (
              <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-800 dark:bg-blue-950">
                <div className="flex items-start gap-2">
                  <Info
                    className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400"
                    size={20}
                  />
                  <div>
                    <h3 className="mb-1 font-semibold text-blue-900 dark:text-blue-100">
                      Nutritional Information
                    </h3>
                    <p className="text-sm text-blue-800 dark:text-blue-200">
                      {item.nutritionalInfo}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
