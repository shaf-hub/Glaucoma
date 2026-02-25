import { create } from "zustand";
import type { AnalysisState, ScreeningHistoryEntry, ScreeningResult } from "@/types";
import { generateId } from "@/lib/utils";

interface ScreeningStore {
  analysis: AnalysisState;
  history: ScreeningHistoryEntry[];
  setUploadedImage: (url: string, fileName: string) => void;
  startAnalysis: () => void;
  updateProgress: (status: AnalysisState["status"], progress: number, step: string) => void;
  completeAnalysis: (result: ScreeningResult) => void;
  resetAnalysis: () => void;
  addToHistory: (entry: ScreeningHistoryEntry) => void;
  clearHistory: () => void;
}

const initialAnalysis: AnalysisState = {
  status: "idle",
  progress: 0,
  currentStep: "",
  result: null,
  uploadedImage: null,
  uploadedFileName: null,
};

function loadHistory(): ScreeningHistoryEntry[] {
  const saved = localStorage.getItem("glaucoma_screen_history");
  if (saved) return JSON.parse(saved);
  return [];
}

function saveHistory(history: ScreeningHistoryEntry[]) {
  localStorage.setItem("glaucoma_screen_history", JSON.stringify(history));
}

export const useScreeningStore = create<ScreeningStore>((set, get) => ({
  analysis: initialAnalysis,
  history: loadHistory(),

  setUploadedImage: (url, fileName) =>
    set((state) => ({
      analysis: { ...state.analysis, uploadedImage: url, uploadedFileName: fileName },
    })),

  startAnalysis: () =>
    set((state) => ({
      analysis: { ...state.analysis, status: "uploading", progress: 0, currentStep: "Uploading image..." },
    })),

  updateProgress: (status, progress, step) =>
    set((state) => ({
      analysis: { ...state.analysis, status, progress, currentStep: step },
    })),

  completeAnalysis: (result) => {
    const entry: ScreeningHistoryEntry = {
      id: generateId(),
      timestamp: result.timestamp,
      imageName: result.imageName,
      prediction: result.prediction,
      confidence: result.confidence,
    };
    const newHistory = [entry, ...get().history].slice(0, 50);
    saveHistory(newHistory);
    set({
      analysis: {
        status: "complete",
        progress: 100,
        currentStep: "Analysis complete",
        result,
        uploadedImage: get().analysis.uploadedImage,
        uploadedFileName: get().analysis.uploadedFileName,
      },
      history: newHistory,
    });
  },

  resetAnalysis: () => set({ analysis: initialAnalysis }),

  addToHistory: (entry) => {
    const newHistory = [entry, ...get().history].slice(0, 50);
    saveHistory(newHistory);
    set({ history: newHistory });
  },

  clearHistory: () => {
    localStorage.removeItem("glaucoma_screen_history");
    set({ history: [] });
  },
}));
