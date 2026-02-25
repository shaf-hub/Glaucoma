export interface ScreeningResult {
  id: string;
  timestamp: number;
  imageName: string;
  imageUrl: string;
  prediction: "healthy" | "glaucoma_risk";
  confidence: number;
  cdRatio: number;
  rimThinning: string;
  discAsymmetry: string;
  processingSteps: ProcessingStep[];
}

export interface ProcessingStep {
  label: string;
  status: "pending" | "processing" | "complete";
  duration?: number;
}

export interface AnalysisState {
  status: "idle" | "uploading" | "preprocessing" | "analyzing" | "generating_heatmap" | "complete" | "error";
  progress: number;
  currentStep: string;
  result: ScreeningResult | null;
  uploadedImage: string | null;
  uploadedFileName: string | null;
}

export interface GlaucomaFact {
  title: string;
  description: string;
  icon: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ScreeningHistoryEntry {
  id: string;
  timestamp: number;
  imageName: string;
  prediction: "healthy" | "glaucoma_risk";
  confidence: number;
}
