"use client";

import type { ReactNode } from "react";
import {
  CalendarRange,
  MapPinned,
  MoonStar,
  RotateCcw,
  SunMedium,
  Wallet,
} from "lucide-react";
import { formatKRW, nightDayLabel } from "@/lib/category";
import type { TripMeta } from "@/lib/types";

type AppHeaderProps = {
  trip: TripMeta;
  totalSpend: number;
  dark: boolean;
  onToggleTheme: () => void;
  onReset: () => void;
  onRename: (name: string) => void;
};

export default function AppHeader({
  trip,
  totalSpend,
  dark,
  onToggleTheme,
  onReset,
  onRename,
}: AppHeaderProps) {
  const { label } = nightDayLabel(trip.startDate, trip.endDate);

  return (
    <header className="border-b border-zinc-200 bg-white/80 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-4 px-4 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-6">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-sky-500">
            Travel & Memory Log
          </p>
          <input
            value={trip.name}
            onChange={(e) => onRename(e.target.value)}
            className="mt-1 w-full max-w-md bg-transparent text-2xl font-semibold tracking-tight text-zinc-900 outline-none dark:text-zinc-50"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <SummaryChip
            icon={<MapPinned className="h-4 w-4" />}
            label="여행지"
            value={trip.name}
          />
          <SummaryChip
            icon={<CalendarRange className="h-4 w-4" />}
            label="전체 일정"
            value={`${label} · ${trip.startDate.replaceAll("-", ".")}–${trip.endDate.slice(5).replace("-", ".")}`}
          />
          <SummaryChip
            icon={<Wallet className="h-4 w-4" />}
            label="총 지출"
            value={formatKRW(totalSpend)}
          />
          <button
            type="button"
            onClick={onToggleTheme}
            className="rounded-full border border-zinc-200 p-2 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            aria-label="테마 전환"
          >
            {dark ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            샘플 복원
          </button>
        </div>
      </div>
    </header>
  );
}

function SummaryChip({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2 rounded-2xl border border-zinc-200 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900">
      <span className="text-sky-500">{icon}</span>
      <div>
        <p className="text-[10px] uppercase tracking-wide text-zinc-500">{label}</p>
        <p className="text-sm font-semibold leading-tight">{value}</p>
      </div>
    </div>
  );
}
