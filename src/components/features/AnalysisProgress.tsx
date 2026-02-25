import { CheckCircle2, Loader2, Circle } from "lucide-react";
import { APP_CONFIG } from "@/constants/config";
import type { AnalysisState } from "@/types";
import { cn } from "@/lib/utils";

interface AnalysisProgressProps {
  analysis: AnalysisState;
}

function getStepStatus(
  stepKey: string,
  currentStatus: AnalysisState["status"]
): "pending" | "processing" | "complete" {
  const order = ["uploading", "preprocessing", "analyzing", "generating_heatmap", "complete"];
  const currentIdx = order.indexOf(currentStatus);
  const stepIdx = order.indexOf(stepKey);

  if (currentStatus === "complete") return "complete";
  if (stepKey === currentStatus) return "processing";
  if (stepIdx < currentIdx) return "complete";
  return "pending";
}

export default function AnalysisProgress({ analysis }: AnalysisProgressProps) {
  const { status, progress, currentStep } = analysis;

  return (
    <div className="flex flex-col gap-6">
      {/* Progress bar */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="font-display text-sm font-semibold text-navy">Analysis in Progress</p>
          <span className="tabular-nums text-sm font-semibold text-clinical-teal">{Math.round(progress)}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-gradient-to-r from-clinical-teal to-clinical-teal-light transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground">{currentStep}</p>
      </div>

      {/* Steps list */}
      <div className="space-y-2">
        {APP_CONFIG.processingSteps.map((step, i) => {
          const stepStatus = getStepStatus(step.key, status);
          return (
            <div
              key={i}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                stepStatus === "processing" && "bg-clinical-teal/5",
                stepStatus === "complete" && "opacity-70"
              )}
            >
              {stepStatus === "complete" ? (
                <CheckCircle2 className="size-4 text-healthy" />
              ) : stepStatus === "processing" ? (
                <Loader2 className="size-4 animate-spin text-clinical-teal" />
              ) : (
                <Circle className="size-4 text-muted-foreground/40" />
              )}
              <span
                className={cn(
                  stepStatus === "processing" ? "font-medium text-navy" : "text-muted-foreground"
                )}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
