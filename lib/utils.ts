import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatCurrency(value: number): string {
  return `$${value.toLocaleString("en-US")}`;
}

export function formatRpm(value: number): string {
  return `$${value.toFixed(2)}`;
}
