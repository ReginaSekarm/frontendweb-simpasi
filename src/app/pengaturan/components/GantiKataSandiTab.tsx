'use client';

import { useState, useMemo, useEffect } from 'react';
import { Eye, EyeOff, CheckCircle2, Circle } from 'lucide-react';
import Toast from '@/components/ui/Toast';
import type { ToastType } from '@/types/ui';
import { profileService } from '@/services';

// ================= TYPES =================
type Rule = {
  key: string;
  label: string;
  required: boolean;
  test: (v: string) => boolean;
};

type LocalToastState = {
  type: Extract<ToastType, 'success' | 'error'>;
  title: string;
  message: string;
} | null;

// Aturan wajib sama dengan backend: min 8 karakter, 1 huruf besar, 1 angka
const RULES: Rule[] = [
  { key: 'len', label: 'Minimal 8 karakter', required: true, test: (v) => v.length >= 8 },
  { key: 'upper', label: 'Mengandung huruf besar', required: true, test: (v) => /[A-Z]/.test(v) },
  { key: 'lower', label: 'Mengandung huruf kecil', required: true, test: (v) => /[a-z]/.test(v) },
  { key: 'num', label: 'Mengandung angka', required: true, test: (v) => /\d/.test(v) },
  { key: 'symbol', label: 'Mengandung simbol (disarankan)', required: false, test: (v) => /[^A-Za-z0-9]/.test(v) },
];

// ================= MAIN COMPONENT =================
export default function GantiKataSandiTab() {
  const [oldPw, setOldPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<LocalToastState>(null);

  const ruleStatus = useMemo(
    () => RULES.map((r) => ({ ...r, passed: r.test(newPw) })),
    [newPw]
  );

  const confirmMatch = newPw.length > 0 && newPw === confirmPw;

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  const showToast = (type: 'success' | 'error', title: string, message: string) => {
    setToast({ type, title, message });
  };

  const handleSubmit = async () => {
    if (loading) return;

    if (!oldPw.trim()) {
      showToast('error', 'Gagal Membuat Kata Sandi!', 'Kata sandi lama wajib diisi terlebih dahulu.');
      return;
    }

    const failedRule = ruleStatus.find((r) => r.required && !r.passed);
    if (failedRule) {
      showToast(
        'error',
        'Gagal Membuat Kata Sandi!',
        `Kata sandi belum memenuhi syarat. Kata sandi harus ${failedRule.label.toLowerCase()}.`
      );
      return;
    }

    if (!confirmMatch) {
      showToast(
        'error',
        'Konfirmasi Tidak Cocok',
        'Kata sandi dan konfirmasi kata sandi tidak sama. Periksa kembali kata sandi Anda.'
      );
      return;
    }

    if (newPw === oldPw) {
      showToast(
        'error',
        'Gagal Membuat Kata Sandi!',
        'Kata sandi baru tidak boleh sama dengan kata sandi lama.'
      );
      return;
    }

    setLoading(true);
    try {
      await profileService.changePassword({
        oldPassword: oldPw,
        newPassword: newPw,
        confirmPassword: confirmPw,
      });

      showToast(
        'success',
        'Kata Sandi Berhasil Dibuat!',
        'Kata sandi baru sudah aktif. Silakan masuk menggunakan kata sandi baru.'
      );
      setOldPw('');
      setNewPw('');
      setConfirmPw('');
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Terjadi kesalahan saat mengubah kata sandi. Silakan coba lagi.';
      showToast('error', 'Gagal Membuat Kata Sandi!', message);
    } finally {
      setLoading(false);
    }
  };

  const inputCls =
    'w-full h-[38px] pl-3.5 pr-11 rounded-[10px] bg-[#D9D9D9]/50 text-[13px] text-black placeholder-[#8F8F8F] focus:outline-none focus:ring-2 focus:ring-[#D45060]/40 transition';
  const labelCls = 'block text-[13px] font-bold text-black mb-1.5';
  const eyeBtn =
    'absolute right-3 top-1/2 -translate-y-1/2 text-[#8F8F8F] hover:text-black cursor-pointer';

  return (
    <>
      <div className="bg-white border border-[#AAA6A6]/70 rounded-[14px] w-full max-w-[460px] px-8 pt-6 pb-6">
        {/* Kata Sandi Lama */}
        <div className="mb-3">
          <label className={labelCls}>Kata Sandi Lama</label>
          <div className="relative">
            <input
              type={showOld ? 'text' : 'password'}
              value={oldPw}
              onChange={(e) => setOldPw(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              className={inputCls}
            />
            <button type="button" onClick={() => setShowOld(!showOld)} className={eyeBtn} aria-label="Toggle">
              {showOld ? <Eye className="w-[16px] h-[16px]" /> : <EyeOff className="w-[16px] h-[16px]" />}
            </button>
          </div>
        </div>

        {/* Kata Sandi Baru */}
        <div className="mb-3">
          <label className={labelCls}>Kata Sandi Baru</label>
          <div className="relative">
            <input
              type={showNew ? 'text' : 'password'}
              value={newPw}
              onChange={(e) => setNewPw(e.target.value)}
              placeholder="••••••••"
              autoComplete="new-password"
              className={inputCls}
            />
            <button type="button" onClick={() => setShowNew(!showNew)} className={eyeBtn} aria-label="Toggle">
              {showNew ? <Eye className="w-[16px] h-[16px]" /> : <EyeOff className="w-[16px] h-[16px]" />}
            </button>
          </div>
        </div>

        {/* Konfirmasi Kata Sandi Baru */}
        <div className="mb-3">
          <label className={labelCls}>Konfirmasi Kata Sandi Baru</label>
          <div className="relative">
            <input
              type={showConfirm ? 'text' : 'password'}
              value={confirmPw}
              onChange={(e) => setConfirmPw(e.target.value)}
              placeholder="••••••••"
              autoComplete="new-password"
              className={inputCls}
            />
            <button type="button" onClick={() => setShowConfirm(!showConfirm)} className={eyeBtn} aria-label="Toggle">
              {showConfirm ? <Eye className="w-[16px] h-[16px]" /> : <EyeOff className="w-[16px] h-[16px]" />}
            </button>
          </div>

          {confirmPw.length > 0 && !confirmMatch && (
            <p className="mt-1.5 text-[11px] text-[#D45060] font-semibold">
              Konfirmasi kata sandi tidak cocok
            </p>
          )}
        </div>

        {/* ============ CHECKLIST REALTIME ============ */}
        <ul className="space-y-1.5 mt-3 mb-6">
          {ruleStatus.map((r) => (
            <li key={r.key} className="flex items-center gap-2">
              {r.passed ? (
                <CheckCircle2 className="w-[14px] h-[14px] text-[#2E9C52] shrink-0" strokeWidth={2.2} />
              ) : (
                <Circle className="w-[14px] h-[14px] text-[#797777] shrink-0" strokeWidth={2} />
              )}
              <span className={`text-[12px] font-medium ${r.passed ? 'text-[#2E9C52]' : 'text-[#797777]'}`}>
                {r.label}
              </span>
            </li>
          ))}
        </ul>

        {/* ============ TOMBOL ============ */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className={`h-[38px] px-6 rounded-[10px] text-[13px] font-bold transition-all text-white ${
              loading
                ? 'bg-[#D45060]/60 cursor-not-allowed'
                : 'bg-[#D45060] hover:bg-[#c44454] cursor-pointer active:scale-[0.98]'
            }`}
          >
            {loading ? 'Menyimpan...' : 'Simpan Kata Sandi Baru'}
          </button>
        </div>
      </div>

      {/* ============ TOAST ============ */}
      {toast && (
        <Toast
          type={toast.type}
          title={toast.title}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
}