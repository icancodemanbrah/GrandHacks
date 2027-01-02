"use client";
import { useId } from "react";

// The official GrandHacks "Overnight Horizon" squircle mark.
// Supports "auto" (adapts cleanly between Light Mode and Clean Dark Mode via [data-theme="dark"]),
// or pinned "light" / "dark" variants.
export function Mark({
  className = "size-8",
  variant = "auto",
}: {
  className?: string;
  variant?: "auto" | "light" | "dark";
}) {
  const uid = useId().replace(/:/g, "");
  const lightId = `${uid}_l`;
  const darkId = `${uid}_d`;

  const renderLight = (extraClass = "") => (
    <svg
      className={`${className} ${extraClass}`.trim()}
      viewBox="0 0 512 512"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={`${lightId}_tile`}>
          <rect x="16" y="16" width="480" height="480" rx="112" />
        </clipPath>
        <clipPath id={`${lightId}_dome`}>
          <path d="M 93.98 334.41 A 168.00 168.00 0 1 1 418.02 334.41 A 306.00 306.00 0 0 0 93.98 334.41 Z" />
        </clipPath>
        <radialGradient id={`${lightId}_atmo`} cx="50%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.22" />
          <stop offset="40%" stopColor="#d4c4f1" stopOpacity="0.14" />
          <stop offset="72%" stopColor="#f4f6f9" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${lightId}_dawn`} x1="8%" y1="92%" x2="92%" y2="8%">
          <stop offset="0%" stopColor="#1d4ed8" />
          <stop offset="34%" stopColor="#2563eb" />
          <stop offset="72%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#d4c4f1" />
        </linearGradient>
        <radialGradient id={`${lightId}_core`} cx="50%" cy="98%" r="70%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.46" />
          <stop offset="32%" stopColor="#bae6fd" stopOpacity="0.22" />
          <stop offset="64%" stopColor="#38bdf8" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${lightId}_silk`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="38%" stopColor="#ffffff" stopOpacity="0.26" />
          <stop offset="64%" stopColor="#d4c4f1" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${lightId}_silk2`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
          <stop offset="48%" stopColor="#ffffff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#d4c4f1" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${lightId}_rim`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2563eb" stopOpacity="0" />
          <stop offset="22%" stopColor="#2563eb" stopOpacity="0.28" />
          <stop offset="40%" stopColor="#38bdf8" stopOpacity="0.82" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.96" />
          <stop offset="62%" stopColor="#d4c4f1" stopOpacity="0.72" />
          <stop offset="80%" stopColor="#2563eb" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="16" y="16" width="480" height="480" rx="112" fill="#ffffff" />
      <g clipPath={`url(#${lightId}_tile)`}>
        <rect x="16" y="16" width="480" height="480" fill={`url(#${lightId}_atmo)`} />
        <rect x="17.25" y="17.25" width="477.5" height="477.5" rx="110.75" fill="none" stroke="#e2e5e9" strokeWidth="2.5" />
        <path
          d="M 93.98 334.41 A 168.00 168.00 0 1 1 418.02 334.41 A 306.00 306.00 0 0 0 93.98 334.41 Z"
          fill={`url(#${lightId}_dawn)`}
        />
        <g clipPath={`url(#${lightId}_dome)`}>
          <path d="M 60 288 C 145 205, 250 130, 460 92 L 460 202 C 280 228, 178 286, 85 352 Z" fill={`url(#${lightId}_silk)`} />
          <path d="M 55 215 C 140 165, 240 112, 435 78 L 435 128 C 250 155, 165 205, 78 258 Z" fill={`url(#${lightId}_silk2)`} />
          <rect x="88" y="122" width="336" height="336" fill={`url(#${lightId}_core)`} />
          <path d="M 180.75 348.00 L 185.75 195.25 A 10.25 10.25 0 0 1 206.25 195.25 L 211.25 348.00 Z" fill="#14171b" />
          <path d="M 300.75 348.00 L 305.75 195.25 A 10.25 10.25 0 0 1 326.25 195.25 L 331.25 348.00 Z" fill="#14171b" />
          <path
            d="M 89.98 336.41 Q 141.98 316.41 196.00 210.00 Q 256.00 294.00 316.00 210.00 Q 370.02 316.41 422.02 336.41"
            fill="none"
            stroke="#14171b"
            strokeWidth="9.8"
            strokeLinecap="round"
          />
        </g>
        <circle cx="256" cy="594" r="306" fill="#14171b" />
        <path
          d="M 18.00 401.67 A 306.00 306.00 0 0 1 494.00 401.67"
          fill="none"
          stroke={`url(#${lightId}_rim)`}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );

  const renderDark = (extraClass = "") => (
    <svg
      className={`${className} ${extraClass}`.trim()}
      viewBox="0 0 512 512"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={`${darkId}_tile`}>
          <rect x="16" y="16" width="480" height="480" rx="112" />
        </clipPath>
        <clipPath id={`${darkId}_dome`}>
          <path d="M 93.98 334.41 A 168.00 168.00 0 1 1 418.02 334.41 A 306.00 306.00 0 0 0 93.98 334.41 Z" />
        </clipPath>
        <radialGradient id={`${darkId}_atmo`} cx="50%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#78a9ff" stopOpacity="0.34" />
          <stop offset="38%" stopColor="#38bdf8" stopOpacity="0.16" />
          <stop offset="68%" stopColor="#2563eb" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#101010" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${darkId}_sheen`} cx="50%" cy="0%" r="72%">
          <stop offset="0%" stopColor="#78a9ff" stopOpacity="0.09" />
          <stop offset="56%" stopColor="#101010" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${darkId}_dawn`} x1="10%" y1="90%" x2="90%" y2="10%">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="34%" stopColor="#38bdf8" />
          <stop offset="68%" stopColor="#d4c4f1" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
        <radialGradient id={`${darkId}_core`} cx="50%" cy="98%" r="74%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
          <stop offset="28%" stopColor="#d4c4f1" stopOpacity="0.38" />
          <stop offset="62%" stopColor="#38bdf8" stopOpacity="0.10" />
          <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${darkId}_silk`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="38%" stopColor="#ffffff" stopOpacity="0.36" />
          <stop offset="64%" stopColor="#d4c4f1" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${darkId}_silk2`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
          <stop offset="48%" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#d4c4f1" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${darkId}_rim`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2563eb" stopOpacity="0" />
          <stop offset="18%" stopColor="#2563eb" stopOpacity="0.46" />
          <stop offset="38%" stopColor="#38bdf8" stopOpacity="0.92" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="65%" stopColor="#d4c4f1" stopOpacity="0.90" />
          <stop offset="82%" stopColor="#2563eb" stopOpacity="0.40" />
          <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${darkId}_sphere`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#06070a" />
          <stop offset="28%" stopColor="#0b0c10" />
          <stop offset="100%" stopColor="#101010" />
        </linearGradient>
        <linearGradient id={`${darkId}_edge`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3a3a3f" />
          <stop offset="38%" stopColor="#262626" />
          <stop offset="100%" stopColor="#1d1d1f" />
        </linearGradient>
      </defs>
      <rect x="16" y="16" width="480" height="480" rx="112" fill="#101010" />
      <g clipPath={`url(#${darkId}_tile)`}>
        <rect x="16" y="16" width="480" height="480" fill={`url(#${darkId}_sheen)`} />
        <rect x="16" y="16" width="480" height="480" fill={`url(#${darkId}_atmo)`} />
        <path
          d="M 93.98 334.41 A 168.00 168.00 0 1 1 418.02 334.41 A 306.00 306.00 0 0 0 93.98 334.41 Z"
          fill={`url(#${darkId}_dawn)`}
        />
        <g clipPath={`url(#${darkId}_dome)`}>
          <path d="M 60 288 C 145 205, 250 130, 460 92 L 460 202 C 280 228, 178 286, 85 352 Z" fill={`url(#${darkId}_silk)`} />
          <path d="M 55 215 C 140 165, 240 112, 435 78 L 435 128 C 250 155, 165 205, 78 258 Z" fill={`url(#${darkId}_silk2)`} />
          <rect x="88" y="122" width="336" height="336" fill={`url(#${darkId}_core)`} />
          <path d="M 180.25 348.00 L 185.25 195.75 A 10.75 10.75 0 0 1 206.75 195.75 L 211.75 348.00 Z" fill="#06070a" />
          <path d="M 300.25 348.00 L 305.25 195.75 A 10.75 10.75 0 0 1 326.75 195.75 L 331.75 348.00 Z" fill="#06070a" />
          <path
            d="M 89.98 336.41 Q 141.98 316.41 196.00 210.00 Q 256.00 294.00 316.00 210.00 Q 370.02 316.41 422.02 336.41"
            fill="none"
            stroke="#06070a"
            strokeWidth="10.2"
            strokeLinecap="round"
          />
        </g>
        <circle cx="256" cy="594" r="306" fill={`url(#${darkId}_sphere)`} />
        <path
          d="M 18.00 401.67 A 306.00 306.00 0 0 1 494.00 401.67"
          fill="none"
          stroke={`url(#${darkId}_rim)`}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </g>
      <rect x="17.25" y="17.25" width="477.5" height="477.5" rx="110.75" fill="none" stroke={`url(#${darkId}_edge)`} strokeWidth="2.5" />
    </svg>
  );

  if (variant === "light") return renderLight();
  if (variant === "dark") return renderDark();
  return (
    <>
      {renderLight("mark-light")}
      {renderDark("mark-dark")}
    </>
  );
}
