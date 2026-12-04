"use client";

import { useCallback, useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { formatSwedishDecimal2 } from "@/lib/formatters";

export interface CoopFruktEkipageStore {
  butiksnamn: string;
  vikt: number | null;
}

interface CoopFruktEkipageStoresDialogProps {
  open: boolean;
  avgangsdatum: string;
  ekipage: string;
  stores: CoopFruktEkipageStore[];
  onClose: () => void;
}

export function CoopFruktEkipageStoresDialog({
  open,
  avgangsdatum,
  ekipage,
  stores,
  onClose,
}: CoopFruktEkipageStoresDialogProps) {
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => onClose(), [onClose]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [close, open]);

  if (!open || typeof document === "undefined") return null;

  const totalVikt = stores.reduce<number | null>((sum, store) => {
    if (store.vikt === null) return sum;
    return (sum ?? 0) + store.vikt;
  }, null);

  return createPortal(
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6">
      <button
        type="button"
        aria-label="Stäng"
        className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"
        onClick={close}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 flex max-h-[min(80vh,640px)] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-[#3a3a3a] bg-[#242424] shadow-[0_20px_60px_rgba(0,0,0,0.55)]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#3a3a3a] px-5 py-4">
          <div className="space-y-1">
            <h2 id={titleId} className="text-lg font-semibold text-white">
              {ekipage}
            </h2>
            <p className="text-sm text-[#b8b8b8]">{avgangsdatum}</p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={close}
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#3a3a3a] bg-[#202020] text-[#b8b8b8] transition-colors hover:border-[#eb6e08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eb6e08]/50"
            aria-label="Stäng"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="sticky top-0 bg-[#eb6e08]">
              <tr>
                <th className="px-5 py-2.5 font-semibold text-white">Butik</th>
                <th className="px-5 py-2.5 text-right font-semibold text-white">
                  Vikt
                </th>
              </tr>
            </thead>
            <tbody>
              {stores.length === 0 ? (
                <tr>
                  <td
                    colSpan={2}
                    className="px-5 py-10 text-center text-sm text-[#b8b8b8]"
                  >
                    Inga butiker för den här dagen.
                  </td>
                </tr>
              ) : (
                stores.map((store) => (
                  <tr
                    key={store.butiksnamn}
                    className="border-t border-[#3a3a3a] even:bg-[#202020] odd:bg-[#242424]"
                  >
                    <td className="px-5 py-2.5 text-white">{store.butiksnamn}</td>
                    <td className="px-5 py-2.5 text-right tabular-nums text-white">
                      {store.vikt === null
                        ? "—"
                        : formatSwedishDecimal2(store.vikt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-[#3a3a3a] bg-[#202020] px-5 py-3 text-sm">
          <span className="text-[#b8b8b8]">
            {stores.length} {stores.length === 1 ? "butik" : "butiker"}
          </span>
          <span className="font-semibold tabular-nums text-[#eb6e08]">
            {totalVikt === null ? "—" : formatSwedishDecimal2(totalVikt)}
          </span>
        </div>
      </div>
    </div>,
    document.body
  );
}
