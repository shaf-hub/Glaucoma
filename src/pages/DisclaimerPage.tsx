import { ShieldAlert, Lock, FileWarning, Heart, Scale, Eye } from "lucide-react";
import { APP_CONFIG } from "@/constants/config";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 lg:px-8 lg:py-14">
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Main content */}
        <div className="lg:col-span-8">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-warn/10 text-warn">
              <ShieldAlert className="size-6" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-navy">Medical Disclaimer</h1>
              <p className="text-sm text-muted-foreground">Important information about this screening tool</p>
            </div>
          </div>

          <div className="mt-8 space-y-8">
            <Section
              icon={<FileWarning className="size-5" />}
              title="Screening Assistance Only"
            >
              <p>
                GlaucomaScreen is designed strictly as a screening assistance tool. It uses artificial
                intelligence to analyze retinal fundus images for structural indicators that may suggest
                glaucomatous changes. <strong>This tool does not diagnose glaucoma or any other medical condition.</strong>
              </p>
              <p>
                A "Glaucoma Risk" result indicates the presence of structural features consistent with
                glaucomatous damage as learned from training data. It does not confirm disease presence.
                A "Healthy" result does not guarantee the absence of glaucoma or other pathology.
              </p>
            </Section>

            <Section
              icon={<Heart className="size-5" />}
              title="Clinical Decision Making"
            >
              <p>
                Results from this screening tool must not be used as the sole basis for clinical
                decisions, treatment plans, or referrals. All findings should be reviewed and
                validated by a qualified ophthalmologist or trained eye care professional.
              </p>
              <p>
                Comprehensive glaucoma evaluation requires additional tests including intraocular
                pressure measurement (tonometry), visual field testing (perimetry), optical coherence
                tomography (OCT), and gonioscopy — none of which are performed by this tool.
              </p>
            </Section>

            <Section
              icon={<Scale className="size-5" />}
              title="Model Limitations"
            >
              <p>
                The AI model ({APP_CONFIG.modelInfo.name}) was trained on the ORIGA, REFUGE, and
                RIM-ONE datasets. Performance may vary on:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Images from fundus cameras not represented in training data</li>
                <li>Populations with different demographic distributions</li>
                <li>Images with poor quality, artifacts, or non-standard capture angles</li>
                <li>Cases of early-stage glaucoma with subtle structural changes</li>
                <li>Eyes with other concurrent pathologies (diabetic retinopathy, etc.)</li>
              </ul>
              <p>
                Reported metrics (accuracy: {APP_CONFIG.modelInfo.accuracy}%, sensitivity:{" "}
                {APP_CONFIG.modelInfo.sensitivity}%, specificity: {APP_CONFIG.modelInfo.specificity}%)
                are based on validation datasets and may not generalize to all clinical settings.
              </p>
            </Section>

            <Section
              icon={<Lock className="size-5" />}
              title="Privacy & Data Handling"
            >
              <p>
                GlaucomaScreen processes all images entirely within your web browser using client-side
                computation. <strong>No images, patient data, or screening results are transmitted to,
                stored on, or accessible by any external server.</strong>
              </p>
              <p>
                Screening history is stored locally in your browser's localStorage and can be cleared
                at any time. No personally identifiable information (PII) is collected, stored, or
                processed by this application.
              </p>
            </Section>

            <Section
              icon={<Eye className="size-5" />}
              title="Ethical AI Use"
            >
              <p>
                This tool is developed following responsible AI principles for healthcare applications:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Transparency: Model architecture, training data, and limitations are disclosed</li>
                <li>Explainability: Grad-CAM heatmaps provide visual explanations of predictions</li>
                <li>Privacy: Zero-data-collection design with local-only processing</li>
                <li>Beneficence: Designed to improve access to screening in resource-limited settings</li>
                <li>Non-maleficence: Clear disclaimers prevent over-reliance on automated results</li>
              </ul>
            </Section>
          </div>

          <div className="mt-10 rounded-xl border border-warn/30 bg-warn-light p-6">
            <p className="font-display text-sm font-semibold text-navy">
              By using GlaucomaScreen, you acknowledge that:
            </p>
            <ul className="mt-3 space-y-2 text-sm text-navy-light">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-warn" />
                This tool is for screening assistance only and does not provide medical diagnoses
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-warn" />
                Results should be reviewed by a qualified ophthalmologist before any clinical action
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-warn" />
                The developers are not liable for clinical decisions made based on screening results
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-warn" />
                You will not use this tool as a substitute for professional ophthalmologic examination
              </li>
            </ul>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 space-y-4">
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
              <h3 className="font-display text-sm font-semibold text-navy">Quick Reference</h3>
              <div className="mt-3 space-y-2 text-xs text-muted-foreground">
                <div className="flex justify-between">
                  <span>Model</span>
                  <span className="font-medium text-navy">{APP_CONFIG.modelInfo.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Processing</span>
                  <span className="font-medium text-navy">100% Local</span>
                </div>
                <div className="flex justify-between">
                  <span>Data Storage</span>
                  <span className="font-medium text-healthy">None</span>
                </div>
                <div className="flex justify-between">
                  <span>Image Transmission</span>
                  <span className="font-medium text-healthy">None</span>
                </div>
                <div className="flex justify-between">
                  <span>Purpose</span>
                  <span className="font-medium text-navy">Screening Only</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
              <h3 className="font-display text-sm font-semibold text-navy">Need Help?</h3>
              <p className="mt-2 text-xs text-muted-foreground text-pretty">
                If you have concerns about a screening result, consult a qualified ophthalmologist immediately.
                This tool should never delay professional medical evaluation.
              </p>
              <Link to="/screen" className="mt-3 block">
                <Button className="w-full bg-clinical-teal hover:bg-clinical-teal-dark font-display text-sm font-semibold">
                  Go to Screening
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-2.5">
        <div className="flex size-8 items-center justify-center rounded-lg bg-clinical-teal/10 text-clinical-teal">
          {icon}
        </div>
        <h2 className="font-display text-lg font-semibold text-navy">{title}</h2>
      </div>
      <div className="mt-3 space-y-3 pl-[42px] text-sm leading-relaxed text-muted-foreground text-pretty">
        {children}
      </div>
    </div>
  );
}
