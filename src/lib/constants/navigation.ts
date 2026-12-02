import type React from 'react';
import type { ActivePage } from '@/types/navigation';

export type SidebarMenuItem = {
  key: ActivePage;
  href: string;
  label: string;
  badge?: number;
};

// 'notifikasi' & 'profil' sengaja tidak ditampilkan di menu utama sidebar
export const SIDEBAR_MENU_ITEMS: SidebarMenuItem[] = [
  { key: 'dashboard', href: '/dashboard', label: 'Dashboard' },
  { key: 'data-balita', href: '/data-balita', label: 'Data Balita' },
  { key: 'unggah-data', href: '/unggah-data', label: 'Unggah Data' },
  { key: 'pengaturan', href: '/pengaturan', label: 'Pengaturan' },
];

export type SidebarIconComponent = React.ComponentType<{ className?: string }>;