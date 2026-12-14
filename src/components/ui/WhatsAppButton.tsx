"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { getFloatingWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.375-5.156-4.578-.141-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375s.406.016.578.016c.188 0 .438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.781 1.281 1.672 2.078 1.156 1.031 2.125 1.359 2.422 1.5.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.141.484.219.563.344.078.125.078.719-.172 1.422z" />
  </svg>
);

export const WhatsAppButton: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const whatsappUrl = getFloatingWhatsAppUrl();

  const handleClick = () => {
    trackEvent("whatsapp_click", {
      category: "conversion",
      label: "floating_whatsapp_button"
    });
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.4 }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        aria-label="Chat with Craftora Studio on WhatsApp"
        className="group flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1EB958] text-white pl-3.5 pr-4 py-3 sm:px-4 sm:py-3.5 shadow-lg shadow-emerald-600/25 hover:shadow-xl hover:shadow-emerald-600/35 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 hover:-translate-y-0.5"
      >
        <WhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
        <span className="hidden sm:inline-block text-sm font-semibold tracking-tight pr-0.5">
          Chat on WhatsApp
        </span>
      </a>
    </motion.div>
  );
};
