import AuthGuard from '@/components/auth/AuthGuard';
import DashboardClient from './components/DashboardClient';

export default function DashboardKaderPage() {
  return (
    <AuthGuard role="kader">
      <DashboardClient />
    </AuthGuard>
  );
}