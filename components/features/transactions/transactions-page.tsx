"use client";

import { useMemo, useState } from "react";
import { Download, Search } from "lucide-react";
import { SAMPLE_TRANSACTIONS } from "@/lib/sample-data";
import { TransactionTable } from "@/components/ui/transaction-table";

type TransactionFilter = "Semua" | "Pemasukan" | "Pengeluaran" | "Favorit";

export function TransactionsPage() {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<TransactionFilter>("Semua");
  const [categoryFilter, setCategoryFilter] = useState("Semua kategori");
  const categories = [...new Set(SAMPLE_TRANSACTIONS.map((item) => item.category))];

  const filteredTransactions = useMemo(() => SAMPLE_TRANSACTIONS.filter((item) => {
    const searchText = `${item.title} ${item.category} ${item.note}`.toLocaleLowerCase("id-ID");
    const matchesSearch = searchText.includes(query.toLocaleLowerCase("id-ID"));
    const matchesType = typeFilter === "Semua"
      || (typeFilter === "Pemasukan" && item.kind === "income")
      || (typeFilter === "Pengeluaran" && item.kind === "expense")
      || (typeFilter === "Favorit" && item.favorite);
    const matchesCategory = categoryFilter === "Semua kategori" || item.category === categoryFilter;
    return matchesSearch && matchesType && matchesCategory;
  }).sort((first, second) => second.date.localeCompare(first.date)), [categoryFilter, query, typeFilter]);

  return (
    <section className="surface overflow-hidden">
      <div className="border-b border-graphite p-4 sm:p-5">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div className="relative min-w-0 flex-1 xl:max-w-[410px]">
            <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-ash" />
            <input aria-label="Cari transaksi" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari transaksi atau kategori..." className="field field-with-icon text-[12px]" />
          </div>
          <div className="flex flex-wrap gap-2">
            <select aria-label="Filter kategori" value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)} className="field min-h-10 w-auto min-w-[150px] py-2 text-[11px]">
              <option>Semua kategori</option>
              {categories.map((category) => <option key={category}>{category}</option>)}
            </select>
            <button type="button"  className="button-ghost min-h-10 gap-2 px-3 text-[11px]"><Download size={14} /> Ekspor CSV</button>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {(["Semua", "Pemasukan", "Pengeluaran", "Favorit"] as const).map((filter) => <button key={filter} type="button" aria-pressed={typeFilter === filter} onClick={() => setTypeFilter(filter)} className={`rounded-full border px-3 py-2 text-[10px] transition ${typeFilter === filter ? "border-[#777a88] bg-[#1c1d22] text-white" : "border-graphite text-ash hover:text-white"}`}>{filter}</button>)}
          </div>
          <span className="text-[10px] text-ash">{filteredTransactions.length} transaksi ditemukan</span>
        </div>
      </div>
      <TransactionTable rows={filteredTransactions} showNote showActions />
    </section>
  );
}
