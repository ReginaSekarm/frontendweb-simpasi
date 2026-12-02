export type Activity = {
  id: number | string;
  time: string;
  description: string;
  status: string;
  type: 'resep' | 'pemeriksaan';
};

export type Stats = {
  totalBalita: number;
  perluDipantau: number;
  resepDibuat: number;
  pemeriksaan: number;
};