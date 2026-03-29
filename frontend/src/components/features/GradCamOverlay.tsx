import { useRef, useEffect, useState } from "react";

interface GradCamOverlayProps {
  imageUrl: string;
  prediction: "healthy" | "glaucoma_risk";
}

export default function GradCamOverlay({ imageUrl, prediction }: GradCamOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const w = 400;
      const h = 400;
      canvas.width = w;
      canvas.height = h;

      ctx.drawImage(img, 0, 0, w, h);

      if (showHeatmap) {
        /* Simulate Grad-CAM: gaussian heatmap centered on optic disc region */
        const cx = w * (0.38 + Math.random() * 0.08);
        const cy = h * (0.45 + Math.random() * 0.1);
        const maxRadius = w * 0.28;

        const heatmapCanvas = document.createElement("canvas");
        heatmapCanvas.width = w;
        heatmapCanvas.height = h;
        const hCtx = heatmapCanvas.getContext("2d")!;

        /* Draw gaussian blobs */
        const isRisk = prediction === "glaucoma_risk";

        /* Main optic disc region */
        drawGaussian(hCtx, cx, cy, maxRadius, isRisk ? 0.85 : 0.45);

        /* Secondary activation regions */
        if (isRisk) {
          drawGaussian(hCtx, cx - w * 0.08, cy + h * 0.06, maxRadius * 0.5, 0.55);
          drawGaussian(hCtx, cx + w * 0.06, cy - h * 0.04, maxRadius * 0.4, 0.4);
        }

        /* Apply color mapping */
        const imageData = hCtx.getImageData(0, 0, w, h);
        const data = imageData.data;
        for (let i = 0; i < data.length; i += 4) {
          const intensity = data[i] / 255;
          if (intensity > 0.05) {
            const [r, g, b] = heatmapColor(intensity);
            data[i] = r;
            data[i + 1] = g;
            data[i + 2] = b;
            data[i + 3] = Math.floor(intensity * 160);
          } else {
            data[i + 3] = 0;
          }
        }
        hCtx.putImageData(imageData, 0, 0);

        ctx.globalCompositeOperation = "screen";
        ctx.drawImage(heatmapCanvas, 0, 0);
        ctx.globalCompositeOperation = "source-over";
      }

      setLoaded(true);
    };
    img.src = imageUrl;
  }, [imageUrl, showHeatmap, prediction]);

  return (
    <div className="flex flex-col gap-3">
      <div className="relative overflow-hidden rounded-xl border border-border bg-black">
        <canvas ref={canvasRef} className="block w-full" style={{ maxHeight: 400 }} />
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted/80">
            <div className="size-8 animate-spin rounded-full border-2 border-clinical-teal border-t-transparent" />
          </div>
        )}
        {/* Legend overlay */}
        {showHeatmap && loaded && (
          <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-md bg-black/60 px-2 py-1 text-[10px] text-white backdrop-blur-sm">
            <div className="h-2 w-16 rounded-full bg-gradient-to-r from-blue-500 via-yellow-400 to-red-500" />
            <span>Low → High activation</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => setShowHeatmap(!showHeatmap)}
          className="rounded-md bg-clinical-teal/10 px-3 py-1.5 text-xs font-medium text-clinical-teal transition-colors hover:bg-clinical-teal/20"
        >
          {showHeatmap ? "Hide Heatmap" : "Show Grad-CAM"}
        </button>
        <span className="text-xs text-muted-foreground">
          {showHeatmap ? "Showing gradient-weighted activation map" : "Showing original fundus image"}
        </span>
      </div>
    </div>
  );
}

/* Draw a gaussian blob on canvas */
function drawGaussian(ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number, intensity: number) {
  const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
  gradient.addColorStop(0, `rgba(255, 255, 255, ${intensity})`);
  gradient.addColorStop(0.5, `rgba(255, 255, 255, ${intensity * 0.5})`);
  gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
}

/* Map 0–1 intensity to a heatmap color */
function heatmapColor(t: number): [number, number, number] {
  if (t < 0.25) return [0, Math.floor(t * 4 * 255), 255];
  if (t < 0.5) return [0, 255, Math.floor((1 - (t - 0.25) * 4) * 255)];
  if (t < 0.75) return [Math.floor((t - 0.5) * 4 * 255), 255, 0];
  return [255, Math.floor((1 - (t - 0.75) * 4) * 255), 0];
}
