import { useCallback } from "react";
import { useScreeningAnalysis } from "@/hooks/useScreeningAnalysis";
import ImageUploader from "@/components/features/ImageUploader";
import AnalysisProgress from "@/components/features/AnalysisProgress";
import ResultsDashboard from "@/components/features/ResultsDashboard";
import ScreeningHistory from "@/components/features/ScreeningHistory";
import DisclaimerBanner from "@/components/features/DisclaimerBanner";
import { APP_CONFIG } from "@/constants/config";
import { Scan, Info } from "lucide-react";

export default function ScreeningPage() {
  const { analysis, runAnalysis, resetAnalysis } = useScreeningAnalysis();
  const isIdle = analysis.status === "idle";
  const isProcessing = !isIdle && analysis.status !== "complete" && analysis.status !== "error";
  const isComplete = analysis.status === "complete";

  const handleFileSelected = useCallback(
    (file: File) => {
      runAnalysis(file);
    },
    [runAnalysis]
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 lg:px-8 lg:py-8">
      {/* Page header */}
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy">Fundus Image Screening</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Upload a retinal fundus photograph for AI-assisted glaucoma risk assessment
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2">
          <Scan className="size-4 text-clinical-teal" />
          <span className="text-xs font-medium text-navy">{APP_CONFIG.modelInfo.name}</span>
          <span className="text-xs text-muted-foreground">· {APP_CONFIG.modelInfo.accuracy}% acc.</span>
        </div>
      </div>

      {/* Main layout */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Main content area */}
        <div className="lg:col-span-8 xl:col-span-9">
          {isIdle && (
            <div className="space-y-6">
              <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <h2 className="mb-4 font-display text-base font-semibold text-navy">Upload Fundus Image</h2>
                <ImageUploader onFileSelected={handleFileSelected} />
              </div>

              {/* Instructions card */}
              <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-clinical-teal/10 text-clinical-teal">
                    <Info className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-navy">Image Requirements</h3>
                    <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-clinical-teal" />
                        Retinal fundus photograph from a fundus camera (e.g., Topcon, Canon, Zeiss)
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-clinical-teal" />
                        JPEG or PNG format, maximum 10 MB file size
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-clinical-teal" />
                        Image should clearly show the posterior pole including the optic disc
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-risk" />
                        <span className="font-medium text-navy">
                          Normal eye photos, selfies, or phone camera images are NOT supported
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <DisclaimerBanner />
            </div>
          )}

          {isProcessing && (
            <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="grid gap-6 md:grid-cols-2">
                {/* Uploaded image preview */}
                <div>
                  <h3 className="mb-3 font-display text-sm font-semibold text-navy">Uploaded Image</h3>
                  <div className="relative overflow-hidden rounded-xl border border-border bg-black">
                    {analysis.uploadedImage && (
                      <img
                        src={analysis.uploadedImage}
                        alt="Fundus being analyzed"
                        className="block w-full object-contain"
                        style={{ maxHeight: 360 }}
                      />
                    )}
                    {/* Scanning overlay */}
                    <div className="absolute inset-0 overflow-hidden">
                      <div className="animate-scan h-0.5 w-full bg-gradient-to-r from-transparent via-clinical-teal to-transparent opacity-70" />
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground truncate">
                    {analysis.uploadedFileName}
                  </p>
                </div>
                {/* Progress */}
                <AnalysisProgress analysis={analysis} />
              </div>
            </div>
          )}

          {isComplete && analysis.result && (
            <ResultsDashboard result={analysis.result} onNewScreening={resetAnalysis} />
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 xl:col-span-3">
          <ScreeningHistory />

          {/* Quick info panel */}
          <div className="mt-4 rounded-xl border border-border bg-card p-4 shadow-sm">
            <h3 className="font-display text-sm font-semibold text-navy">About This Tool</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground text-pretty">
              GlaucomaScreen uses a convolutional neural network to analyze retinal fundus
              photographs for structural indicators of glaucoma — including optic disc cupping,
              neuroretinal rim thinning, and disc asymmetry.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground text-pretty">
              All processing runs entirely in your browser. No images are uploaded, stored, or
              shared with any external service.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
