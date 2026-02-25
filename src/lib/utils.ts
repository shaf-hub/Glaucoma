import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTimestamp(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function generateId(): string {
  return `scr-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function validateFundusImage(file: File): { valid: boolean; error?: string } {
  const maxSize = 10 * 1024 * 1024;
  const accepted = ["image/jpeg", "image/png"];

  if (!accepted.includes(file.type)) {
    return { valid: false, error: "Only JPEG and PNG images are supported." };
  }
  if (file.size > maxSize) {
    return { valid: false, error: "Image must be under 10 MB." };
  }
  return { valid: true };
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
