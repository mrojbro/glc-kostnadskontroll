"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  formatSwedishDecimal2,
  parseNumericValue,
  roundCurrency2,
} from "@/lib/formatters";

const ROW_NAMES = [
  "Inhämtning",
  "Dragning",
  "Distribution",
  "Påslag",
] as const;

export function MrPrisApp() {
  const [percentDraft, setPercentDraft] = useState("");
  const [amountDrafts, setAmountDrafts] = useState<string[]>(() =>
    ROW_NAMES.map(() => "")
  );

  const percent = parseNumericValue(percentDraft) ?? 0;
  const factor = 1 + percent / 100;

  const rows = useMemo(
    () =>
      ROW_NAMES.map((name, index) => {
        const amount = parseNumericValue(amountDrafts[index]);
        const adjusted =
          amount === null ? null : roundCurrency2(amount * factor);
        return { name, amount, adjusted };
      }),
    [amountDrafts, factor]
  );

  const totalAmount = roundCurrency2(
    rows.reduce((sum, row) => sum + (row.amount ?? 0), 0)
  );
  const totalAdjusted = roundCurrency2(
    rows.reduce((sum, row) => sum + (row.adjusted ?? 0), 0)
  );

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6">
      <Link
        href="/"
        className="inline-flex w-fit items-center gap-2 text-sm text-[#b8b8b8] transition-colors hover:text-[#eb6e08]"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Tillbaka
      </Link>

      <div className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-wider text-[#b8b8b8]">
          GLC Kostnadskontroll
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-[#eb6e08] sm:text-4xl">
          MR Pris
        </h1>
        <p className="max-w-2xl text-[#b8b8b8]">
          Ange procentsats och belopp. Varje rad i högerkolumnen blir beloppet
          gånger 100 % plus procentsatsen.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#3a3a3a] bg-[#242424] shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-[#eb6e08]">
            <tr>
              <th className="px-4 py-3 font-semibold text-white">Transport</th>
              <th className="px-4 py-3 text-right font-semibold text-white">
                SEK
              </th>
              <th className="w-[9rem] px-4 py-3 text-right font-semibold text-white">
                <label className="inline-flex items-center justify-end gap-1">
                  <Input
                    type="text"
                    inputMode="decimal"
                    value={percentDraft}
                    onChange={(event) => setPercentDraft(event.target.value)}
                    placeholder="0"
                    aria-label="Procentsats"
                    className="h-8 w-20 border-white/40 bg-white/15 text-right text-white tabular-nums placeholder:text-white/70 focus-visible:border-white focus-visible:ring-white/40"
                  />
                  <span>%</span>
                </label>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={row.name} className="border-t border-[#3a3a3a]">
                <th
                  scope="row"
                  className="px-4 py-3 text-left font-medium text-white"
                >
                  {row.name}
                </th>
                <td className="px-4 py-2 text-right">
                  <Input
                    type="text"
                    inputMode="decimal"
                    value={amountDrafts[index]}
                    onChange={(event) =>
                      setAmountDrafts((current) =>
                        current.map((value, itemIndex) =>
                          itemIndex === index ? event.target.value : value
                        )
                      )
                    }
                    placeholder="0"
                    aria-label={`${row.name} SEK`}
                    className="ml-auto h-8 w-28 border-[#3a3a3a] bg-[#202020] text-right text-white tabular-nums placeholder:text-[#6a6a6a] focus-visible:border-[#eb6e08] focus-visible:ring-[#eb6e08]/40"
                  />
                </td>
                <td className="px-4 py-3 text-right font-medium tabular-nums text-white">
                  {row.adjusted === null
                    ? "—"
                    : formatSwedishDecimal2(row.adjusted)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-[#eb6e08]/50 bg-[#2a2218]">
              <th
                scope="row"
                className="px-4 py-3 text-left font-semibold text-[#eb6e08]"
              >
                Summa
              </th>
              <td className="px-4 py-3 text-right font-semibold tabular-nums text-[#eb6e08]">
                {formatSwedishDecimal2(totalAmount)}
              </td>
              <td className="px-4 py-3 text-right font-semibold tabular-nums text-[#eb6e08]">
                {formatSwedishDecimal2(totalAdjusted)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
