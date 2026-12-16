'use client';

import React, { useMemo, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { MessageCircle, Check } from 'lucide-react';
import Topbar from '@/components/layout/Topbar';
import { notificationService } from '@/services';
import type { ApiNotification } from '@/types/notifikasi';

const getErrorMessage = (err: unknown, fallback: string): string => {
  if (err instanceof Error && err.message) return err.message;
  if (typeof err === 'string' && err) return err;
  return fallback;
};

const BULAN_SINGKAT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
];

function formatTimeAgo(dateString: string): string {
  if (!dateString) return '';
  const d = new Date(dateString);
  if (isNaN(d.getTime())) return '';

  const now = new Date();
  const diffMs = Math.max(0, now.getTime() - d.getTime());
  const diffMinutes = Math.floor(diffMs / (1000 * 60));

  if (diffMinutes < 1) return 'Baru saja';
  if (diffMinutes < 60) return `${diffMinutes} menit yang lalu`;

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours} jam yang lalu`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) return `${diffDays} hari yang lalu`;

  return `${d.getDate()} ${BULAN_SINGKAT[d.getMonth()]} ${d.getFullYear()}`;
}

export default function NotifikasiClient() {
  const router = useRouter();

  const [notifications, setNotifications] = useState<ApiNotification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [filter, setFilter] = useState<'Semua' | 'Belum Dibaca'>('Semua');

  const fetchNotifications = async () => {
    try {
      const result = await notificationService.list();
      if (result.success) {
        setNotifications(result.data || []);
      } else {
        setErrorMessage(result.message || 'Gagal memuat notifikasi.');
      }
    } catch (error: unknown) {
      console.error(error);
      setErrorMessage(getErrorMessage(error, 'Gagal terhubung ke server.'));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const filtered = useMemo(() => {
    if (filter === 'Belum Dibaca') {
      return notifications.filter((n) => !n.is_read);
    }
    return notifications;
  }, [notifications, filter]);

  const countUnread = useMemo(() => {
    return notifications.filter((n) => !n.is_read).length;
  }, [notifications]);

  const handleOpenNotif = async (n: ApiNotification) => {
    if (!n.is_read) {
      try {
        await notificationService.markRead(n.id);
        setNotifications((prev) =>
          prev.map((x) => (x.id === n.id ? { ...x, is_read: true } : x))
        );
      } catch (error: unknown) {
        console.error('Gagal menandai notifikasi dibaca:', error);
      }
    }

    const raw = n as unknown as Record<string, any>;
    const tipe = String(n.type ?? '').toLowerCase();
    const gabunganTeks = `${n.title ?? ''} ${n.message ?? ''}`.toLowerCase();

    // Jika notifikasi terkait pemeriksaan/balita, arahkan ke tab Pemeriksaan
    if (tipe.includes('pemeriksaan') || tipe.includes('checkup') || gabunganTeks.includes('pemeriksaan')) {
      const babyId = n.reference_id ?? raw.baby_id ?? raw.babyId ?? raw.data?.baby_id;
      router.push(babyId ? `/unggah-data/detail/${babyId}` : '/unggah-data');
      return;
    }

    // Cari ID resep dari berbagai kemungkinan nama field di respons API
    const targetRecipeId =
      n.recipe_id ??
      n.reference_id ??
      raw.recipeId ??
      raw.referenceId ??
      raw.target_id ??
      raw.data?.recipe_id ??
      raw.data?.recipeId ??
      raw.recipe?.id;

    if (targetRecipeId) {
      router.push(`/unggah-data/resep?commentRecipeId=${targetRecipeId}`);
    } else {
      // Cadangan jika API notifikasi belum mengirim recipe_id: kirim judul/pesan untuk dicocokkan
      const queryText = encodeURIComponent(`${n.title ?? ''} ${n.message ?? ''}`.trim());
      router.push(`/unggah-data/resep?commentQuery=${queryText}`);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      const result = await notificationService.markAllRead();
      if (result.success) {
        setNotifications((prev) => prev.map((x) => ({ ...x, is_read: true })));
      }
    } catch (error: unknown) {
      console.error('Gagal menandai semua dibaca:', error);
    }
  };

  return (
    <>
      <Topbar
        title="Notifikasi"
        titleColor="#D45060"
        hideSearch
        hideNotif
      />

      <div className="w-full flex-1 bg-[#B3EAE8] overflow-y-auto overflow-x-hidden px-4 sm:px-6 md:px-[34px] pt-6 sm:pt-8 md:pt-[32px] pb-8 font-['Inter',sans-serif] select-none">
        <div className="flex flex-wrap items-center justify-between mb-6 gap-4 w-full">
          <div>
            <h1 className="font-bold text-black text-[26px] leading-tight">
              Notifikasi
            </h1>
            <p className="text-black/60 text-[14px] mt-1">
              Aktivitas dan pemberitahuan akun Anda
            </p>
          </div>

          {countUnread > 0 && (
            <button
              type="button"
              onClick={handleMarkAllRead}
              className="h-[40px] px-[18px] rounded-[10px] bg-white border border-[#D45060] text-[#D45060] hover:bg-[#D45060]/5 font-semibold text-[14px] flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
            >
              <Check className="w-[16px] h-[16px]" strokeWidth={2.5} />
              Tandai semua dibaca
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2 sm:gap-[12px] mb-6 md:mb-[22px]">
          <FilterBtn active={filter === 'Semua'} onClick={() => setFilter('Semua')}>
            Semua ({notifications.length})
          </FilterBtn>
          <FilterBtn
            active={filter === 'Belum Dibaca'}
            onClick={() => setFilter('Belum Dibaca')}
          >
            Belum Dibaca ({countUnread})
          </FilterBtn>
        </div>

        {isLoading ? (
          <div className="bg-white rounded-[14px] h-[180px] flex items-center justify-center">
            <p className="text-black/60 font-medium">Memuat notifikasi...</p>
          </div>
        ) : errorMessage ? (
          <div className="bg-white rounded-[14px] p-6 text-center text-red-600 font-medium">
            {errorMessage}
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-[14px] h-[220px] flex items-center justify-center px-4 text-center">
            <p className="text-sm sm:text-[16px] text-[#797777] font-medium">
              Tidak ada notifikasi untuk filter ini.
            </p>
          </div>
        ) : (
          <div className="space-y-3 sm:space-y-[12px]">
            {filtered.map((n) => {
              const isRead = Boolean(n.is_read);

              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => handleOpenNotif(n)}
                  className={`w-full text-left rounded-[14px] border ${
                    !isRead
                      ? 'border-[#D45060]/40 bg-[#F88B92]/[0.18]'
                      : 'border-[#D9D9D9] bg-white'
                  } p-4 sm:px-[22px] sm:py-[18px] hover:bg-[#F7F8F0] transition-colors cursor-pointer flex items-start gap-3 sm:gap-[16px]`}
                  style={{
                    backgroundColor: !isRead
                      ? 'color-mix(in srgb, #F88B92 18%, #FFFFFF)'
                      : '#FFFFFF',
                  }}
                >
                  <div className="w-[40px] h-[40px] sm:w-[46px] sm:h-[46px] rounded-[12px] sm:rounded-[14px] flex items-center justify-center shrink-0 bg-[#F88B92]/40">
                    <MessageCircle
                      className="w-[20px] h-[20px] sm:w-[24px] sm:h-[24px] text-[#DD2E44]"
                      strokeWidth={2}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm sm:text-[15px] leading-snug sm:leading-[20px]">
                      <span className="font-bold text-black">{n.title}</span>
                    </p>
                    <p className="text-xs sm:text-[14px] text-black/70 mt-0.5">
                      {n.message}
                    </p>
                    <p className="mt-1 sm:mt-[4px] text-xs sm:text-[13px] text-[#8F8F8F]">
                      {formatTimeAgo(n.created_at)}
                    </p>
                  </div>

                  {!isRead && (
                    <span className="shrink-0 mt-1.5 sm:mt-[18px] w-[8px] h-[8px] sm:w-[10px] sm:h-[10px] rounded-full bg-[#D45060]" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

function FilterBtn({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-[38px] sm:h-[42px] px-4 sm:px-[20px] rounded-[9px] font-semibold text-sm sm:text-[15px] transition-colors cursor-pointer ${
        active ? 'bg-[#D45060] text-white' : 'bg-white text-[#797777] hover:bg-[#F7F8F0]'
      }`}
    >
      {children}
    </button>
  );
}