import { Link } from "react-router-dom";
import { ArrowRight, Scan, ShieldCheck, Brain, Layers, Eye, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SCREENING_STEPS } from "@/constants/mockData";
import { TEAM_STATS } from "@/constants/mockData";
import { APP_CONFIG } from "@/constants/config";
import DisclaimerBanner from "@/components/features/DisclaimerBanner";
import heroImg from "@/assets/hero-screening.jpg";

const ICON_MAP: Record<string, React.ReactNode> = {
  upload: <Scan className="size-6" />,
  settings: <Layers className="size-6" />,
  cpu: <Brain className="size-6" />,
  layers: <Eye className="size-6" />,
};

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="clinical-gradient relative overflow-hidden">
        <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-4 py-16 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-6 xl:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-teal-200 backdrop-blur-sm">
              <ShieldCheck className="size-3" />
              Privacy-first · 100% local processing
            </div>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] text-white lg:text-5xl xl:text-[3.4rem] text-balance">
              AI-Powered{" "}
              <span className="bg-gradient-to-r from-teal-300 to-emerald-300 bg-clip-text text-transparent">
                Glaucoma
              </span>{" "}
              Risk Screening
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300 text-pretty">
              Upload retinal fundus images for instant AI classification with confidence scores and
              Grad-CAM heatmaps. Designed for screening camps, clinics, and resource-limited settings.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/screen">
                <Button
                  size="lg"
                  className="gap-2 bg-teal-400 text-slate-900 hover:bg-teal-300 font-display text-sm font-bold shadow-lg shadow-teal-500/20"
                >
                  Start Screening
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
              <Link to="/about">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/20 bg-white/5 text-white hover:bg-white/10 font-display text-sm font-semibold backdrop-blur-sm"
                >
                  Learn About Glaucoma
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { value: TEAM_STATS.imagesScreened.toLocaleString(), label: "Images Screened" },
                { value: TEAM_STATS.campsSupported.toString(), label: "Camps Supported" },
                { value: TEAM_STATS.countriesReached.toString(), label: "Countries" },
                { value: TEAM_STATS.avgProcessingTime, label: "Avg. Time" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-bold tabular-nums text-white">{stat.value}</p>
                  <p className="text-xs text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:col-span-6 xl:col-span-7">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl shadow-black/40">
              <img
                src={heroImg}
                alt="AI retinal screening visualization"
                className="block w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-4 -left-2 glass-card rounded-xl px-4 py-3 shadow-lg sm:left-4 sm:bottom-6">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg bg-teal-500/10 text-teal-400">
                  <BarChart3 className="size-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Model Accuracy</p>
                  <p className="font-display text-lg font-bold tabular-nums text-navy">{APP_CONFIG.modelInfo.accuracy}%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 lg:px-8 lg:py-20">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-clinical-teal">Screening Pipeline</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-navy">How Screening Works</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground text-pretty">
            Four automated steps — from image upload to Grad-CAM visualization — powered by a CNN trained
            on established ophthalmic datasets.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SCREENING_STEPS.map((step) => (
            <div
              key={step.step}
              className="group relative rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex size-11 items-center justify-center rounded-lg bg-clinical-teal/10 text-clinical-teal transition-colors group-hover:bg-clinical-teal group-hover:text-white">
                {ICON_MAP[step.icon] || <Scan className="size-6" />}
              </div>
              <div className="absolute right-4 top-4 font-display text-3xl font-extrabold text-muted/50">
                {String(step.step).padStart(2, "0")}
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-navy">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Model Performance */}
      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto max-w-[1440px] px-4 py-16 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-clinical-teal">Performance</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-navy">Validated on Established Datasets</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">
                The EfficientNet-B3 backbone was trained on the ORIGA, REFUGE, and RIM-ONE benchmark
                datasets, comprising 15,000+ labeled retinal fundus photographs with expert annotations.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-4 lg:col-span-7">
              {[
                { metric: "Accuracy", value: APP_CONFIG.modelInfo.accuracy, desc: "Overall classification" },
                { metric: "Sensitivity", value: APP_CONFIG.modelInfo.sensitivity, desc: "True positive rate" },
                { metric: "Specificity", value: APP_CONFIG.modelInfo.specificity, desc: "True negative rate" },
              ].map((m) => (
                <div key={m.metric} className="rounded-xl border border-border bg-card p-5 text-center shadow-sm">
                  <p className="font-display text-4xl font-extrabold tabular-nums text-clinical-teal">
                    {m.value}
                    <span className="text-xl">%</span>
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-navy">{m.metric}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 lg:px-8">
        <div className="rounded-2xl clinical-gradient p-8 text-center lg:p-12">
          <h2 className="font-display text-2xl font-bold text-white lg:text-3xl text-balance">
            Ready to screen retinal fundus images?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-slate-300 text-pretty">
            Upload a fundus photograph to get an instant AI-powered assessment with confidence scoring
            and visual activation mapping.
          </p>
          <Link to="/screen">
            <Button
              size="lg"
              className="mt-6 gap-2 bg-teal-400 text-slate-900 hover:bg-teal-300 font-display text-sm font-bold shadow-lg shadow-teal-500/20"
            >
              Begin Screening Now
              <ArrowRight className="size-4" />
            </Button>
          </Link>
        </div>
        <div className="mt-6">
          <DisclaimerBanner />
        </div>
      </section>
    </div>
  );
}
