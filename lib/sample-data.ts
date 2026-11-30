import type { ActivityItem, Budget, SavingGoal, Transaction } from "@/types/finance";

// Data statis untuk mengisi tampilan setiap halaman.
// Data ini digunakan di sisi frontend dan tidak memiliki proses penyimpanan.
export const SAMPLE_TRANSACTIONS: Transaction[] = [
  { id: "trx-01", title: "Makan siang", category: "Makan & minum", date: "2026-11-25", amount: 85000, kind: "expense", note: "Kantin kampus", favorite: false },
  { id: "trx-02", title: "Transportasi", category: "Transportasi", date: "2026-11-24", amount: 45000, kind: "expense", note: "Perjalanan harian", favorite: false },
  { id: "trx-03", title: "Gaji part-time", category: "Gaji", date: "2026-11-22", amount: 2500000, kind: "income", note: "Pemasukan bulanan", favorite: true },
  { id: "trx-04", title: "Belanja bulanan", category: "Belanja bulanan", date: "2026-11-21", amount: 425000, kind: "expense", note: "Kebutuhan mingguan", favorite: false },
  { id: "trx-05", title: "Freelance desain", category: "Freelance", date: "2026-11-18", amount: 750000, kind: "income", note: "Proyek desain", favorite: true },
  { id: "trx-06", title: "Tagihan kos", category: "Tempat tinggal", date: "2026-11-16", amount: 800000, kind: "expense", note: "Biaya tempat tinggal", favorite: false },
  { id: "trx-07", title: "Buku dan materi", category: "Kuliah", date: "2026-10-28", amount: 250000, kind: "expense", note: "Referensi perkuliahan", favorite: false },
  { id: "trx-08", title: "Makan malam", category: "Makan & minum", date: "2026-10-14", amount: 65000, kind: "expense", note: "", favorite: false },
  { id: "trx-09", title: "Proyek freelance", category: "Freelance", date: "2026-09-27", amount: 500000, kind: "income", note: "Pengerjaan website", favorite: false },
  { id: "trx-10", title: "Nonton bersama", category: "Hiburan", date: "2026-09-18", amount: 125000, kind: "expense", note: "Akhir pekan", favorite: false },
  { id: "trx-11", title: "Belanja bulanan", category: "Belanja bulanan", date: "2026-08-19", amount: 380000, kind: "expense", note: "Kebutuhan rumah", favorite: false },
  { id: "trx-12", title: "Freelance", category: "Freelance", date: "2026-07-17", amount: 450000, kind: "income", note: "Proyek kecil", favorite: false },
  { id: "trx-13", title: "Makan bersama", category: "Makan & minum", date: "2026-06-06", amount: 90000, kind: "expense", note: "", favorite: false },
  { id: "trx-14", title: "Gaji part-time", category: "Gaji", date: "2025-12-22", amount: 2200000, kind: "income", note: "Pemasukan", favorite: false },
];

export const SAMPLE_BUDGETS: Budget[] = [
  { id: "budget-01", category: "Tempat tinggal", limit: 1000000, spent: 800000 },
  { id: "budget-02", category: "Belanja bulanan", limit: 700000, spent: 425000 },
  { id: "budget-03", category: "Makan & minum", limit: 500000, spent: 85000 },
  { id: "budget-04", category: "Transportasi", limit: 300000, spent: 45000 },
  { id: "budget-05", category: "Kuliah", limit: 400000, spent: 0 },
  { id: "budget-06", category: "Hiburan", limit: 250000, spent: 0 },
];

export const SAMPLE_GOALS: SavingGoal[] = [
  { id: "goal-01", name: "Laptop baru", target: 8000000, saved: 3250000, dueDate: "2027-05-30" },
  { id: "goal-02", name: "Dana darurat", target: 5000000, saved: 1400000, dueDate: "2027-11-30" },
  { id: "goal-03", name: "Liburan akhir tahun", target: 3500000, saved: 3500000, dueDate: "2026-12-20" },
];

export const SAMPLE_ACTIVITY: ActivityItem[] = [
  { id: "activity-01", text: "Contoh transaksi gaji part-time ditambahkan", date: "2026-11-22" },
  { id: "activity-02", text: "Contoh anggaran bulanan diperbarui", date: "2026-11-20" },
  { id: "activity-03", text: "Contoh target Laptop baru dibuat", date: "2026-11-16" },
  { id: "activity-04", text: "Contoh laporan bulanan dibuka", date: "2026-11-12" },
];

export const EXPENSE_CATEGORIES = [
  "Belanja bulanan", "Tempat tinggal", "Makan & minum", "Transportasi", "Kuliah", "Tagihan", "Hiburan", "Kesehatan", "Lainnya",
];

export const INCOME_CATEGORIES = ["Gaji", "Beasiswa", "Freelance", "Bonus", "Hadiah", "Lainnya"];
