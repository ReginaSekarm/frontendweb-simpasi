export type Kondisi = 'Normal' | 'Berisiko' | 'Stunting';

// Batas -2 SD tinggi/panjang badan menurut umur (WHO), indeks = usia dalam bulan (0-60).
// PENTING: cocokkan dengan tabel resmi Permenkes No. 2 Tahun 2020 sebelum dipakai nyata.
const BATAS_MIN2SD_LAKI = [
  44.2, 48.9, 52.4, 55.3, 57.6, 59.6, 61.2, 62.7, 64.0, 65.2, 66.4, 67.6, 68.6,
  69.6, 70.6, 71.6, 72.5, 73.3, 74.2, 75.0, 75.8, 76.5, 77.2, 78.0, 78.7,
  78.6, 79.3, 79.9, 80.5, 81.1, 81.7, 82.3, 82.8, 83.4, 83.9, 84.4, 85.0,
  85.5, 86.0, 86.5, 87.0, 87.5, 88.0, 88.4, 88.9, 89.4, 89.8, 90.3, 90.7,
  91.2, 91.6, 92.1, 92.5, 93.0, 93.4, 93.9, 94.3, 94.7, 95.2, 95.6, 96.1,
];

const BATAS_MIN2SD_PEREMPUAN = [
  43.6, 47.8, 51.0, 53.5, 55.6, 57.4, 58.9, 60.3, 61.7, 62.9, 64.1, 65.2, 66.3,
  67.3, 68.3, 69.3, 70.2, 71.1, 72.0, 72.8, 73.7, 74.5, 75.2, 76.0, 76.7,
  76.8, 77.5, 78.1, 78.8, 79.5, 80.1, 80.7, 81.3, 81.9, 82.5, 83.1, 83.6,
  84.2, 84.7, 85.3, 85.8, 86.3, 86.8, 87.4, 87.9, 88.4, 88.9, 89.3, 89.8,
  90.3, 90.7, 91.2, 91.7, 92.1, 92.6, 93.0, 93.4, 93.9, 94.3, 94.7, 95.2,
];

// Dianggap "berisiko" jika TB hanya sedikit di atas batas stunting
const MARGIN_BERISIKO_CM = 2;
// LiLA di bawah ini (usia >= 6 bulan) menandakan risiko gizi kurang
const LILA_BERISIKO_CM = 12.5;

const toNum = (v: string | number): number => {
  const n = parseFloat(String(v).replace(',', '.'));
  return Number.isNaN(n) ? NaN : n;
};

// Terima "15 Bulan", "2 Tahun 3 Bulan", atau "1 Tahun"
export function parseUsiaBulan(usia: string): number | null {
  const s = String(usia ?? '').toLowerCase();
  const thn = s.match(/(\d+)\s*tahun/);
  const bln = s.match(/(\d+)\s*bulan/);
  if (thn || bln) {
    return (thn ? parseInt(thn[1], 10) * 12 : 0) + (bln ? parseInt(bln[1], 10) : 0);
  }
  const angka = s.match(/\d+/);
  return angka ? parseInt(angka[0], 10) : null;
}

export function hitungKondisi(params: {
  usia: string;
  jenisKelamin: string;
  tb: string;
  lila?: string;
}): Kondisi | null {
  const bulan = parseUsiaBulan(params.usia);
  const tb = toNum(params.tb);

  if (bulan === null || bulan < 0) return null;
  if (!params.jenisKelamin) return null;
  if (!Number.isFinite(tb) || tb <= 0) return null;

  const indeksBulan = Math.min(bulan, 60);
  const laki = params.jenisKelamin.toLowerCase().includes('laki');
  const batas = (laki ? BATAS_MIN2SD_LAKI : BATAS_MIN2SD_PEREMPUAN)[indeksBulan];

  // 1. Stunting: TB di bawah -2 SD
  if (tb < batas) return 'Stunting';

  // 2. Berisiko: TB hampir di batas, atau LiLA kecil
  if (tb < batas + MARGIN_BERISIKO_CM) return 'Berisiko';
  const lila = toNum(params.lila ?? '');
  if (indeksBulan >= 6 && Number.isFinite(lila) && lila > 0 && lila < LILA_BERISIKO_CM) {
    return 'Berisiko';
  }

  return 'Normal';
}