import { Suspense } from 'react';
import AuthGuard from '@/components/auth/AuthGuard';
import PengaturanClient from './components/PengaturanClient';

export default function PengaturanPage() {
  return (
    <AuthGuard role="kader">
      <Suspense fallback={<div className="h-screen w-full bg-[#B3EAE8]" />}>
        <PengaturanClient />
      </Suspense>
    </AuthGuard>
  );
}