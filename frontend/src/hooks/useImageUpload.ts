import { useState, useCallback, useRef, useEffect } from "react";

interface UseImageUploadOptions {
  maxSize?: number;
  acceptedTypes?: string[];
  onFileSelected?: (file: File) => void;
}

export function useImageUpload(options: UseImageUploadOptions = {}) {
  const {
    maxSize = 10 * 1024 * 1024,
    acceptedTypes = ["image/jpeg", "image/png"],
    onFileSelected,
  } = options;

  const [isDragOver, setIsDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const validate = useCallback(
    (file: File): string | null => {
      if (!acceptedTypes.includes(file.type)) {
        return "Only JPEG and PNG fundus images are supported.";
      }
      if (file.size > maxSize) {
        return `Image must be under ${Math.round(maxSize / 1024 / 1024)} MB.`;
      }
      return null;
    },
    [maxSize, acceptedTypes]
  );

  const handleFile = useCallback(
    (file: File) => {
      const validationError = validate(file);
      if (validationError) {
        setError(validationError);
        return;
      }
      setError(null);
      const url = URL.createObjectURL(file);
      setPreview(url);
      onFileSelected?.(file);
    },
    [validate, onFileSelected]
  );

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const onInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const openFilePicker = useCallback(() => {
    inputRef.current?.click();
  }, []);

  const reset = useCallback(() => {
    setError(null);
    setPreview(null);
    if (inputRef.current) inputRef.current.value = "";
  }, []);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  return {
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
  };
}
