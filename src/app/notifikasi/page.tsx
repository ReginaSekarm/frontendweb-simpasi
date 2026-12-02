import AuthGuard from '@/components/auth/AuthGuard';
import NotifikasiClient from './components/NotifikasiClient';

export default function NotifikasiPage() {
  return (
    <AuthGuard role="kader">
      <NotifikasiClient />
    </AuthGuard>
  );
}