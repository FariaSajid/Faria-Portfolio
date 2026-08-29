import { MessageCircle } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${personalInfo.whatsappNumber}?text=${encodeURIComponent(
        "Hi Faria! I found your portfolio and would love to chat."
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brook text-white shadow-lg transition-transform hover:scale-110"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
