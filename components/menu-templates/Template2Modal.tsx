"use client";

import { X, AlertCircle, Info } from "lucide-react";
import { useEffect, useRef } from "react";
import { MenuItem } from "../../app/lib/types";

interface Template2ModalProps {
  item: MenuItem;
  currency: string;
  onClose: () => void;
  accentColor?: string;
}

export default function Template2Modal({
  item,
  currency,
  onClose,
  accentColor = "#1c32c7",
}: Template2ModalProps) {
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
    <>
      <style jsx global>{`
        @import url("https://fonts.cdnfonts.com/css/aileron");
      `}</style>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
        onClick={handleBackdropClick}
        role="dialog"
        aria-modal="true"
        aria-labelledby="item-modal-title"
        aria-describedby="item-modal-description"
        style={{ fontFamily: "Aileron, sans-serif" }}
      >
      <div
        ref={modalRef}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#fff9ea] shadow-2xl border-2"
        style={{ borderColor: accentColor }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          onClick={onClose}
          className="absolute right-2 top-2 sm:right-3 sm:top-3 z-10 rounded-full p-1 sm:p-2 text-[#fff9ea] transition focus:outline-none focus:ring-2 focus:ring-[#fff9ea]/50"
          style={{ backgroundColor: accentColor }}
          onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
          onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
          aria-label="Close item details"
        >
          <X size={14} className="sm:w-5 sm:h-5" />
        </button>

        {item.image ? (
          <div className="relative h-64 w-full overflow-hidden rounded-t-xl border-b-2" style={{ backgroundColor: `${accentColor}10`, borderColor: accentColor }}>
            <img
              src={item.image}
              alt={item.name}
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="relative h-4 w-full overflow-hidden rounded-t-xl"></div>
        )}

        <div className="p-4 sm:p-6 md:p-8">
          <div className="mb-6 flex items-start justify-between">
            <div className="flex-1">
              <h2
                id="item-modal-title"
                className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black uppercase tracking-tight leading-tight"
                style={{ color: accentColor }}
              >
                {item.name}
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.soldOut && (
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 sm:px-3 sm:py-1 text-xs sm:text-sm font-bold uppercase"
                    style={{ backgroundColor: `${accentColor}33`, color: accentColor }}
                    role="status"
                    aria-label="This item is sold out"
                  >
                    Sold Out
                  </span>
                )}
                {item.popular && !item.soldOut && (
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 sm:px-3 sm:py-1 text-xs sm:text-sm font-bold text-[#fff9ea] uppercase"
                    style={{ backgroundColor: accentColor }}
                    role="status"
                    aria-label="This is a popular item"
                  >
                    Popular
                  </span>
                )}
              </div>
            </div>
            <div className="ml-4 text-right">
              <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black" style={{ color: accentColor }}>
                {currency}
                {item.price.toFixed(2)}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {item.description && (
              <div>
                <h3 className="mb-2 text-xs sm:text-sm font-bold uppercase tracking-wide border-b-2 pb-1" style={{ color: accentColor, borderColor: accentColor }}>
                  Description
                </h3>
                <p
                  id="item-modal-description"
                  className="text-sm sm:text-base leading-relaxed opacity-90"
                  style={{ color: accentColor }}
                >
                  {item.description}
                </p>
              </div>
            )}

            {item.allergens && (
              <div className="rounded-lg border-2 p-4" style={{ borderColor: accentColor, backgroundColor: `${accentColor}0D` }}>
                <div className="flex items-start gap-2">
                  <AlertCircle
                    className="mt-0.5 shrink-0"
                    style={{ color: accentColor }}
                    size={20}
                  />
                  <div>
                    <h3 className="mb-1 font-bold uppercase text-xs sm:text-sm" style={{ color: accentColor }}>
                      Allergen Information
                    </h3>
                    <p className="text-xs sm:text-sm opacity-90" style={{ color: accentColor }}>
                      {item.allergens}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {item.nutritionalInfo && (
              <div className="rounded-lg border-2 p-4" style={{ borderColor: accentColor, backgroundColor: `${accentColor}0D` }}>
                <div className="flex items-start gap-2">
                  <Info
                    className="mt-0.5 shrink-0"
                    style={{ color: accentColor }}
                    size={20}
                  />
                  <div>
                    <h3 className="mb-1 font-bold uppercase text-xs sm:text-sm" style={{ color: accentColor }}>
                      Nutritional Information
                    </h3>
                    <p className="text-xs sm:text-sm opacity-90" style={{ color: accentColor }}>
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
    </>
  );
}
