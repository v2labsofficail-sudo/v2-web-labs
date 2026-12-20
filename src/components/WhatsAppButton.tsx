"use client";

import SpriteIcon from "@/components/SpriteIcon";
import { trackEvent } from "@/lib/analytics";

type WhatsAppButtonProps = {
  label?: string;
  message?: string;
  location?: string;
  className?: string;
};

export default function WhatsAppButton({
  label = "Chat on WhatsApp",
  message = "Hi V2 Labs Global, I would like to discuss a project.",
  location = "service_cta",
  className = "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-xs sm:text-sm transition-colors shadow-xs",
}: WhatsAppButtonProps) {
  const href = `https://wa.me/917021827910?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_click", { location, label })}
      className={className}
    >
      <SpriteIcon id="whatsapp" className="w-4 h-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
