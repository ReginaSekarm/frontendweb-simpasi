import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/layout/AppShell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SiMPASI - Sistem Informasi Mencegah Stunting",
  description:
    "Dashboard Kader Posyandu untuk pemantauan tumbuh kembang balita dan resep MPASI",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
     <body className="h-full overflow-hidden bg-white text-black">
  <AppShell>{children}</AppShell>
</body>
</html>
  );
}