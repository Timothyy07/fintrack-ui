"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

export function QuickAddDialog({ onClose }: { onClose: () => void }) {
  const [kind, setKind] = useState<"expense" | "income">("expense");

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-add-title"
        className="surface my-auto w-full max-w-[500px] p-5 shadow-2xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">TRANSAKSI BARU</p>
            <h2 id="quick-add-title" className="display mt-2 text-[29px] text-white">
              Catat transaksi
            </h2>
            <p className="mt-2 text-[11px] leading-5 text-fog">
              Lengkapi informasi transaksi yang ingin dicatat.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup formulir"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-graphite text-fog hover:text-white"
          >
            <X size={16} />
          </button>
        </div>

        <form className="mt-6 space-y-4" onSubmit={(event) => { event.preventDefault(); onClose(); }}>
          <div className="grid grid-cols-2 gap-2 rounded-full border border-graphite p-1">
            <button
              type="button"
              aria-pressed={kind === "expense"}
              onClick={() => setKind("expense")}
              className={`min-h-9 rounded-full text-[11px] transition ${kind === "expense" ? "bg-[#e2e3e9] font-medium text-onyx" : "text-mist hover:text-white"}`}
            >
              Pengeluaran
            </button>
            <button
              type="button"
              aria-pressed={kind === "income"}
              onClick={() => setKind("income")}
              className={`min-h-9 rounded-full text-[11px] transition ${kind === "income" ? "bg-[#e2e3e9] font-medium text-onyx" : "text-mist hover:text-white"}`}
            >
              Pemasukan
            </button>
          </div>

          <div>
            <label htmlFor="transaction-title" className="mb-2 block text-[11px] text-mist">
              Nama transaksi
            </label>
            <input
              id="transaction-title"
              placeholder={kind === "income" ? "Gaji part-time" : "Makan siang"}
              className="field rounded-md"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="transaction-amount" className="mb-2 block text-[11px] text-mist">
                Nominal (Rp)
              </label>
              <input id="transaction-amount" type="number" min="0" placeholder="0" className="field rounded-md" />
            </div>
            <div>
              <label htmlFor="transaction-date" className="mb-2 block text-[11px] text-mist">
                Tanggal
              </label>
              <input id="transaction-date" type="date" className="field rounded-md" />
            </div>
          </div>

          <div>
            <label htmlFor="transaction-category" className="mb-2 block text-[11px] text-mist">
              Kategori
            </label>
            <select id="transaction-category" className="field rounded-md">
              {(kind === "income"
                ? ["Gaji", "Beasiswa", "Freelance", "Bonus", "Lainnya"]
                : ["Belanja bulanan", "Tempat tinggal", "Makan & minum", "Transportasi", "Kuliah", "Hiburan", "Lainnya"]
              ).map((category) => <option key={category}>{category}</option>)}
            </select>
          </div>

          <div className="flex gap-2 pt-1">
            <button type="button" onClick={onClose} className="button-ghost flex-1 text-[11px]">
              Batal
            </button>
            <button type="submit" className="button-primary flex-1 text-[11px]">
              Selesai
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
