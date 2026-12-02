import { Suspense } from 'react';
import AuthGuard from '@/components/auth/AuthGuard';
import UnggahDataClient from './components/UnggahDataClient'; 

export default function UnggahDataPage() {
  return (
    <AuthGuard role="kader">
      <Suspense fallback={<div className="h-screen w-full bg-[#B3EAE8]" />}>
        <UnggahDataClient />
      </Suspense>
    </AuthGuard>
  );
}