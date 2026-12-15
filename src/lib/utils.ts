import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Monta a URL oficial do WhatsApp com mensagem pré-preenchida em UTF-8.
 */
export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const sanitizedDigits = phoneDigits.replace(/\D/g, "");
  return `https://wa.me/${sanitizedDigits}?text=${encodeURIComponent(message)}`;
}

/**
 * Monta link mailto estruturado para solicitações corporativas B2B em desktop.
 */
export function buildMailtoUrl(email: string, subject: string, body: string): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
