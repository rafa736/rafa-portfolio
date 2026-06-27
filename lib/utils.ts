import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Utility untuk merge Tailwind classes secara aman */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
