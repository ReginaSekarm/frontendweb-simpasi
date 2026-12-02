'use client';

import { useEffect, useState } from 'react';
import { getProfilFoto, PROFIL_FOTO_EVENT } from '@/lib/profilFoto';

export function useProfilFoto(): string {
  const [foto, setFoto] = useState('');

  useEffect(() => {
    const sync = () => setFoto(getProfilFoto());
    sync();
    window.addEventListener(PROFIL_FOTO_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(PROFIL_FOTO_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return foto;
}