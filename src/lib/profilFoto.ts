export const PROFIL_FOTO_KEY = 'kader_foto_profil';
export const PROFIL_FOTO_EVENT = 'kader-foto-profil-change';

export function getProfilFoto(): string {
  if (typeof window === 'undefined') return '';
  try {
    return localStorage.getItem(PROFIL_FOTO_KEY) || '';
  } catch {
    return '';
  }
}

export function setProfilFoto(src: string): void {
  if (typeof window === 'undefined') return;
  try {
    if (src) localStorage.setItem(PROFIL_FOTO_KEY, src);
    else localStorage.removeItem(PROFIL_FOTO_KEY);
  } catch {
    // abaikan jika storage penuh / diblokir
  }
  window.dispatchEvent(new Event(PROFIL_FOTO_EVENT));
}

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}