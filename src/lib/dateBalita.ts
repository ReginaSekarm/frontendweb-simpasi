export function parseTanggal(str: string): string {
  if (!str) return '';
  if (str.includes('/')) {
    const parts = str.trim().split('/');
    if (parts.length === 3) {
      const [d, m, y] = parts;
      return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
    }
  }
  return str;
}

export function formatTanggal(isoDate: string): string {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-');
  if (!year || !month || !day) return isoDate;
  return `${day.padStart(2, '0')}/${month.padStart(2, '0')}/${year}`;
}

export function hitungUsiaOtomatis(tanggalLahirStr: string): string {
  if (!tanggalLahirStr) return '';

  let birthDate: Date;
  if (tanggalLahirStr.includes('/')) {
    const [d, m, y] = tanggalLahirStr.split('/');
    birthDate = new Date(`${y}-${m}-${d}`);
  } else {
    birthDate = new Date(tanggalLahirStr);
  }

  if (Number.isNaN(birthDate.getTime())) return '';

  const today = new Date();
  let months =
    (today.getFullYear() - birthDate.getFullYear()) * 12 +
    (today.getMonth() - birthDate.getMonth());

  if (today.getDate() < birthDate.getDate()) {
    months--;
  }

  const hasilBulan = Math.max(0, months);
  return `${hasilBulan} Bulan`;
}