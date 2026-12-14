import { EnquiryFormData } from "@/types";

export interface ValidationErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  budget?: string;
  projectDescription?: string;
  preferredContact?: string;
}

export function validateEnquiryForm(data: EnquiryFormData): {
  isValid: boolean;
  errors: ValidationErrors;
} {
  const errors: ValidationErrors = {};

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name (minimum 2 characters).";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email.trim())) {
    errors.email = "Please provide a valid email address.";
  }

  // Digits count check (at least 7 digits for international/national phone numbers)
  const digitsOnly = data.phone.replace(/\D/g, "");
  if (!data.phone || digitsOnly.length < 7) {
    errors.phone = "Please enter a valid phone number with country code.";
  }

  if (!data.service || data.service.trim() === "") {
    errors.service = "Please select the service you are interested in.";
  }

  if (!data.budget || data.budget.trim() === "") {
    errors.budget = "Please choose an estimated project budget range.";
  }

  if (!data.projectDescription || data.projectDescription.trim().length < 10) {
    errors.projectDescription =
      "Please provide a brief project overview (minimum 10 characters).";
  }

  if (!data.preferredContact || data.preferredContact.trim() === "") {
    errors.preferredContact = "Please choose your preferred communication channel.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}
