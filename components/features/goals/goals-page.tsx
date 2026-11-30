"use client";

import { useState } from "react";
import { ArrowRight, Plus, Target, X } from "lucide-react";
import { SAMPLE_GOALS } from "@/lib/sample-data";
import { formatDate, formatIDR } from "@/lib/format";

export function GoalsPage() {
  const [formOpen, setFormOpen] = useState(false);

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-lg text-[12px] leading-6 text-fog">Target besar menjadi lebih terasa saat kamu memecahnya menjadi langkah kecil yang konsisten.</p>
        <button type="button" onClick={() => setFormOpen(true)} className="button-primary text-[11px]"><Plus size={14} /> Buat target</button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {SAMPLE_GOALS.map((goal) => {
          const percent = goal.target > 0 ? Math.min(100, (goal.saved / goal.target) * 100) : 0;
          const completed = percent >= 100;
          return (
            <article key={goal.id} className="surface p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-graphite text-copper"><Target size={17} /></span>
                <span className={`rounded-full border px-3 py-1.5 text-[10px] ${completed ? "border-[#53624a] text-[#c3d0b1]" : "border-graphite text-ash"}`}>{completed ? "Tercapai" : `${Math.round(percent)}% tercapai`}</span>
              </div>
              <h2 className="display mt-7 text-[27px] leading-tight text-white">{goal.name}</h2>
              <p className="mt-2 text-[11px] text-ash">Target waktu: {formatDate(goal.dueDate)}</p>
              <div className="mt-6 flex items-end justify-between gap-3">
                <div><p className="display text-[25px] text-white">{formatIDR(goal.saved)}</p><p className="mt-1 text-[10px] text-ash">Sudah terkumpul</p></div>
                <div className="text-right"><p className="text-[12px] text-mist">{formatIDR(goal.target)}</p><p className="mt-1 text-[10px] text-ash">Target tabungan</p></div>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-graphite"><div role="progressbar" aria-label={`Progres target ${goal.name}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(percent)} className="h-full rounded-full bg-gradient-to-r from-[#ae9357] via-[#fff0cc] to-[#ae9357] transition-all duration-500" style={{ width: `${percent}%` }} /></div>
              <div className="mt-4 flex items-center justify-between gap-3"><span className="text-[10px] text-ash">{completed ? "Selamat, target tercapai!" : `Kurang ${formatIDR(Math.max(0, goal.target - goal.saved))}`}</span><button type="button" className="button-ghost min-h-9 px-3 text-[10px]"><Plus size={13} /> Tambah tabungan</button></div>
            </article>
          );
        })}
      </div>

      <section className="surface mt-4 flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div><p className="text-[12px] font-medium text-white">Kebiasaan kecil, hasil besar.</p><p className="mt-1 text-[11px] leading-5 text-fog">Pantau perkembangan setiap target dan jaga konsistensi menabung.</p></div>
        <span className="inline-flex items-center gap-2 text-[10px] text-copper"><Target size={15} /> {SAMPLE_GOALS.length} target aktif</span>
      </section>


      {formOpen ? (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setFormOpen(false); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="goal-dialog-title" className="surface w-full max-w-[460px] p-5 sm:p-7">
            <div className="flex items-start justify-between"><div><p className="eyebrow">MULAI MENYISIHKAN</p><h2 id="goal-dialog-title" className="display mt-2 text-[27px] text-white">Target tabungan baru</h2></div><button type="button" aria-label="Tutup" onClick={() => setFormOpen(false)} className="flex h-9 w-9 items-center justify-center rounded-full border border-graphite text-fog"><X size={16} /></button></div>
            <form className="mt-5 space-y-4" onSubmit={(event) => { event.preventDefault(); setFormOpen(false); }}>
              <div><label htmlFor="goal-name" className="mb-2 block text-[11px] text-mist">Nama target</label><input id="goal-name" placeholder="Laptop baru" className="field rounded-md" /></div>
              <div><label htmlFor="goal-target" className="mb-2 block text-[11px] text-mist">Nominal target (Rp)</label><input id="goal-target" type="number" min="1" placeholder="5000000" className="field rounded-md" /></div>
              <div><label htmlFor="goal-date" className="mb-2 block text-[11px] text-mist">Target tercapai pada</label><input id="goal-date" type="date" className="field rounded-md" /></div>
              <div className="flex gap-2"><button type="button" onClick={() => setFormOpen(false)} className="button-ghost flex-1 text-[11px]">Tutup</button><button type="submit" className="button-primary flex-1 text-[11px]">Selesai <ArrowRight size={13} /></button></div>
            </form>
          </section>
        </div>
      ) : null}
    </>
  );
}
