import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "FinTrack — Keuangan Pribadi",
  description: "Kelola transaksi, anggaran, target tabungan, dan laporan keuangan dalam satu ruang.",
  applicationName: "FinTrack",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
