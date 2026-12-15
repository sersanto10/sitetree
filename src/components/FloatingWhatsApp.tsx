import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/utils";

export function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    siteConfig.contact.defaultWhatsAppMessage
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a equipe da Tree Tecnologia pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#16A967] px-5 py-3 text-sm font-bold text-white shadow-[0_12px_30px_rgba(10,93,57,0.34)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#13945A] hover:shadow-[0_16px_36px_rgba(10,93,57,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy active:scale-[0.98]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
