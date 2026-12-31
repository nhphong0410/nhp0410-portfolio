'use client';

import { useEffect, useState } from 'react';
import {
  PALETTE_STORAGE_KEY,
  DEFAULT_PALETTE,
} from '@/constants/palette';

export function PalettePicker() {
  const [open, setOpen] = useState(false);
  const [palette, setPalette] = useState(DEFAULT_PALETTE);

  // Đọc màu đã lưu sau khi mount, tránh lệch giữa server và client
  useEffect(() => {
    queueMicrotask(() => {
      try {
        const saved = JSON.parse(
          localStorage.getItem(PALETTE_STORAGE_KEY) ?? 'null',
        );
        if (saved) setPalette(saved);
      } catch {}
    });
  }, []);

  // Áp dụng màu vào biến CSS trên <html>
  useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty('--color-primary', palette.primary);
    root.setProperty('--color-secondary', palette.secondary);
  }, [palette]);

  function update(next: typeof palette) {
    setPalette(next);
    try {
      localStorage.setItem(PALETTE_STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Chọn màu"
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 rounded-full border border-neutral-700 px-3 py-1.5 text-sm font-semibold"
      >
        <span
          className="h-3 w-3 rounded-full"
          style={{ background: palette.primary }}
        />
        <span
          className="h-3 w-3 rounded-full"
          style={{ background: palette.secondary }}
        />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-10 mt-2 flex min-w-[200px] flex-col gap-3 rounded-xl border border-neutral-700 bg-neutral-900 p-4">
          <label className="flex items-center justify-between gap-3 text-sm text-neutral-400">
            Màu chính
            <input
              type="color"
              value={palette.primary}
              onChange={(e) => update({ ...palette, primary: e.target.value })}
              className="h-8 w-8 cursor-pointer border-0 bg-transparent p-0"
            />
          </label>
          <label className="flex items-center justify-between gap-3 text-sm text-neutral-400">
            Màu phụ
            <input
              type="color"
              value={palette.secondary}
              onChange={(e) =>
                update({ ...palette, secondary: e.target.value })
              }
              className="h-8 w-8 cursor-pointer border-0 bg-transparent p-0"
            />
          </label>
        </div>
      )}
    </div>
  );
}
