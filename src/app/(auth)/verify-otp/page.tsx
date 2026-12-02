import { Suspense } from 'react';
import VerifyOTPClient from './components/VerifyOTPClient';

export default function VerifyOTPPage() {
  return (
    <Suspense fallback={<div className="min-h-screen w-full bg-[#B3EAE8]" />}>
      <VerifyOTPClient />
    </Suspense>
  );
}