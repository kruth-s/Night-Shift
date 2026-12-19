import React from "react";

export function WeMakeDevsLogo({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="WeMakeDevs"
    >
      <rect width="28" height="28" rx="6" fill="#0B131E" />
      <rect
        x="0.5"
        y="0.5"
        width="27"
        height="27"
        rx="5.5"
        stroke="rgba(255,255,255,0.12)"
      />
      {/* Left white angle */}
      <path
        d="M12.5 8.5L7 14L12.5 19.5"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Right green pixel nodes forming bracket */}
      <rect x="15.5" y="7.5" width="3.2" height="3.2" fill="#4ADE80" />
      <rect x="18.8" y="10.8" width="3.2" height="3.2" fill="#22C55E" />
      <rect x="15.5" y="17.3" width="3.2" height="3.2" fill="#4ADE80" />
      <rect x="18.8" y="14" width="3.2" height="3.2" fill="#16A34A" />
    </svg>
  );
}

export function SonarLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 3C7.03 3 3 7.03 3 12C3 14.39 3.93 16.56 5.45 18.17"
        stroke="#F43F5E"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M15.8 4.4C19.4 6.1 21.5 10.1 20.6 14.3C19.8 18.2 16.3 21 12.2 21"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M8.4 15.8C6.9 14.3 6.5 11.9 7.6 9.9C8.7 7.9 11.1 7 13.3 7.8"
        stroke="#C084FC"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="12.2" cy="12.2" r="2.2" fill="#F43F5E" />
    </svg>
  );
}

export function FutureAGILogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2.5L21.5 12L12 21.5L2.5 12L12 2.5Z"
        stroke="#38BDF8"
        strokeWidth="2"
      />
      <path
        d="M12 6.8L17.2 12L12 17.2L6.8 12L12 6.8Z"
        stroke="#FFFFFF"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="12" r="1.8" fill="#38BDF8" />
    </svg>
  );
}
