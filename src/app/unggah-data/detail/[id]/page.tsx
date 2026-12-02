import AuthGuard from '@/components/auth/AuthGuard';
import DetailRiwayatClient from './components/DetailRiwayatClient';

export default function DetailRiwayatPage() {
  return (
    <AuthGuard role="kader">
      <DetailRiwayatClient />
    </AuthGuard>
  );
}