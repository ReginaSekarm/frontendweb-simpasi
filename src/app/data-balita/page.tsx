import AuthGuard from '../../components/auth/AuthGuard';
import DataBalitaClient from './components/DataBalitaClient';

export default function DataBalitaPage() {
  return (
    <AuthGuard role="kader">
      <DataBalitaClient />
    </AuthGuard>
  );
}