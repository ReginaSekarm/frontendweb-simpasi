'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import AuthGuard from '@/components/auth/AuthGuard';
import Sidebar from '@/components/layout/Sidebar';

const AUTH_PATHS = ['/login', '/forgot-password', '/reset-password', '/verify-otp'];

const SidebarContext = createContext<{ openSidebar: () => void }>({
  openSidebar: () => {},
});
export const useSidebar = () => useContext(SidebarContext);

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isAuthPage = AUTH_PATHS.some((p) => pathname.startsWith(p));
  if (isAuthPage) return <>{children}</>;

  const activePage = (pathname.split('/')[1] || 'dashboard') as React.ComponentProps<
    typeof Sidebar
  >['activePage'];

  return (
    <AuthGuard role="kader">
      <SidebarContext.Provider value={{ openSidebar: () => setOpen(true) }}>
        <div className="h-screen w-full bg-white flex font-['Inter',sans-serif] select-none overflow-hidden">
          <Sidebar activePage={activePage} isOpen={open} onClose={() => setOpen(false)} />
          <main className="flex-1 bg-[#B3EAE8] h-full overflow-hidden flex flex-col min-w-0">
            {children}
          </main>
        </div>
      </SidebarContext.Provider>
    </AuthGuard>
  );
}