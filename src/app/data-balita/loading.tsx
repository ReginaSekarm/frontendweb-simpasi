import SkeletonCard from '@/components/ui/SkeletonCard';

export default function Loading() {
  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-4">
      <SkeletonCard />
      <SkeletonCard />
    </div>
  );
}