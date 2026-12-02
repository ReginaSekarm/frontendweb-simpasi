import type {
  FilterResepType,
  UsiaResepType,
  KondisiType,
  StatusResepType,
  PemeriksaanForm,
  TambahResepForm,
} from '@/types/unggahData';

// ================= CONSTANTS =================
export const FILTER_RESEP_OPTIONS: FilterResepType[] = ['Semua', 'Draft', 'Terpublikasi'];

export const USIA_RESEP_OPTIONS: UsiaResepType[] = ['6 bulan', '7-8 bulan', '9-11 bulan', '12+ bulan'];

export const USIA_RESEP_LABELS: Record<UsiaResepType, string> = {
  '6 bulan': '6 Bulan',
  '7-8 bulan': '7 - 8 Bulan',
  '9-11 bulan': '9 - 11 Bulan',
  '12+ bulan': '12 Bulan +',
};

export const KONDISI_STYLE: Record<KondisiType, string> = {
  'Belum Diperiksa': 'bg-[#8F8F8F]/80 text-white',
  Normal: 'bg-[#006199]/20 text-[#006199]/50',
  Berisiko: 'bg-[#FFD444]/50 text-[#E38621]',
  Stunting: 'bg-[#FCEBD5]/50 text-[#DD2E44]',
};

export const KONDISI_DOT: Record<KondisiType, string> = {
  'Belum Diperiksa': 'bg-[#8F8F8F]',
  Normal: 'bg-[#006199]',
  Berisiko: 'bg-[#E38621]',
  Stunting: 'bg-[#DD2E44]',
};

export const STATUS_RESEP_STYLE: Record<StatusResepType, string> = {
  Draft: 'bg-[#D9D9D9] text-[#797777]',
  Terpublikasi: 'bg-[#76C457]/30 text-[#76C457]',
};

export const EMPTY_PEMERIKSAAN: PemeriksaanForm = {
  nama: '',
  jenisKelamin: '',
  usia: '',
  tempatLahir: '',
  tanggalLahir: '',
  namaOrtu: '',
  email: '',
  bb: '',
  tb: '',
  lk: '',
  lila: '',
  catatan: '',
  bahanMakanan: [],
  kondisi: '',
  tanggalPemeriksaan: '',
};

export const EMPTY_TAMBAH_RESEP: TambahResepForm = {
  image: null,
  imagePreview: '',
  nama: '',
  usia: '',
  bahan: '',
  langkah: '',
  protein: '',
  karbohidrat: '',
  lemak: '',
  kalori: '',
  tips: '',
};

export const BAHAN_MAKANAN_LIST = [
  'Ayam',
  'Daging',
  'Ikan',
  'Seafood',
  'Telur',
  'Umbi - umbian',
  'Sayuran',
  'Buah',
  'Kacang - kacangan',
];

// ================= HELPERS =================
export function mapUsiaKeForm(usia: string): UsiaResepType | '' {
  if (usia.includes('12') || usia.includes('24')) return '12+ bulan';
  if (usia.includes('9') || usia.includes('11')) return '9-11 bulan';
  if (usia.includes('7') || usia.includes('8')) return '7-8 bulan';
  if (usia.includes('6')) return '6 bulan';
  return '';
}