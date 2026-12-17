import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = "dark" }) => {
  const isLight = variant === "light";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 shadow-sm shadow-blue-600/25">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 3L4 7.5V16.5L12 21L20 16.5V13.5"
            stroke="white"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 12L20 7.5L12 3"
            stroke="#BFDBFE"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2.2" fill="white" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-base sm:text-lg font-bold tracking-tight ${
            isLight ? "text-white" : "text-slate-900"
          }`}
        >
          ZORVANI <span className="text-blue-600">Digital</span>
        </span>
        <span
          className={`text-[10px] font-medium tracking-wider uppercase mt-0.5 ${
            isLight ? "text-slate-400" : "text-slate-500"
          }`}
        >
          Digital Solutions
        </span>
      </span>
    </span>
  );
};
