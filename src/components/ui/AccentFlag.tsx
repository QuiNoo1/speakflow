"use client";

import React from "react";
import type { AccentCode } from "@/types";

export function AccentFlag({
  accent,
  className = "h-3.5 w-5 rounded-[3px] shrink-0 overflow-hidden inline-block shadow-sm",
}: {
  accent: AccentCode;
  className?: string;
}) {
  if (accent === "en-GB") {
    return (
      <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
        <rect width="24" height="16" fill="#012169" />
        <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
        <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.6" />
        <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="5" />
        <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="2.8" />
      </svg>
    );
  }

  if (accent === "en-AU") {
    return (
      <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
        <rect width="24" height="16" fill="#012169" />
        <rect width="12" height="8" fill="#012169" />
        <path d="M0 0L12 8M12 0L0 8" stroke="#FFFFFF" strokeWidth="1.8" />
        <path d="M6 0V8M0 4H12" stroke="#FFFFFF" strokeWidth="2.6" />
        <path d="M6 0V8M0 4H12" stroke="#C8102E" strokeWidth="1.4" />
        <circle cx="6" cy="12" r="1.4" fill="#FFFFFF" />
        <circle cx="18" cy="4.5" r="1" fill="#FFFFFF" />
        <circle cx="20.5" cy="8" r="1" fill="#FFFFFF" />
        <circle cx="17.5" cy="12" r="1.1" fill="#FFFFFF" />
        <circle cx="15.2" cy="8.2" r="0.9" fill="#FFFFFF" />
      </svg>
    );
  }

  if (accent === "en-CA") {
    return (
      <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
        <rect width="24" height="16" fill="#FFFFFF" />
        <rect width="6" height="16" fill="#D80621" />
        <rect x="18" width="6" height="16" fill="#D80621" />
        <path
          d="M12 3.2L13.1 6.4L15.4 5.8L14.3 8.2L16 9.3L13.4 9.7L12.6 11.4V13.2H11.4V11.4L10.6 9.7L8 9.3L9.7 8.2L8.6 5.8L10.9 6.4Z"
          fill="#D80621"
        />
      </svg>
    );
  }

  // Default en-US
  return (
    <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
      <rect width="24" height="16" fill="#FFFFFF" />
      <rect y="0" width="24" height="2" fill="#B22234" />
      <rect y="4" width="24" height="2" fill="#B22234" />
      <rect y="8" width="24" height="2" fill="#B22234" />
      <rect y="12" width="24" height="2" fill="#B22234" />
      <rect y="14.5" width="24" height="1.5" fill="#B22234" />
      <rect width="11" height="9" fill="#3C3B6E" />
      <circle cx="2.5" cy="2.3" r="0.7" fill="#FFFFFF" />
      <circle cx="5.5" cy="2.3" r="0.7" fill="#FFFFFF" />
      <circle cx="8.5" cy="2.3" r="0.7" fill="#FFFFFF" />
      <circle cx="4" cy="4.5" r="0.7" fill="#FFFFFF" />
      <circle cx="7" cy="4.5" r="0.7" fill="#FFFFFF" />
      <circle cx="2.5" cy="6.7" r="0.7" fill="#FFFFFF" />
      <circle cx="5.5" cy="6.7" r="0.7" fill="#FFFFFF" />
      <circle cx="8.5" cy="6.7" r="0.7" fill="#FFFFFF" />
    </svg>
  );
}
