import type { GlaucomaFact, FAQ, ScreeningHistoryEntry } from "@/types";

export const GLAUCOMA_FACTS: GlaucomaFact[] = [
  {
    title: "The Silent Thief of Sight",
    description:
      "Glaucoma is the leading cause of irreversible blindness worldwide, affecting over 80 million people. It often progresses without noticeable symptoms until significant vision loss occurs.",
    icon: "eye-off",
  },
  {
    title: "Optic Nerve Damage",
    description:
      "Glaucoma damages the optic nerve, typically due to elevated intraocular pressure (IOP). The optic disc develops characteristic cupping as nerve fibers are lost progressively.",
    icon: "activity",
  },
  {
    title: "Cup-to-Disc Ratio",
    description:
      "The CDR is a key clinical metric. A healthy eye typically has a CDR of 0.3 or less. Ratios above 0.6 may indicate glaucomatous damage and warrant further evaluation.",
    icon: "target",
  },
  {
    title: "Early Detection Saves Vision",
    description:
      "While glaucoma damage cannot be reversed, early detection and treatment can slow or halt progression. Regular screening is critical, especially for high-risk populations.",
    icon: "shield-check",
  },
  {
    title: "Risk Factors",
    description:
      "Major risk factors include age over 60, family history of glaucoma, high myopia, African or Hispanic ancestry, diabetes, and prolonged corticosteroid use.",
    icon: "alert-triangle",
  },
  {
    title: "Fundus Photography",
    description:
      "Retinal fundus imaging captures detailed photographs of the back of the eye, allowing AI systems to detect subtle structural changes in the optic disc that may indicate glaucoma.",
    icon: "camera",
  },
];

export const SCREENING_STEPS = [
  {
    step: 1,
    title: "Upload Fundus Image",
    description:
      "Upload a retinal fundus photograph captured by a fundus camera. Standard eye photos, selfies, or phone camera images are not supported.",
    icon: "upload",
  },
  {
    step: 2,
    title: "AI Preprocessing",
    description:
      "The image is resized to 224×224px, contrast-enhanced using CLAHE, and normalized to match the model's training distribution.",
    icon: "settings",
  },
  {
    step: 3,
    title: "CNN Analysis",
    description:
      "An EfficientNet-B3 model trained on 15,000+ labeled fundus images classifies the image as Healthy or Glaucoma Risk with a confidence score.",
    icon: "cpu",
  },
  {
    step: 4,
    title: "Grad-CAM Visualization",
    description:
      "A gradient-weighted class activation map highlights the regions the model focused on — typically the optic disc and neuroretinal rim.",
    icon: "layers",
  },
];

export const FAQS: FAQ[] = [
  {
    question: "What types of images are supported?",
    answer:
      "Only retinal fundus images captured by specialized fundus cameras (e.g., Topcon, Canon, Zeiss) are supported. Standard photographs, selfies, or images from phone cameras will not produce valid results. The image should show the posterior pole of the eye including the optic disc.",
  },
  {
    question: "How accurate is the AI screening?",
    answer:
      "The model achieves 94.2% accuracy, 92.8% sensitivity, and 95.1% specificity on validation datasets (ORIGA, REFUGE, RIM-ONE). Performance may vary on images from different fundus cameras or populations not represented in training data.",
  },
  {
    question: "Is my image data stored or shared?",
    answer:
      "No. All image processing occurs entirely within your web browser using client-side computation. No images are uploaded to any server, stored, or shared with any third party. Your privacy is fully protected.",
  },
  {
    question: "Can this replace a clinical eye exam?",
    answer:
      "Absolutely not. This tool is designed for preliminary screening assistance only. A positive screening result should prompt referral to an ophthalmologist for comprehensive evaluation including IOP measurement, visual field testing, and OCT imaging.",
  },
  {
    question: "What does the Grad-CAM heatmap show?",
    answer:
      "The Grad-CAM (Gradient-weighted Class Activation Mapping) heatmap visualizes which regions of the fundus image most influenced the model's prediction. Red/warm areas indicate high importance — typically the optic disc and neuroretinal rim regions where glaucomatous changes manifest.",
  },
  {
    question: "Who should use this screening tool?",
    answer:
      "This tool is designed for healthcare professionals, ophthalmologists, optometrists, and trained screening camp workers who have access to fundus camera equipment. It can help triage patients in resource-limited settings where specialist access is scarce.",
  },
  {
    question: "What is the Cup-to-Disc Ratio (CDR)?",
    answer:
      "The CDR measures the relative size of the central cup to the total optic disc. A normal CDR is typically ≤0.3. Values above 0.6 may suggest glaucomatous optic neuropathy. The AI model estimates CDR as part of its analysis pipeline.",
  },
  {
    question: "Can I screen multiple patients sequentially?",
    answer:
      "Yes. Each screening is independent and processed locally. Simply upload a new fundus image after reviewing the current result. Previous screenings in the current session are maintained in the screening history panel for reference.",
  },
];

export const MOCK_HISTORY: ScreeningHistoryEntry[] = [
  {
    id: "scr-001",
    timestamp: Date.now() - 3600000 * 2,
    imageName: "patient_fundus_001.jpg",
    prediction: "healthy",
    confidence: 91.3,
  },
  {
    id: "scr-002",
    timestamp: Date.now() - 3600000 * 4,
    imageName: "fundus_right_eye_042.png",
    prediction: "glaucoma_risk",
    confidence: 87.6,
  },
  {
    id: "scr-003",
    timestamp: Date.now() - 3600000 * 6,
    imageName: "retinal_scan_L_019.jpg",
    prediction: "healthy",
    confidence: 95.8,
  },
  {
    id: "scr-004",
    timestamp: Date.now() - 3600000 * 8,
    imageName: "OD_fundus_exam.jpg",
    prediction: "healthy",
    confidence: 88.4,
  },
  {
    id: "scr-005",
    timestamp: Date.now() - 3600000 * 10,
    imageName: "screening_camp_032.png",
    prediction: "glaucoma_risk",
    confidence: 79.2,
  },
];

export const TEAM_STATS = {
  imagesScreened: 12847,
  campsSupported: 234,
  countriesReached: 18,
  avgProcessingTime: "3.2s",
};
