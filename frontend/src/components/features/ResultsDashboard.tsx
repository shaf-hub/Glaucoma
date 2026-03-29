import { ShieldCheck, ShieldAlert, Activity, Target, Diff, RotateCcw } from "lucide-react";
import type { ScreeningResult } from "@/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import ConfidenceGauge from "./ConfidenceGauge";
import GradCamOverlay from "./GradCamOverlay";
import DisclaimerBanner from "./DisclaimerBanner";

interface ResultsDashboardProps {
  result: ScreeningResult;
  onNewScreening: () => void;
}

export default function ResultsDashboard({ result, onNewScreening }: ResultsDashboardProps) {
  const isHealthy = result.prediction === "healthy";

  return (
    <div className="animate-fade-in space-y-6">
      {/* Prediction header */}
      <div
        className={cn(
          "flex flex-col items-center gap-4 rounded-2xl p-6 text-center sm:flex-row sm:text-left",
          isHealthy ? "bg-healthy-light border border-healthy/20" : "bg-risk-light border border-risk/20"
        )}
      >
        <div
          className={cn(
            "flex size-14 items-center justify-center rounded-full",
            isHealthy ? "bg-healthy/10 text-healthy" : "bg-risk/10 text-risk"
          )}
        >
          {isHealthy ? <ShieldCheck className="size-7" /> : <ShieldAlert className="size-7" />}
        </div>
        <div className="flex-1">
          <h2
            className={cn(
              "font-display text-xl font-bold",
              isHealthy ? "text-healthy" : "text-risk"
            )}
          >
            {isHealthy ? "Healthy — No Glaucoma Indicators Detected" : "Glaucoma Risk — Referral Recommended"}
          </h2>
          <p className="mt-1 text-sm text-navy-light">
            {isHealthy
              ? "The optic disc appears within normal limits. Continue routine monitoring as recommended."
              : "Structural changes consistent with glaucomatous damage detected. Comprehensive ophthalmologic evaluation recommended."}
          </p>
        </div>
      </div>

      {/* Main dashboard grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Grad-CAM */}
        <div className="lg:col-span-7">
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <h3 className="mb-3 font-display text-sm font-semibold text-navy">
              Grad-CAM Activation Map
            </h3>
            <GradCamOverlay imageUrl={result.imageUrl} prediction={result.prediction} />
          </div>
        </div>

        {/* Right: Metrics */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          {/* Confidence */}
          <div className="flex items-center gap-6 rounded-xl border border-border bg-card p-5 shadow-sm">
            <ConfidenceGauge value={result.confidence} prediction={result.prediction} size={130} />
            <div>
              <p className="font-display text-sm font-semibold text-navy">Model Confidence</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Based on EfficientNet-B3 trained on 15k+ labeled fundus images
              </p>
            </div>
          </div>

          {/* Clinical metrics */}
          <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <h3 className="mb-4 font-display text-sm font-semibold text-navy">Clinical Indicators</h3>
            <div className="space-y-3">
              <MetricRow
                icon={<Target className="size-4" />}
                label="Cup-to-Disc Ratio"
                value={result.cdRatio.toFixed(2)}
                status={result.cdRatio > 0.6 ? "warning" : result.cdRatio > 0.5 ? "caution" : "normal"}
              />
              <MetricRow
                icon={<Activity className="size-4" />}
                label="Rim Thinning"
                value={result.rimThinning}
                status={result.rimThinning.includes("thinning") || result.rimThinning.includes("loss") ? "warning" : "normal"}
              />
              <MetricRow
                icon={<Diff className="size-4" />}
                label="Disc Asymmetry"
                value={result.discAsymmetry}
                status={result.discAsymmetry.includes("detected") ? "warning" : "normal"}
              />
            </div>
          </div>

          {/* Processing details */}
          <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <h3 className="mb-3 font-display text-sm font-semibold text-navy">Processing Pipeline</h3>
            <div className="space-y-1.5">
              {result.processingSteps.map((step, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">{step.label}</span>
                  <span className="tabular-nums text-navy-light">{step.duration}ms</span>
                </div>
              ))}
              <div className="mt-2 border-t border-border pt-2 flex items-center justify-between text-xs font-semibold">
                <span className="text-navy">Total</span>
                <span className="tabular-nums text-clinical-teal">
                  {result.processingSteps.reduce((a, s) => a + (s.duration || 0), 0)}ms
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <DisclaimerBanner />

      <div className="flex justify-center">
        <Button
          onClick={onNewScreening}
          className="gap-2 bg-clinical-teal hover:bg-clinical-teal-dark font-display text-sm font-semibold"
        >
          <RotateCcw className="size-4" />
          New Screening
        </Button>
      </div>
    </div>
  );
}

function MetricRow({
  icon,
  label,
  value,
  status,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  status: "normal" | "caution" | "warning";
}) {
  const colorMap = {
    normal: "text-healthy bg-healthy-light",
    caution: "text-warn bg-warn-light",
    warning: "text-risk bg-risk-light",
  };

  return (
    <div className="flex items-start gap-3">
      <div className={cn("mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md", colorMap[status])}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <p className="text-sm font-semibold text-navy truncate">{value}</p>
      </div>
    </div>
  );
}
