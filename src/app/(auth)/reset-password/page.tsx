import { Suspense } from 'react';
import ResetPasswordClient from './components/ResetPasswordClient';

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="min-h-screen w-full bg-[#B3EAE8]" />}>
      <ResetPasswordClient />
    </Suspense>
  );
}