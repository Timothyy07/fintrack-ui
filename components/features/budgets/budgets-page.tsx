"use client";

import { useState } from "react";
import { Activity, Check } from "lucide-react";
import { SAMPLE_BUDGETS } from "@/lib/sample-data";
import { formatIDR, getCurrentMonthLabel } from "@/lib/format";

export function BudgetsPage() {
  const [drafts, setDrafts] = useState<Record<string, string>>(() => Object.fromEntries(SAMPLE_BUDGETS.map((item) => [item.id, String(item.limit)])));
  const budgetTotal = SAMPLE_BUDGETS.reduce((sum, item) => sum + item.limit, 0);
  const budgetUsed = SAMPLE_BUDGETS.reduce((sum, item) => sum + item.spent, 0);
  const budgetLeft = budgetTotal - budgetUsed;
  const percentUsed = budgetTotal > 0 ? Math.min(100, Math.round((budgetUsed / budgetTotal) * 100)) : 0;

  return (
    <div className="grid gap-4 xl:grid-cols-[1.2fr_.8fr]">
      <section className="surface p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div><p className="text-[12px] text-fog">Anggaran {getCurrentMonthLabel()}</p><p className="display mt-2 text-[32px] text-white">{formatIDR(budgetUsed)} <span className="text-[13px] text-ash">/ {formatIDR(budgetTotal)}</span></p></div>
          <span className="rounded-full border border-[#39352b] px-3 py-1.5 text-[10px] text-[#c5b17b]">Dalam rencana</span>
        </div>
        <div role="progressbar" aria-label="Penggunaan anggaran bulan ini" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percentUsed} className="mt-5 h-2 overflow-hidden rounded-full bg-graphite">
          <div className="h-full rounded-full bg-gradient-to-r from-[#ae9357] to-[#fff0cc]" style={{ width: `${percentUsed}%` }} />
        </div>
        <div className="mt-3 flex items-center justify-between text-[10px]"><span className="text-[#c5b17b]">{percentUsed}% terpakai</span><span className="text-ash">Sisa {formatIDR(budgetLeft)}</span></div>

        <form className="mt-7" onSubmit={(event) => event.preventDefault()}>
          <div className="mb-3 flex items-center justify-between"><h2 className="text-[12px] font-medium text-white">Batas per kategori</h2><span className="text-[10px] text-ash">IDR / bulan</span></div>
          <div className="divide-y divide-graphite">
            {SAMPLE_BUDGETS.map((budget) => {
              const percent = budget.limit > 0 ? (budget.spent / budget.limit) * 100 : 0;
              return (
                <div key={budget.id} className="py-4 first:pt-0">
                  <div className="flex flex-wrap items-center justify-between gap-2"><label htmlFor={`budget-${budget.id}`} className="text-[12px] text-bone">{budget.category}</label><span className="text-[10px] text-ash">Terpakai {formatIDR(budget.spent)}</span></div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-graphite"><div className={`h-full rounded-full ${percent > 100 ? "bg-[#c78068]" : "bg-gradient-to-r from-[#ae9357] to-[#fff0cc]"}`} style={{ width: `${Math.min(100, percent)}%` }} /></div>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-[10px] text-ash">Batas:</span>
                    <div className="relative max-w-[190px] flex-1"><span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[10px] text-ash">Rp</span><input id={`budget-${budget.id}`} type="number" min="0" step="10000" value={drafts[budget.id] ?? "0"} onChange={(event) => setDrafts((current) => ({ ...current, [budget.id]: event.target.value }))} className="field field-with-prefix rounded-md py-2 pr-3 text-[11px]" /></div>
                    <span className="ml-auto text-[10px] text-ash">{Math.round(percent)}%</span>
                  </div>
                </div>
              );
            })}
          </div>
          <button type="submit" className="button-primary mt-5 w-full text-[11px]">Terapkan perubahan <Check size={14} /></button>
        </form>
      </section>

      <section className="surface h-fit p-5 sm:p-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-graphite text-copper"><Activity size={17} /></div>
        <h2 className="display mt-6 text-[27px] text-white">Sedikit ruang, lebih tenang.</h2>
        <p className="mt-3 text-[12px] leading-6 text-fog">Gunakan batas sebagai panduan, bukan hukuman. Sesuaikan angka dengan kebutuhan kuliah, tempat tinggal, dan rutinitasmu.</p>
        <div className="mt-6 space-y-3 border-t border-graphite pt-5">
          {[{ label: "Total batas bulanan", value: formatIDR(budgetTotal) }, { label: "Total pengeluaran", value: formatIDR(budgetUsed) }, { label: "Sisa anggaran", value: formatIDR(budgetLeft) }].map((row) => <div key={row.label} className="flex items-center justify-between gap-3 text-[11px]"><span className="text-fog">{row.label}</span><span className="font-medium text-bone">{row.value}</span></div>)}
        </div>
      </section>
    </div>
  );
}
