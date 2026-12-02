import SkeletonCard from '@/components/ui/SkeletonCard';

export default function Loading() {
  return (
    <div className="p-6 space-y-4 bg-[#B3EAE8] h-screen overflow-hidden">
      <SkeletonCard />
      <SkeletonCard />
    </div>
  );
}