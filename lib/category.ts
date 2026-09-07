import type { Category } from "./types";

export const CATEGORY_META: Record<
  Category,
  { label: string; badge: string; dot: string; hex: string }
> = {
  restaurant: {
    label: "식당",
    badge: "bg-amber-500/15 text-amber-300 ring-amber-500/30",
    dot: "bg-amber-400",
    hex: "#fbbf24",
  },
  lodging: {
    label: "숙소",
    badge: "bg-violet-500/15 text-violet-300 ring-violet-500/30",
    dot: "bg-violet-400",
    hex: "#a78bfa",
  },
  attraction: {
    label: "관광지",
    badge: "bg-sky-500/15 text-sky-300 ring-sky-500/30",
    dot: "bg-sky-400",
    hex: "#38bdf8",
  },
  shopping: {
    label: "쇼핑",
    badge: "bg-pink-500/15 text-pink-300 ring-pink-500/30",
    dot: "bg-pink-400",
    hex: "#f472b6",
  },
  transit: {
    label: "이동",
    badge: "bg-emerald-500/15 text-emerald-300 ring-emerald-500/30",
    dot: "bg-emerald-400",
    hex: "#34d399",
  },
};

export function formatKRW(amount: number) {
  return new Intl.NumberFormat("ko-KR", {
    style: "currency",
    currency: "KRW",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDateTime(iso: string) {
  return new Intl.DateTimeFormat("ko-KR", {
    month: "short",
    day: "numeric",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function toDateKey(iso: string) {
  const d = new Date(iso);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function nightDayLabel(startDate: string, endDate: string) {
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  const days =
    Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  const nights = Math.max(days - 1, 0);
  return { days, nights, label: `${nights}박 ${days}일` };
}
