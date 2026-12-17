import { siteConfig } from "@/config/site";
import { EnquiryFormData } from "@/types";

/**
 * Sanitizes phone numbers by stripping non-digit characters (+, spaces, hyphens, brackets).
 */
export function sanitizePhoneNumber(phone: string): string {
  return phone.replace(/\D/g, "");
}

/**
 * Constructs the structured WhatsApp enquiry message string.
 */
export function buildWhatsAppMessage(formData: EnquiryFormData): string {
  const companyLine = formData.companyName.trim()
    ? `Business Name: ${formData.companyName.trim()}\n`
    : "";

  return (
    `Hello! I would like to enquire about your digital services.\n\n` +
    `CLIENT DETAILS\n\n` +
    `Name: ${formData.fullName.trim()}\n` +
    `Email: ${formData.email.trim()}\n` +
    `Contact Number: ${formData.phone.trim()}\n` +
    companyLine +
    `Indian City or Market: ${formData.market}\n` +
    `\nPROJECT REQUIREMENTS\n\n` +
    `Required Service: ${formData.service}\n` +
    `Estimated Budget: ${formData.budget}\n` +
    `Project Description: ${formData.projectDescription.trim()}\n\n` +
    `Preferred Contact Method: ${formData.preferredContact}\n\n` +
    `I would like to discuss this project further.\n\n` +
    `Thank you!`
  );
}

/**
 * Generates an official WhatsApp click-to-chat URL with the encoded message payload.
 */
export function generateWhatsAppUrl(message: string, customPhone?: string): string {
  const targetPhone = sanitizePhoneNumber(customPhone || siteConfig.whatsappNumber);
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${targetPhone}?text=${encodedText}`;
}

/**
 * Constructs the default quick-chat URL for the persistent floating WhatsApp button.
 */
export function getFloatingWhatsAppUrl(): string {
  const defaultText = `Hello! I visited ZORVANI Digital's website and would like to know more about your digital services.`;
  return generateWhatsAppUrl(defaultText);
}
