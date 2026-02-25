import { AlertTriangle } from "lucide-react";
import { APP_CONFIG } from "@/constants/config";

export default function DisclaimerBanner() {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-warn/30 bg-warn-light px-4 py-3">
      <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warn" />
      <p className="text-xs leading-relaxed text-navy-light">
        <span className="font-semibold">Medical Disclaimer:</span> {APP_CONFIG.disclaimer}
      </p>
    </div>
  );
}
