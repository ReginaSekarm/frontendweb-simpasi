'use client';

import { useState } from 'react';
import type { Balita, PemeriksaanForm, ToastState } from '@/types/unggahData';
import { EMPTY_PEMERIKSAAN } from '@/lib/constants/unggahData';
import { checkupService } from '@/services';
import { hitungKondisi } from '@/lib/kondisiBalita';

type SetToast = React.Dispatch<React.SetStateAction<ToastState>>;

const BULAN_MAP: Record<string, string> = {
  Januari: '01', Februari: '02', Maret: '03', April: '04',
  Mei: '05', Juni: '06', Juli: '07', Agustus: '08',
  September: '09', Oktober: '10', November: '11', Desember: '12',
};

const toNum = (v: string): number => {
  const n = parseFloat(String(v).replace(',', '.'));
  return Number.isNaN(n) ? 0 : n;
};

const toNumOrNull = (v: string): number | null => {
  if (v === undefined || v === null || String(v).trim() === '') return null;
  return toNum(v);
};

export function usePemeriksaanForm(setToast: SetToast) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<PemeriksaanForm>(EMPTY_PEMERIKSAAN);
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [babyId, setBabyId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  const openNew = (balita: Balita) => {
    const id = Number((balita as unknown as { id?: number }).id);
    setBabyId(Number.isInteger(id) && id > 0 ? id : null);
    setForm({
      ...EMPTY_PEMERIKSAAN,
      nama: balita.nama,
      jenisKelamin: balita.jenisKelamin,
      usia: balita.usia,
      tempatLahir: balita.tempatLahir,
      tanggalLahir: balita.tanggalLahir,
      namaOrtu: balita.namaOrtu,
      email: balita.email,
      bahanMakanan: [],
    });
    setErrors({});
    setOpen(true);
  };

  const handleChange = (field: keyof PemeriksaanForm, value: string | string[]) => {
    let autoUpdatedKondisi = false;

    setForm((prev) => {
      const next = { ...prev, [field]: value };

      if (
        (field === 'tb' ||
          field === 'lila' ||
          field === 'usia' ||
          field === 'jenisKelamin') &&
        typeof value === 'string'
      ) {
        const kondisiOtomatis = hitungKondisi({
          usia: next.usia,
          jenisKelamin: next.jenisKelamin,
          tb: next.tb,
          lila: next.lila,
        });

        if (kondisiOtomatis) {
          next.kondisi = kondisiOtomatis;
          autoUpdatedKondisi = true;
        } else if (field === 'tb') {
          next.kondisi = EMPTY_PEMERIKSAAN.kondisi;
        }
      }

      return next;
    });

    if (errors[field] || (autoUpdatedKondisi && errors.kondisi)) {
      setErrors((prev) => ({
        ...prev,
        [field]: false,
        ...(autoUpdatedKondisi ? { kondisi: false } : {}),
      }));
    }
  };

  const handleToggleBahan = (bahan: string) => {
    setForm((prev) => {
      const isActive = prev.bahanMakanan.includes(bahan);
      return {
        ...prev,
        bahanMakanan: isActive
          ? prev.bahanMakanan.filter((b) => b !== bahan)
          : [...prev.bahanMakanan, bahan],
      };
    });
  };

  const parseToSQLDate = (dateStr: string): string => {
    if (!dateStr) return new Date().toISOString().split('T')[0];
    if (dateStr.includes('-')) return dateStr;

    const parts = dateStr.trim().split(' ');
    if (parts.length === 3 && BULAN_MAP[parts[1]]) {
      const day = parts[0].padStart(2, '0');
      const month = BULAN_MAP[parts[1]];
      const year = parts[2];
      return `${year}-${month}-${day}`;
    }
    return new Date().toISOString().split('T')[0];
  };

  const handleSave = async () => {
    if (saving) return;

    const required: (keyof PemeriksaanForm)[] = [
      'nama', 'jenisKelamin', 'usia', 'tempatLahir', 'tanggalLahir', 'namaOrtu', 'email',
      'bb', 'tb', 'lk', 'lila', 'tanggalPemeriksaan',
    ];
    const errs: Record<string, boolean> = {};
    required.forEach((f) => {
      if (!form[f] || String(form[f]).trim() === '') errs[f] = true;
    });

    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setToast({
        visible: true,
        type: 'error',
        title: 'Data Belum Lengkap',
        message: 'Mohon lengkapi semua kolom yang wajib diisi sebelum menyimpan',
      });
      return;
    }

    if (babyId === null) {
      setToast({
        visible: true,
        type: 'error',
        title: 'Gagal',
        message: 'Data balita tidak ditemukan.',
      });
      return;
    }

    const matchAge = String(form.usia).match(/\d+/);
    const babyAgeMonths = matchAge ? parseInt(matchAge[0], 10) : 0;

    let conditionStatus: 'normal' | 'berisiko' | 'stunting' = 'normal';
    const kondLower = String(form.kondisi).toLowerCase();
    if (kondLower.includes('berisiko')) conditionStatus = 'berisiko';
    else if (kondLower.includes('stunting')) conditionStatus = 'stunting';

    const payload = {
      babyId,
      babyAgeMonths,
      checkupDate: parseToSQLDate(form.tanggalPemeriksaan),
      weightKg: toNum(form.bb),
      heightCm: toNum(form.tb),
      headCircumferenceCm: toNumOrNull(form.lk),
      lilaCm: toNumOrNull(form.lila),
      kaderNotes: form.catatan || '',
      recommendedFood: Array.isArray(form.bahanMakanan) ? form.bahanMakanan.join(', ') : '',
      conditionStatus,
    };

    setSaving(true);
    try {
      await checkupService.create(payload);
      setOpen(false);
      setToast({
        visible: true,
        type: 'success',
        title: 'Berhasil Disimpan',
        message: 'Data pemeriksaan telah berhasil ditambahkan',
      });
    } catch (err: unknown) {
      setToast({
        visible: true,
        type: 'error',
        title: 'Gagal Menyimpan',
        message:
          err instanceof Error
            ? err.message
            : 'Terjadi kesalahan pada server saat menyimpan.',
      });
    } finally {
      setSaving(false);
    }
  };

  return {
    open,
    setOpen,
    saving,
    form,
    errors,
    openNew,
    handleChange,
    handleToggleBahan,
    handleSave,
  };
}