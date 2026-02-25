import { Upload, ImageOff, Camera } from "lucide-react";
import { useImageUpload } from "@/hooks/useImageUpload";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import uploadEmptyImg from "@/assets/upload-empty-state.jpg";

interface ImageUploaderProps {
  onFileSelected: (file: File) => void;
  disabled?: boolean;
}

export default function ImageUploader({ onFileSelected, disabled }: ImageUploaderProps) {
  const {
    isDragOver,
    error,
    preview,
    inputRef,
    onDragOver,
    onDragLeave,
    onDrop,
    onInputChange,
    openFilePicker,
    reset,
  } = useImageUpload({ onFileSelected });

  return (
    <div className="flex flex-col gap-4">
      {/* Drop zone */}
      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={disabled ? undefined : openFilePicker}
        className={cn(
          "upload-zone relative flex min-h-[280px] cursor-pointer flex-col items-center justify-center rounded-xl p-8 transition-all",
          isDragOver && "drag-over",
          disabled && "cursor-not-allowed opacity-50",
          preview ? "border-clinical-teal bg-clinical-teal/5" : "bg-muted/30"
        )}
      >
        {preview ? (
          <div className="flex flex-col items-center gap-4">
            <img
              src={preview}
              alt="Uploaded fundus"
              className="max-h-48 max-w-full rounded-lg object-contain shadow-md"
            />
            <p className="text-sm font-medium text-clinical-teal">Image ready for analysis</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="relative">
              <img
                src={uploadEmptyImg}
                alt="Upload fundus image"
                className="size-24 rounded-xl object-cover opacity-60"
              />
              <div className="absolute -bottom-1 -right-1 flex size-8 items-center justify-center rounded-full bg-clinical-teal text-white shadow-md">
                <Upload className="size-4" />
              </div>
            </div>
            <div>
              <p className="font-display text-base font-semibold text-navy">
                Drop retinal fundus image here
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                or click to browse · JPEG, PNG · max 10 MB
              </p>
            </div>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png"
          onChange={onInputChange}
          className="hidden"
          disabled={disabled}
        />
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 rounded-lg bg-risk-light px-3 py-2 text-sm text-risk">
          <ImageOff className="size-4 shrink-0" />
          {error}
        </div>
      )}

      {/* Warning */}
      <div className="flex items-start gap-2.5 rounded-lg border border-warn/20 bg-warn-light/50 px-3 py-2.5">
        <Camera className="mt-0.5 size-4 shrink-0 text-warn" />
        <div className="text-xs leading-relaxed text-navy-light">
          <span className="font-semibold">Important:</span> Only retinal fundus camera images are
          supported. Normal eye photos, selfies, or phone camera images will not produce valid
          screening results.
        </div>
      </div>

      {/* Actions */}
      {preview && !disabled && (
        <div className="flex gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              reset();
            }}
            className="text-sm"
          >
            Change Image
          </Button>
        </div>
      )}
    </div>
  );
}
