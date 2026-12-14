"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/site";
import { CurrencyCode, EnquiryFormData } from "@/types";
import { useEnquiry } from "@/context/EnquiryContext";
import { validateEnquiryForm, ValidationErrors } from "@/lib/validations";
import { buildWhatsAppMessage, generateWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { Send, AlertCircle, ExternalLink, MessageSquare, Info } from "lucide-react";

interface EnquiryFormProps {
  preselectedService?: string;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({ preselectedService }) => {
  const { selectedService, setSelectedService } = useEnquiry();
  const activeService = selectedService || preselectedService || siteConfig.servicesList[0];
  const [currency, setCurrency] = useState<CurrencyCode>("INR");

  const [formData, setFormData] = useState<Omit<EnquiryFormData, "service">>({
    fullName: "",
    email: "",
    phone: "",
    companyName: "",
    budget: siteConfig.budgetOptionsByCurrency.INR[1],
    projectDescription: "",
    preferredContact: siteConfig.preferredContactMethods[0]
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isOpeningWhatsApp, setIsOpeningWhatsApp] = useState(false);
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null);

  const handleCurrencyChange = (nextCurrency: CurrencyCode) => {
    setCurrency(nextCurrency);
    setFormData((prev) => ({
      ...prev,
      budget: siteConfig.budgetOptionsByCurrency[nextCurrency][1]
    }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    if (name === "service") {
      setSelectedService(value);
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    if (errors[name as keyof ValidationErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const submissionData: EnquiryFormData = {
      ...formData,
      service: activeService
    };

    const { isValid, errors: validationErrors } = validateEnquiryForm(submissionData);
    if (!isValid) {
      setErrors(validationErrors);
      const firstErrorKey = Object.keys(validationErrors)[0];
      document.getElementById(firstErrorKey)?.focus();
      return;
    }

    const message = buildWhatsAppMessage(submissionData);
    const whatsappUrl = generateWhatsAppUrl(message);

    setIsOpeningWhatsApp(true);
    setPreparedWhatsAppUrl(whatsappUrl);

    trackEvent("enquiry_submit", {
      category: "conversion",
      label: submissionData.service,
      value: submissionData.budget
    });

    // Open synchronously inside the submit handler so browsers do not block as a popup
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    window.setTimeout(() => {
      setIsOpeningWhatsApp(false);
    }, 1000);
  };

  const activeBudgetOptions = siteConfig.budgetOptionsByCurrency[currency];

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200 shadow-xl shadow-slate-200/50">
      {/* Honest WhatsApp Handoff Notice */}
      <div className="mb-7 p-4 rounded-xl bg-blue-50/70 border border-blue-100 flex items-start gap-3">
        <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          <strong className="text-slate-900 font-semibold block mb-0.5">
            Direct WhatsApp Consultation (No Forms Lost)
          </strong>
          Clicking submit formats your requirements and opens WhatsApp directly with our team.
          You will need to press <strong>Send</strong> in WhatsApp to deliver your enquiry.
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Full Name & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="fullName" className="block text-xs font-semibold text-slate-800 mb-1.5">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              autoComplete="name"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="e.g. Aarav Mehta"
              aria-invalid={Boolean(errors.fullName)}
              className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 bg-slate-50/60 focus:bg-white focus:outline-hidden transition-all ${
                errors.fullName
                  ? "border-red-400 focus:ring-2 focus:ring-red-200"
                  : "border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              }`}
            />
            {errors.fullName && (
              <p role="alert" className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-xs font-semibold text-slate-800 mb-1.5">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. aarav@company.com"
              aria-invalid={Boolean(errors.email)}
              className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 bg-slate-50/60 focus:bg-white focus:outline-hidden transition-all ${
                errors.email
                  ? "border-red-400 focus:ring-2 focus:ring-red-200"
                  : "border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              }`}
            />
            {errors.email && (
              <p role="alert" className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {errors.email}
              </p>
            )}
          </div>
        </div>

        {/* Phone & Company */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="phone" className="block text-xs font-semibold text-slate-800 mb-1.5">
              WhatsApp / Mobile Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              autoComplete="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 XXXXX XXXXX or +1 555..."
              aria-invalid={Boolean(errors.phone)}
              className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 bg-slate-50/60 focus:bg-white focus:outline-hidden transition-all ${
                errors.phone
                  ? "border-red-400 focus:ring-2 focus:ring-red-200"
                  : "border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              }`}
            />
            {errors.phone && (
              <p role="alert" className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="companyName"
              className="block text-xs font-semibold text-slate-800 mb-1.5"
            >
              Business or Company Name{" "}
              <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <input
              type="text"
              id="companyName"
              name="companyName"
              autoComplete="organization"
              value={formData.companyName}
              onChange={handleChange}
              placeholder="e.g. Horizon Retail Pvt Ltd"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 bg-slate-50/60 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100 focus:outline-hidden transition-all"
            />
          </div>
        </div>

        {/* Service & Budget (with Currency Toggle) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="service" className="block text-xs font-semibold text-slate-800 mb-1.5">
              Required Service <span className="text-red-500">*</span>
            </label>
            <select
              id="service"
              name="service"
              value={activeService}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100 focus:outline-hidden transition-all"
            >
              {siteConfig.servicesList.map((svc) => (
                <option key={svc} value={svc}>
                  {svc}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="budget" className="block text-xs font-semibold text-slate-800">
                Estimated Project Budget <span className="text-red-500">*</span>
              </label>
              <div
                className="inline-flex rounded-md bg-slate-100 p-0.5 border border-slate-200"
                role="group"
                aria-label="Select budget currency"
              >
                <button
                  type="button"
                  onClick={() => handleCurrencyChange("INR")}
                  className={`px-2 py-0.5 text-[11px] font-semibold rounded transition-colors cursor-pointer ${
                    currency === "INR"
                      ? "bg-white text-blue-600 shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  INR (₹)
                </button>
                <button
                  type="button"
                  onClick={() => handleCurrencyChange("USD")}
                  className={`px-2 py-0.5 text-[11px] font-semibold rounded transition-colors cursor-pointer ${
                    currency === "USD"
                      ? "bg-white text-blue-600 shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  USD ($)
                </button>
              </div>
            </div>
            <select
              id="budget"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100 focus:outline-hidden transition-all"
            >
              {activeBudgetOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Project Description */}
        <div>
          <label
            htmlFor="projectDescription"
            className="block text-xs font-semibold text-slate-800 mb-1.5"
          >
            Project Description <span className="text-red-500">*</span>
          </label>
          <textarea
            id="projectDescription"
            name="projectDescription"
            rows={4}
            value={formData.projectDescription}
            onChange={handleChange}
            placeholder="Describe your business, key goals, features you need, or links to reference websites..."
            aria-invalid={Boolean(errors.projectDescription)}
            className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 bg-slate-50/60 focus:bg-white focus:outline-hidden transition-all ${
              errors.projectDescription
                ? "border-red-400 focus:ring-2 focus:ring-red-200"
                : "border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            }`}
          />
          {errors.projectDescription && (
            <p role="alert" className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.projectDescription}
            </p>
          )}
        </div>

        {/* Preferred Contact Method */}
        <fieldset>
          <legend className="block text-xs font-semibold text-slate-800 mb-2">
            Preferred Contact Method
          </legend>
          <div className="flex flex-wrap gap-2.5">
            {siteConfig.preferredContactMethods.map((method) => (
              <label
                key={method}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                  formData.preferredContact === method
                    ? "bg-blue-50 border-blue-600 text-blue-700"
                    : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                <input
                  type="radio"
                  name="preferredContact"
                  value={method}
                  checked={formData.preferredContact === method}
                  onChange={handleChange}
                  className="w-3.5 h-3.5 text-blue-600 focus:ring-blue-500"
                />
                <span>{method}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#25D366] hover:bg-[#1EB958] text-white font-semibold text-base shadow-lg shadow-emerald-600/20 hover:shadow-xl hover:shadow-emerald-600/30 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <MessageSquare className="w-5 h-5" />
            <span>
              {isOpeningWhatsApp ? "Opening WhatsApp..." : "Send Enquiry on WhatsApp"}
            </span>
            <Send className="w-4 h-4" />
          </button>
        </div>

        {/* Transition State & Explicit Fallback Link */}
        {preparedWhatsAppUrl && (
          <div
            role="status"
            aria-live="polite"
            className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs text-slate-700"
          >
            <p className="font-semibold text-slate-900">
              Your WhatsApp enquiry message is ready.
            </p>
            <p>
              Please review the prefilled brief in WhatsApp and press <strong>Send</strong> to
              complete your enquiry. Your details have not been stored on any server.
            </p>
            <a
              href={preparedWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-blue-600 hover:text-blue-800 underline underline-offset-2"
            >
              <span>If WhatsApp did not open automatically, click here to open chat</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </form>
    </div>
  );
};
