import { formatTimestamp } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { ShieldCheck, ShieldAlert, Clock, Trash2 } from "lucide-react";
import type { ScreeningHistoryEntry } from "@/types";
import { useScreeningStore } from "@/stores/screeningStore";
import { MOCK_HISTORY } from "@/constants/mockData";

export default function ScreeningHistory() {
  const { history, clearHistory } = useScreeningStore();
  const displayHistory = history.length > 0 ? history : MOCK_HISTORY;

  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-display text-sm font-semibold text-navy">Screening History</h3>
        {history.length > 0 && (
          <button
            onClick={clearHistory}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-risk transition-colors"
            aria-label="Clear history"
          >
            <Trash2 className="size-3" />
            Clear
          </button>
        )}
      </div>
      <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
        {displayHistory.map((entry) => {
          const isHealthy = entry.prediction === "healthy";
          return (
            <div
              key={entry.id}
              className="flex items-center gap-3 rounded-lg border border-border/60 px-3 py-2.5 transition-colors hover:bg-muted/30"
            >
              <div
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-md",
                  isHealthy ? "bg-healthy-light text-healthy" : "bg-risk-light text-risk"
                )}
              >
                {isHealthy ? <ShieldCheck className="size-4" /> : <ShieldAlert className="size-4" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="truncate text-xs font-medium text-navy">{entry.imageName}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span
                    className={cn(
                      "text-[11px] font-semibold",
                      isHealthy ? "text-healthy" : "text-risk"
                    )}
                  >
                    {isHealthy ? "Healthy" : "Risk"} · {entry.confidence}%
                  </span>
                  <span className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
                    <Clock className="size-2.5" />
                    {formatTimestamp(entry.timestamp)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {history.length === 0 && (
        <p className="mt-2 text-center text-[11px] text-muted-foreground">Sample data shown · Start screening to see your results</p>
      )}
    </div>
  );
}
