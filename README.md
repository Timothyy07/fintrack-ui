<<<<<<< HEAD
# FinTrack

FinTrack adalah antarmuka frontend untuk pengelolaan keuangan pribadi. Project ini berfokus pada tampilan, navigasi, dan interaksi visual setiap fitur.

## Ruang lingkup

- Menggunakan Next.js App Router, React, TypeScript, Tailwind CSS v4, dan Lucide React.
- Tidak menggunakan backend, database, API, autentikasi, atau login.
- Tidak menggunakan `localStorage`, `sessionStorage`, maupun IndexedDB.
- Halaman diisi dengan data statis dari `lib/sample-data.ts`.
- Filter, pencarian, pilihan periode, dan input mengubah tampilan selama halaman aktif. Data tidak disimpan setelah halaman dimuat ulang.

## Menjalankan project

Persyaratan: Node.js 20.9 atau lebih baru dan npm.

1. Ekstrak ZIP.
2. Buka folder project di VS Code.
3. Buka terminal pada folder yang berisi `package.json`.
4. Jalankan:

   ```bash
   npm install
   npm run dev
   ```

5. Buka `http://localhost:3000`.

Untuk menghentikan server, tekan `Ctrl + C`.

## Halaman aplikasi

| Alamat | Fungsi |
| --- | --- |
| `/dashboard` | Ringkasan, grafik, anggaran, transaksi terbaru, dan aktivitas. |
| `/transactions` | Tabel transaksi, pencarian, filter jenis, dan filter kategori. |
| `/budgets` | Ringkasan batas anggaran dan progres penggunaan per kategori. |
| `/goals` | Kartu target tabungan dan indikator progres. |
| `/reports` | Ringkasan periode, insight kategori, tren, dan tabel laporan. |
| `/settings` | Preferensi bahasa, mata uang, dan tampilan. |

## Struktur project

```text
app/
├── (workspace)/
│   ├── layout.tsx
│   ├── dashboard/page.tsx
│   ├── transactions/page.tsx
│   ├── budgets/page.tsx
│   ├── goals/page.tsx
│   ├── reports/page.tsx
│   └── settings/page.tsx
├── globals.css
├── layout.tsx
└── page.tsx

components/
├── features/
│   ├── dashboard/dashboard-page.tsx
│   ├── transactions/transactions-page.tsx
│   ├── budgets/budgets-page.tsx
│   ├── goals/goals-page.tsx
│   ├── reports/reports-page.tsx
│   └── settings/settings-page.tsx
├── layout/app-shell.tsx
├── ui/
│   ├── category-bar.tsx
│   ├── empty-state.tsx
│   ├── quick-add-dialog.tsx
│   ├── stat-card.tsx
│   └── transaction-table.tsx
├── brand.tsx
└── line-chart.tsx

lib/
├── sample-data.ts
└── format.ts

types/
└── finance.ts
```

## Pembagian kode

- `app/` berisi routing Next.js. Setiap fitur memiliki file `page.tsx` sendiri.
- `components/features/` berisi tampilan dan interaksi khusus untuk satu fitur.
- `components/layout/app-shell.tsx` berisi sidebar, navigasi mobile, header halaman, dan kerangka utama.
- `components/ui/` berisi komponen visual yang digunakan ulang di beberapa halaman.
- `lib/sample-data.ts` berisi data statis yang digunakan untuk mengisi tampilan.
- `lib/format.ts` berisi fungsi format Rupiah dan tanggal.
- `types/finance.ts` menjelaskan tipe data yang digunakan komponen.

## Pemeriksaan kode

```bash
npm run typecheck
npm run lint
npm run build
```

Project ini hanya memerlukan server pengembangan Next.js. Tidak ada skrip backend atau migrasi database yang perlu dijalankan.
=======
# fintrack-ui
>>>>>>> 22a3b8c1f7d509f3d844b4de64118aa51d1ac8ce
