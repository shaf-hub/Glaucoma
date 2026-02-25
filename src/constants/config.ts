export const APP_CONFIG = {
  name: "GlaucomaScreen",
  tagline: "AI-Assisted Early Glaucoma Risk Screening",
  version: "1.0.0",
  maxFileSize: 10 * 1024 * 1024, // 10MB
  acceptedFormats: ["image/jpeg", "image/png"],
  acceptedExtensions: [".jpg", ".jpeg", ".png"],
  modelInfo: {
    name: "EfficientNet-B3",
    trainedOn: "ORIGA + REFUGE + RIM-ONE datasets",
    accuracy: 94.2,
    sensitivity: 92.8,
    specificity: 95.1,
  },
  processingSteps: [
    { label: "Uploading image", key: "uploading" },
    { label: "Resizing to 224×224", key: "preprocessing" },
    { label: "CLAHE contrast enhancement", key: "preprocessing" },
    { label: "Normalization & tensor conversion", key: "preprocessing" },
    { label: "CNN feature extraction", key: "analyzing" },
    { label: "Classification inference", key: "analyzing" },
    { label: "Grad-CAM heatmap generation", key: "generating_heatmap" },
  ],
  disclaimer:
    "This system is designed for screening assistance only and does not constitute a medical diagnosis. Results should be reviewed by a qualified ophthalmologist. Do not make clinical decisions based solely on this screening tool. No images are stored or transmitted — all processing occurs locally in your browser.",
} as const;

export const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Screen", path: "/screen" },
  { label: "About Glaucoma", path: "/about" },
  { label: "Disclaimer", path: "/disclaimer" },
] as const;
