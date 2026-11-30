# FinTrack — Catatan Audit Project

## Struktur fitur

| Fitur | Route | File komponen utama |
|---|---|---|
| Dashboard | `/dashboard` | `components/features/dashboard/dashboard-page.tsx` |
| Transaksi | `/transactions` | `components/features/transactions/transactions-page.tsx` |
| Anggaran | `/budgets` | `components/features/budgets/budgets-page.tsx` |
| Target tabungan | `/goals` | `components/features/goals/goals-page.tsx` |
| Laporan | `/reports` | `components/features/reports/reports-page.tsx` |
| Pengaturan | `/settings` | `components/features/settings/settings-page.tsx` |

## Pemisahan kode

- `components/layout/app-shell.tsx`: sidebar, navigasi desktop dan mobile, header, footer, serta dialog tambah transaksi.
- `components/ui/`: komponen antarmuka yang digunakan ulang.
- `lib/sample-data.ts`: data statis untuk mengisi halaman.
- `lib/format.ts`: fungsi format nominal Rupiah, tanggal, dan periode.
- `types/finance.ts`: tipe data frontend.
- `app/(workspace)/`: routing untuk masing-masing halaman fitur.

## Ruang lingkup teknis

Project dijalankan sebagai frontend Next.js. Tidak ada implementasi backend, database, API transaksi, autentikasi, atau login. Data halaman berasal dari `lib/sample-data.ts` dan tidak disimpan ke browser.

Pencarian, filter, pilihan periode, dan beberapa input menggunakan state komponen sehingga dapat memperbarui tampilan selama halaman aktif. Ketika halaman dimuat ulang, tampilan kembali menggunakan data statis dari source code.

## Pemeriksaan penyimpanan dan koneksi

Pemeriksaan source ditujukan untuk memastikan tidak ada pemakaian:

- `localStorage`
- `sessionStorage`
- IndexedDB
- `fetch` atau Axios
- Supabase atau Firebase
- Prisma atau Mongoose
- Endpoint `/api/`

## Validasi yang perlu dijalankan pada komputer pengguna

```bash
npm install
npm run typecheck
npm run lint
npm run build
```

Build produksi dapat dipastikan setelah dependency terpasang pada komputer pengguna. Tidak ada skrip backend atau migrasi database yang perlu dijalankan.

## Pembersihan notifikasi antarmuka

- Menghapus komponen banner `DemoNotice` dan file `components/ui/demo-notice.tsx`.
- Menghapus semua pesan status yang menjelaskan bahwa aksi hanya demo, data tidak disimpan, atau perubahan hanya simulasi.
- Menghapus label PREVIEW, Mode prototype, FinTrack Preview, dan teks UI prototype dari navigasi serta footer.
- Mengganti nama sumber data menjadi `lib/sample-data.ts` dan konstanta `SAMPLE_*`.
- Memperbarui metadata aplikasi menjadi FinTrack — Keuangan Pribadi.

## Validasi revisi ini

- Pemeriksaan sintaks TypeScript/TSX: 27 file, 0 error sintaks.
- Pemeriksaan import lokal: 0 import lokal yang hilang.
- Pemeriksaan string antarmuka: tidak ditemukan label demo, preview, prototype, notifikasi, atau pemberitahuan.
- Pemeriksaan source untuk API/backend dan browser storage: tidak ditemukan.
- Pemeriksaan TypeScript penuh, ESLint, dan build produksi belum dijalankan pada revisi ini karena instalasi dependency (`npm ci`) mengalami timeout di lingkungan kerja. Jalankan perintah validasi di README setelah `npm install` pada komputer pengguna.
