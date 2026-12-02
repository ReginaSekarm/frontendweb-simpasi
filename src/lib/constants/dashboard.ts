import type { Stats } from '@/types/dashboard';

export const EMPTY_STATS: Stats = {
  totalBalita: 0,
  perluDipantau: 0,
  resepDibuat: 0,
  pemeriksaan: 0,
};

export const ITEMS_PER_PAGE = 5;

export const STATUS_STYLE: Record<string, string> = {
  Draft: 'bg-[#D9D9D9] text-[#797777]',
  Normal: 'bg-[#006199]/20 text-[#006199]/70',
  Terpublikasi: 'bg-[#76C457]/30 text-[#76C457]',
  Berisiko: 'bg-[#FFD444]/50 text-[#E38621]',
  Stunting: 'bg-[#FCEBD5]/80 text-[#DD2E44]',
  'Belum Diperiksa': 'bg-[#8F8F8F]/80 text-white',
};