import type {
  BalitaForm,
  PemeriksaanForm,
  KondisiType,
  FilterType,
} from '@/types/balita';

export const FILTER_OPTIONS: FilterType[] = [
  'Semua',
  'Belum Diperiksa',
  'Stunting',
  'Berisiko',
  'Normal',
];

export const KONDISI_STYLE: Record<KondisiType, string> = {
  'Belum Diperiksa': 'bg-[#8F8F8F]/80 text-white',
  Normal: 'bg-[#006199]/20 text-[#006199]/70',
  Berisiko: 'bg-[#FFD444]/50 text-[#E38621]',
  Stunting: 'bg-[#FCEBD5]/80 text-[#DD2E44]',
};

export const EMPTY_FORM: BalitaForm = {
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
  kondisi: '',
};

export const EMPTY_PEMERIKSAAN: PemeriksaanForm = {
  bb: '',
  tb: '',
  lk: '',
  lila: '',
  catatan: '',
  bahanMakanan: [],
  kondisi: 'Normal',
  tanggalPemeriksaan: '',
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