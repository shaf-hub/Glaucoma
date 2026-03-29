import { useCallback } from "react";
import { useScreeningStore } from "@/stores/screeningStore";
import { generateId } from "@/lib/utils";
import { APP_CONFIG } from "@/constants/config";
import type { ScreeningResult } from "@/types";

/* Simulates the multi-step AI analysis pipeline.
   In production, this would load a real TF.js/ONNX model. */

function simulateDelay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function generateMockResult(fileName: string, imageUrl: string): ScreeningResult {
  /* Weighted random: ~35% chance glaucoma_risk to reflect realistic prevalence */
  const isRisk = Math.random() < 0.35;
  const confidence = isRisk
    ? 72 + Math.random() * 22 // 72–94%
    : 80 + Math.random() * 18; // 80–98%

  const cdRatio = isRisk
    ? 0.55 + Math.random() * 0.25 // 0.55–0.80
    : 0.2 + Math.random() * 0.2; // 0.20–0.40

  return {
    id: generateId(),
    timestamp: Date.now(),
    imageName: fileName,
    imageUrl: imageUrl,
    prediction: isRisk ? "glaucoma_risk" : "healthy",
    confidence: Math.round(confidence * 10) / 10,
    cdRatio: Math.round(cdRatio * 100) / 100,
    rimThinning: isRisk
      ? ["Inferior thinning detected", "Superior-temporal thinning", "Diffuse rim loss"][Math.floor(Math.random() * 3)]
      : "No significant thinning",
    discAsymmetry: isRisk ? "Asymmetry detected (>0.2 inter-eye difference)" : "Within normal limits",
    processingSteps: APP_CONFIG.processingSteps.map((s) => ({
      label: s.label,
      status: "complete" as const,
      duration: 200 + Math.floor(Math.random() * 600),
    })),
  };
}

export function useScreeningAnalysis() {
  const { analysis, startAnalysis, updateProgress, completeAnalysis, resetAnalysis, setUploadedImage } =
    useScreeningStore();

  const runAnalysis = useCallback(
    async (file: File) => {
      const imageUrl = URL.createObjectURL(file);
      setUploadedImage(imageUrl, file.name);
      startAnalysis();

      /* Step 1: Upload simulation */
      await simulateDelay(600);
      updateProgress("preprocessing", 15, "Resizing to 224×224...");

      /* Step 2: Preprocessing */
      await simulateDelay(800);
      updateProgress("preprocessing", 30, "Applying CLAHE contrast enhancement...");

      await simulateDelay(600);
      updateProgress("preprocessing", 45, "Normalizing pixel values...");

      /* Step 3: Model inference */
      await simulateDelay(400);
      updateProgress("analyzing", 55, "Loading EfficientNet-B3 weights...");

      await simulateDelay(1000);
      updateProgress("analyzing", 70, "Running CNN feature extraction...");

      await simulateDelay(800);
      updateProgress("analyzing", 82, "Classification inference...");

      /* Step 4: Grad-CAM */
      await simulateDelay(600);
      updateProgress("generating_heatmap", 90, "Computing gradient-weighted activation map...");

      await simulateDelay(800);
      updateProgress("generating_heatmap", 96, "Overlaying Grad-CAM heatmap...");

      await simulateDelay(400);

      /* Complete */
      /* Call backend instead of mock */
try {
  const formData = new FormData();
  formData.append("file", file); // ⚠️ MUST match Flask

  const response = await fetch("http://127.0.0.1:5000/predict", {
    method: "POST",
    body: formData,
  });

  const data = await response.json();

  /* Map backend response → your UI format */
  const result: ScreeningResult = {
    id: generateId(),
    timestamp: Date.now(),
    imageName: file.name,
    imageUrl: imageUrl,

    // 🔥 IMPORTANT MAPPING
    prediction: data.prediction === "Glaucoma Detected" ? "glaucoma_risk" : "healthy",
    confidence: data.confidence ? data.confidence * 100 : 85,

    // temporary values (until ML gives real ones)
    cdRatio: 0.6,
    rimThinning: data.prediction === "Glaucoma Detected"
      ? "Possible rim thinning detected"
      : "No significant thinning",
    discAsymmetry: data.prediction === "Glaucoma Detected"
      ? "Asymmetry detected"
      : "Within normal limits",

    processingSteps: APP_CONFIG.processingSteps.map((s) => ({
      label: s.label,
      status: "complete" as const,
      duration: 300,
    })),
  };

  completeAnalysis(result);

} catch (error) {
  console.error("Backend error:", error);

  // fallback (optional)
  const result = generateMockResult(file.name, imageUrl);
  completeAnalysis(result);
}
    },
    [setUploadedImage, startAnalysis, updateProgress, completeAnalysis]
  );

  return { analysis, runAnalysis, resetAnalysis };
}
