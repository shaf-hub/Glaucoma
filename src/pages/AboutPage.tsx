import {
  EyeOff,
  Activity,
  Target,
  ShieldCheck,
  AlertTriangle,
  Camera,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";
import { GLAUCOMA_FACTS, FAQS } from "@/constants/mockData";
import { cn } from "@/lib/utils";
import glaucomaImg from "@/assets/glaucoma-info.jpg";

const FACT_ICONS: Record<string, React.ReactNode> = {
  "eye-off": <EyeOff className="size-5" />,
  activity: <Activity className="size-5" />,
  target: <Target className="size-5" />,
  "shield-check": <ShieldCheck className="size-5" />,
  "alert-triangle": <AlertTriangle className="size-5" />,
  camera: <Camera className="size-5" />,
};

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-border bg-muted/30">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-4 py-12 lg:grid-cols-12 lg:px-8 lg:py-16">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-clinical-teal">
              Understanding Glaucoma
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold text-navy lg:text-4xl text-balance">
              What Is Glaucoma?
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground text-pretty">
              Glaucoma is a group of progressive optic neuropathies characterized by the degeneration
              of retinal ganglion cells and their axons, resulting in a distinctive pattern of optic
              disc cupping and visual field loss. It is the leading cause of irreversible blindness
              globally, affecting over 80 million people.
            </p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground text-pretty">
              Because the disease progresses silently — often without symptoms until significant
              peripheral vision is lost — early screening through retinal fundus imaging is critical
              for timely intervention and preservation of sight.
            </p>
          </div>
          <div className="lg:col-span-6">
            <img
              src={glaucomaImg}
              alt="Medical illustration of glaucoma"
              className="w-full rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Key Facts */}
      <section className="mx-auto max-w-[1440px] px-4 py-12 lg:px-8 lg:py-16">
        <h2 className="font-display text-2xl font-bold text-navy">Key Facts</h2>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
          Essential information about glaucoma detection, risk factors, and the role of AI-assisted screening.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GLAUCOMA_FACTS.map((fact) => (
            <div
              key={fact.title}
              className="rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex size-10 items-center justify-center rounded-lg bg-clinical-teal/10 text-clinical-teal">
                {FACT_ICONS[fact.icon] || <Activity className="size-5" />}
              </div>
              <h3 className="mt-3 font-display text-base font-semibold text-navy">{fact.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
                {fact.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How AI Screening Works */}
      <section className="border-y border-border bg-muted/20">
        <div className="mx-auto max-w-[1440px] px-4 py-12 lg:px-8 lg:py-16">
          <h2 className="font-display text-2xl font-bold text-navy">How AI Screening Works</h2>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground text-pretty">
            A simplified explanation of the deep learning pipeline used for glaucoma risk assessment.
          </p>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              {[
                {
                  title: "Image Capture",
                  desc: "A fundus camera captures a high-resolution photograph of the retina, showing the optic disc, macula, and surrounding blood vessels.",
                },
                {
                  title: "Preprocessing",
                  desc: "The image is resized to 224×224 pixels, contrast-enhanced using CLAHE (Contrast Limited Adaptive Histogram Equalization), and normalized to match the distribution the model was trained on.",
                },
                {
                  title: "Feature Extraction",
                  desc: "An EfficientNet-B3 convolutional neural network extracts hierarchical features — from low-level edges and textures to high-level structural patterns like optic disc cupping and rim thinning.",
                },
                {
                  title: "Classification",
                  desc: "A fully-connected classification head outputs a binary prediction (Healthy vs. Glaucoma Risk) with an associated confidence score based on the extracted features.",
                },
                {
                  title: "Grad-CAM Visualization",
                  desc: "Gradient-weighted Class Activation Mapping generates a heatmap showing which image regions most influenced the prediction — typically the optic disc and neuroretinal rim.",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-clinical-teal text-xs font-bold text-white">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-navy">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground text-pretty">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                <h3 className="font-display text-sm font-semibold text-navy">Model Architecture</h3>
                <div className="mt-3 space-y-3">
                  {[
                    { label: "Backbone", value: "EfficientNet-B3" },
                    { label: "Input Size", value: "224 × 224 × 3" },
                    { label: "Parameters", value: "12.2M" },
                    { label: "Training Data", value: "ORIGA + REFUGE + RIM-ONE" },
                    { label: "Training Samples", value: "15,000+" },
                    { label: "Augmentation", value: "Rotation, Flip, Color Jitter" },
                    { label: "Optimizer", value: "AdamW (lr=1e-4)" },
                    { label: "Loss Function", value: "Binary Cross-Entropy" },
                    { label: "Regularization", value: "Dropout (0.3) + Weight Decay" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="font-medium text-navy">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-[1440px] px-4 py-12 lg:px-8 lg:py-16">
        <h2 className="font-display text-2xl font-bold text-navy">Frequently Asked Questions</h2>
        <div className="mt-6 max-w-3xl space-y-2">
          {FAQS.map((faq) => (
            <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </section>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-lg border border-border bg-card shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-5 py-4 text-left"
      >
        <span className="pr-4 text-sm font-medium text-navy">{question}</span>
        <ChevronDown
          className={cn("size-4 shrink-0 text-muted-foreground transition-transform", open && "rotate-180")}
        />
      </button>
      {open && (
        <div className="animate-slide-down border-t border-border px-5 pb-4 pt-3">
          <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{answer}</p>
        </div>
      )}
    </div>
  );
}
