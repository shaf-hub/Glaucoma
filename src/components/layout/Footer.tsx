import { Link } from "react-router-dom";
import { Eye, ShieldCheck, Github } from "lucide-react";
import { APP_CONFIG } from "@/constants/config";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-[1440px] px-4 py-10 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-clinical-teal text-white">
                <Eye className="size-4" />
              </div>
              <span className="font-display text-base font-bold text-navy">
                Glaucoma<span className="text-clinical-teal">Screen</span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground text-pretty">
              AI-assisted glaucoma risk screening for healthcare professionals and screening camps. Processing is 100% local — no images are stored.
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-3">
            <h4 className="font-display text-sm font-semibold text-navy">Navigation</h4>
            <div className="mt-3 flex flex-col gap-2">
              <Link to="/" className="text-sm text-muted-foreground hover:text-clinical-teal transition-colors">Home</Link>
              <Link to="/screen" className="text-sm text-muted-foreground hover:text-clinical-teal transition-colors">Screen</Link>
              <Link to="/about" className="text-sm text-muted-foreground hover:text-clinical-teal transition-colors">About Glaucoma</Link>
              <Link to="/disclaimer" className="text-sm text-muted-foreground hover:text-clinical-teal transition-colors">Disclaimer</Link>
            </div>
          </div>

          {/* Model Info */}
          <div className="md:col-span-3">
            <h4 className="font-display text-sm font-semibold text-navy">Model Information</h4>
            <div className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
              <span>{APP_CONFIG.modelInfo.name}</span>
              <span>Accuracy: {APP_CONFIG.modelInfo.accuracy}%</span>
              <span>Sensitivity: {APP_CONFIG.modelInfo.sensitivity}%</span>
              <span>Specificity: {APP_CONFIG.modelInfo.specificity}%</span>
            </div>
          </div>

          {/* Trust */}
          <div className="md:col-span-2">
            <h4 className="font-display text-sm font-semibold text-navy">Trust & Privacy</h4>
            <div className="mt-3 flex flex-col gap-2">
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <ShieldCheck className="size-3.5 text-healthy" />
                <span>100% Local</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <ShieldCheck className="size-3.5 text-healthy" />
                <span>No Data Stored</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <ShieldCheck className="size-3.5 text-healthy" />
                <span>HIPAA Aware</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} GlaucomaScreen. For screening assistance only — not a diagnostic tool.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="GitHub"
            >
              <Github className="size-4" />
            </a>
            <span className="text-xs text-muted-foreground">v{APP_CONFIG.version}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
