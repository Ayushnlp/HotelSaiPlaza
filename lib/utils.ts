import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { HOTEL_INFO } from "./constants";
import { BookingFormData } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function generateWhatsAppLink(booking: Partial<BookingFormData> | string): string {
  let message = "";
  if (typeof booking === "string") {
    message = encodeURIComponent(booking);
  } else {
    const text = `*New Booking Request - ${HOTEL_INFO.name}*\n\n` +
      `👤 *Name:* ${booking.name || 'N/A'}\n` +
      `📞 *Phone:* ${booking.phone || 'N/A'}\n` +
      `✉️ *Email:* ${booking.email || 'N/A'}\n` +
      `📅 *Check-In:* ${booking.checkIn || 'N/A'}\n` +
      `📅 *Check-Out:* ${booking.checkOut || 'N/A'}\n` +
      `👥 *Guests:* ${booking.guests || '1'}\n` +
      `🛏️ *Room Type:* ${booking.roomType || 'Deluxe Room'}\n` +
      `💬 *Special Request:* ${booking.specialRequests || 'None'}\n\n` +
      `Please confirm availability and pricing.`;
    message = encodeURIComponent(text);
  }
  return `https://wa.me/${HOTEL_INFO.whatsapp}?text=${message}`;
}
