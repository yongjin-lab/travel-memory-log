"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useState } from "react";
import AppHeader from "@/components/AppHeader";
import EntryForm from "@/components/EntryForm";
import TimelineList from "@/components/TimelineList";
import { loadState, resetState, saveState } from "@/lib/storage";
import { SAMPLE_STATE } from "@/lib/mock-data";
import type { LogEntry, PersistedState } from "@/lib/types";

const TripMap = dynamic(() => import("@/components/TripMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center text-sm text-zinc-500">
      지도를 불러오는 중…
    </div>
  ),
});

const THEME_KEY = "travel-memory-log:theme";

export default function TravelDiaryApp() {
  const [state, setState] = useState<PersistedState>(SAMPLE_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(
    SAMPLE_STATE.entries[0]?.id ?? null,
  );
  const [flyNonce, setFlyNonce] = useState(0);
  const [pickMode, setPickMode] = useState(false);
  const [pendingCoord, setPendingCoord] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const loaded = loadState();
    setState(loaded);
    setSelectedId(loaded.entries[0]?.id ?? null);
    const theme = window.localStorage.getItem(THEME_KEY);
    const nextDark = theme ? theme === "dark" : true;
    setDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveState(state);
  }, [state, hydrated]);

  const totalSpend = useMemo(
    () => state.entries.reduce((sum, e) => sum + e.amount, 0),
    [state.entries],
  );

  const selectEntry = useCallback((id: string) => {
    setSelectedId(id);
    setFlyNonce((n) => n + 1);
  }, []);

  const addEntry = useCallback((payload: Omit<LogEntry, "id">) => {
    const id =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `entry-${Date.now()}`;
    const next: LogEntry = { ...payload, id };
    setState((prev) => ({ ...prev, entries: [...prev.entries, next] }));
    setSelectedId(id);
    setFlyNonce((n) => n + 1);
    setPickMode(false);
  }, []);

  const deleteEntry = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      entries: prev.entries.filter((e) => e.id !== id),
    }));
    setSelectedId((cur) => (cur === id ? null : cur));
  }, []);

  const consumeCoord = useCallback(() => setPendingCoord(null), []);

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <AppHeader
        trip={state.trip}
        totalSpend={totalSpend}
        dark={dark}
        onRename={(name) =>
          setState((prev) => ({ ...prev, trip: { ...prev.trip, name } }))
        }
        onToggleTheme={() => {
          setDark((prev) => {
            const next = !prev;
            document.documentElement.classList.toggle("dark", next);
            window.localStorage.setItem(THEME_KEY, next ? "dark" : "light");
            return next;
          });
        }}
        onReset={() => {
          const restored = resetState();
          setState(restored);
          setSelectedId(restored.entries[0]?.id ?? null);
          setFlyNonce((n) => n + 1);
        }}
      />

      <main className="mx-auto grid min-h-0 w-full max-w-[1600px] flex-1 grid-cols-1 lg:grid-cols-[minmax(360px,42%)_1fr]">
        <section className="flex min-h-0 flex-col gap-4 overflow-y-auto p-4 lg:max-h-[calc(100vh-92px)] lg:p-6">
          <EntryForm
            pickMode={pickMode}
            onTogglePick={() => setPickMode((v) => !v)}
            pendingCoord={pendingCoord}
            onConsumedCoord={consumeCoord}
            onAdd={addEntry}
          />
          <TimelineList
            entries={state.entries}
            trip={state.trip}
            selectedId={selectedId}
            onSelect={selectEntry}
            onDelete={deleteEntry}
          />
        </section>

        <section className="relative min-h-[420px] overflow-hidden border-t border-zinc-200 lg:min-h-0 lg:border-l lg:border-t-0 dark:border-zinc-800">
          <div className="absolute inset-0">
            {hydrated ? (
              <TripMap
                entries={state.entries}
                selectedId={selectedId}
                flyNonce={flyNonce}
                pickMode={pickMode}
                dark={dark}
                onPick={(lat, lng) => {
                  setPendingCoord({ lat, lng });
                  setPickMode(true);
                }}
                onSelect={selectEntry}
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-zinc-500">
                지도를 준비하는 중…
              </div>
            )}
          </div>
          {pickMode ? (
            <div className="pointer-events-none absolute left-4 top-4 z-[1000] rounded-full bg-sky-500 px-3 py-1.5 text-xs font-medium text-white shadow">
              지도를 클릭하면 위도/경도가 입력됩니다
            </div>
          ) : null}
        </section>
      </main>
    </div>
  );
}
