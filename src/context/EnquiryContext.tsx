"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { trackEvent } from "@/lib/analytics";

interface EnquiryContextValue {
  selectedService: string;
  setSelectedService: (service: string) => void;
  navigateToEnquiry: (service?: string, sourceLabel?: string) => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export const EnquiryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedService, setSelectedService] = useState<string>("Website Development");

  const navigateToEnquiry = useCallback((service?: string, sourceLabel?: string) => {
    if (service) {
      setSelectedService(service);
      trackEvent("service_select", { category: "services", label: service, value: sourceLabel });
    } else {
      trackEvent("cta_click", { category: "navigation", label: sourceLabel || "enquiry" });
    }

    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
      // Focus the first field slightly after scroll starts for keyboard users
      window.setTimeout(() => {
        const nameInput = document.getElementById("fullName");
        nameInput?.focus({ preventScroll: true });
      }, 450);
    }
  }, []);

  return (
    <EnquiryContext.Provider value={{ selectedService, setSelectedService, navigateToEnquiry }}>
      {children}
    </EnquiryContext.Provider>
  );
};

export function useEnquiry(): EnquiryContextValue {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error("useEnquiry must be used within an EnquiryProvider");
  }
  return ctx;
}
