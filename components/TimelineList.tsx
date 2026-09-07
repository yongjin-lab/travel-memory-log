"use client";

import { Clock3, MapPin, Trash2 } from "lucide-react";
import { CATEGORY_META, formatDateTime, formatKRW, toDateKey } from "@/lib/category";
import type { LogEntry, TripMeta } from "@/lib/types";

type TimelineListProps = {
  entries: LogEntry[];
  trip: TripMeta;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
};

function dayIndex(tripStart: string, dateKey: string) {
  const start = new Date(`${tripStart}T00:00:00`);
  const current = new Date(`${dateKey}T00:00:00`);
  return (
    Math.floor((current.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1
  );
}

export default function TimelineList({
  entries,
  trip,
  selectedId,
  onSelect,
  onDelete,
}: TimelineListProps) {
  const grouped = [...entries]
    .sort((a, b) => a.visitedAt.localeCompare(b.visitedAt))
    .reduce<Record<string, LogEntry[]>>((acc, entry) => {
      const key = toDateKey(entry.visitedAt);
      acc[key] ??= [];
      acc[key].push(entry);
      return acc;
    }, {});

  const days = Object.keys(grouped).sort();

  if (days.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500 dark:border-zinc-700">
        아직 기록이 없습니다. 위 폼에서 첫 장소를 남겨 보세요.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {days.map((dateKey) => {
        const dayEntries = grouped[dateKey];
        const daySpend = dayEntries.reduce((sum, e) => sum + e.amount, 0);
        const n = dayIndex(trip.startDate, dateKey);
        const dayLabel = Number.isFinite(n) && n > 0 ? `Day ${n}` : dateKey;

        return (
          <section key={dateKey} className="relative pl-5">
            <div className="absolute bottom-2 left-[7px] top-2 w-px bg-zinc-200 dark:bg-zinc-800" />
            <header className="mb-3 flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-sky-400">
                  {dayLabel}
                </p>
                <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                  {new Date(`${dateKey}T00:00:00`).toLocaleDateString("ko-KR", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    weekday: "short",
                  })}
                </h3>
              </div>
              <p className="text-xs text-zinc-500">{formatKRW(daySpend)}</p>
            </header>

            <div className="space-y-3">
              {dayEntries.map((entry) => {
                const meta = CATEGORY_META[entry.category];
                const active = entry.id === selectedId;
                return (
                  <article
                    key={entry.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => onSelect(entry.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") onSelect(entry.id);
                    }}
                    className={`relative rounded-2xl border p-3 pl-4 transition ${
                      active
                        ? "border-sky-400/60 bg-sky-500/10 shadow-lg shadow-sky-950/20"
                        : "border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-zinc-700"
                    }`}
                  >
                    <span
                      className={`absolute left-[-17px] top-5 h-2.5 w-2.5 rounded-full ring-4 ring-zinc-50 dark:ring-zinc-950 ${meta.dot}`}
                    />
                    <div className="flex items-start gap-3">
                      {entry.photoUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={entry.photoUrl}
                          alt={entry.placeName}
                          className="h-16 w-16 shrink-0 rounded-xl object-cover"
                        />
                      ) : (
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-400 dark:bg-zinc-800">
                          <MapPin className="h-5 w-5" />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="truncate font-medium">{entry.placeName}</p>
                            <p className="mt-0.5 flex items-center gap-1 text-xs text-zinc-500">
                              <Clock3 className="h-3 w-3" />
                              {formatDateTime(entry.visitedAt)}
                            </p>
                          </div>
                          <button
                            type="button"
                            aria-label="기록 삭제"
                            onClick={(e) => {
                              e.stopPropagation();
                              onDelete(entry.id);
                            }}
                            className="rounded-lg p-1 text-zinc-400 hover:bg-rose-500/10 hover:text-rose-400"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ${meta.badge}`}
                          >
                            {meta.label}
                          </span>
                          <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-200">
                            {formatKRW(entry.amount)}
                          </span>
                        </div>
                        {entry.memo ? (
                          <p className="mt-2 line-clamp-2 text-xs leading-5 text-zinc-500 dark:text-zinc-400">
                            {entry.memo}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
