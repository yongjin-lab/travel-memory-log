"use client";

import { MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { CATEGORIES } from "@/lib/types";
import { CATEGORY_META } from "@/lib/category";
import type { Category, LogEntry } from "@/lib/types";

type Draft = {
  placeName: string;
  visitedAt: string;
  category: Category;
  amount: string;
  photoUrl: string;
  memo: string;
  lat: string;
  lng: string;
};

const emptyDraft = (): Draft => ({
  placeName: "",
  visitedAt: new Date().toISOString().slice(0, 16),
  category: "attraction",
  amount: "",
  photoUrl: "",
  memo: "",
  lat: "",
  lng: "",
});

type EntryFormProps = {
  pickMode: boolean;
  onTogglePick: () => void;
  pendingCoord: { lat: number; lng: number } | null;
  onConsumedCoord: () => void;
  onAdd: (entry: Omit<LogEntry, "id">) => void;
};

export default function EntryForm({
  pickMode,
  onTogglePick,
  pendingCoord,
  onConsumedCoord,
  onAdd,
}: EntryFormProps) {
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!pendingCoord) return;
    setDraft((prev) => ({
      ...prev,
      lat: pendingCoord.lat.toFixed(5),
      lng: pendingCoord.lng.toFixed(5),
    }));
    onConsumedCoord();
  }, [pendingCoord, onConsumedCoord]);

  function update<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const lat = Number(draft.lat);
    const lng = Number(draft.lng);
    const amount = Number(draft.amount || 0);
    if (!draft.placeName.trim()) {
      setError("장소명을 입력해 주세요.");
      return;
    }
    if (!draft.visitedAt) {
      setError("방문 날짜/시간을 선택해 주세요.");
      return;
    }
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
      setError("위도/경도를 입력하거나 지도를 클릭해 주세요.");
      return;
    }
    if (!Number.isFinite(amount) || amount < 0) {
      setError("지출 금액을 확인해 주세요.");
      return;
    }

    onAdd({
      placeName: draft.placeName.trim(),
      visitedAt: new Date(draft.visitedAt).toISOString(),
      category: draft.category,
      amount,
      photoUrl: draft.photoUrl.trim() || undefined,
      memo: draft.memo.trim(),
      lat,
      lng,
    });
    setDraft(emptyDraft());
    setError(null);
  }

  const field =
    "w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-sky-500/40 placeholder:text-zinc-400 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold tracking-tight">새 일지 기록</h2>
        <button
          type="button"
          onClick={onTogglePick}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ring-1 transition ${
            pickMode
              ? "bg-sky-500/15 text-sky-300 ring-sky-500/40"
              : "bg-zinc-100 text-zinc-600 ring-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-700"
          }`}
        >
          <MapPin className="h-3.5 w-3.5" />
          {pickMode ? "지도 클릭 중" : "지도에서 위치 지정"}
        </button>
      </div>

      <label className="block space-y-1">
        <span className="text-xs text-zinc-500">장소명</span>
        <input
          className={field}
          value={draft.placeName}
          onChange={(e) => update("placeName", e.target.value)}
          placeholder="예: 성산일출봉"
        />
      </label>

      <div className="grid grid-cols-2 gap-2">
        <label className="block space-y-1">
          <span className="text-xs text-zinc-500">방문 날짜/시간</span>
          <input
            type="datetime-local"
            className={field}
            value={draft.visitedAt}
            onChange={(e) => update("visitedAt", e.target.value)}
          />
        </label>
        <label className="block space-y-1">
          <span className="text-xs text-zinc-500">카테고리</span>
          <select
            className={field}
            value={draft.category}
            onChange={(e) => update("category", e.target.value as Category)}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {CATEGORY_META[c].label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <label className="block space-y-1">
          <span className="text-xs text-zinc-500">지출 금액 (원)</span>
          <input
            type="number"
            min={0}
            className={field}
            value={draft.amount}
            onChange={(e) => update("amount", e.target.value)}
            placeholder="0"
          />
        </label>
        <label className="block space-y-1">
          <span className="text-xs text-zinc-500">사진 URL (선택)</span>
          <input
            className={field}
            value={draft.photoUrl}
            onChange={(e) => update("photoUrl", e.target.value)}
            placeholder="https://..."
          />
        </label>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <label className="block space-y-1">
          <span className="text-xs text-zinc-500">위도 (Latitude)</span>
          <input
            className={field}
            value={draft.lat}
            onChange={(e) => update("lat", e.target.value)}
            placeholder="33.45810"
          />
        </label>
        <label className="block space-y-1">
          <span className="text-xs text-zinc-500">경도 (Longitude)</span>
          <input
            className={field}
            value={draft.lng}
            onChange={(e) => update("lng", e.target.value)}
            placeholder="126.94250"
          />
        </label>
      </div>

      <label className="block space-y-1">
        <span className="text-xs text-zinc-500">상세 메모</span>
        <textarea
          rows={3}
          className={`${field} resize-none`}
          value={draft.memo}
          onChange={(e) => update("memo", e.target.value)}
          placeholder="그날의 장면, 맛, 동선을 남겨 보세요."
        />
      </label>

      {error ? <p className="text-xs text-rose-400">{error}</p> : null}

      <button
        type="submit"
        className="w-full rounded-xl bg-sky-500 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-400"
      >
        타임라인에 추가
      </button>
    </form>
  );
}
