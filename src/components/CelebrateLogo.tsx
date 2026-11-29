import React from "react";

interface CelebrateLogoProps {
  className?: string;
  size?: number; // size in pixels, default 36
  showGlow?: boolean;
  variant?: "vector" | "3d";
}

export const CelebrateLogo: React.FC<CelebrateLogoProps> = ({
  className = "",
  size = 36,
  showGlow = true,
  variant = "vector",
}) => {
  if (variant === "3d") {
    return (
      <div
        className={`relative inline-flex items-center justify-center shrink-0 group ${className}`}
        style={{ width: size, height: size }}
        role="img"
        aria-label="CelebrateAI Celebration Emblem (3D)"
      >
        {showGlow && (
          <div
            className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-amber-500/30 via-violet-500/30 to-amber-500/30 blur-md pointer-events-none transition-all duration-500 group-hover:opacity-100 group-hover:blur-lg opacity-70"
            aria-hidden="true"
          />
        )}
        <img
          src="./celebrateai_app_logo.jpg"
          alt="CelebrateAI Logo"
          className="w-full h-full object-cover rounded-2xl relative shadow-lg shadow-black/50 border border-amber-400/40 transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 group ${className}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label="CelebrateAI Celebration Emblem"
    >
      {showGlow && (
        <div
          className="absolute -inset-1.5 rounded-2xl bg-gradient-to-tr from-amber-500/25 via-violet-500/20 to-amber-400/30 blur-md pointer-events-none transition-all duration-500 group-hover:scale-110 group-hover:opacity-100 opacity-70"
          aria-hidden="true"
        />
      )}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative drop-shadow-lg transition-transform duration-300 group-hover:scale-105"
      >
        <defs>
          {/* Deep Obsidian-Cosmic Canvas */}
          <linearGradient id="coolLogoBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1a142c" />
            <stop offset="45%" stopColor="#0d0e1a" />
            <stop offset="100%" stopColor="#06070c" />
          </linearGradient>

          {/* Liquid 24K Gold & Platinum Core */}
          <linearGradient id="coolLogoGold" x1="10%" y1="10%" x2="90%" y2="90%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="18%" stopColor="#fef08a" />
            <stop offset="45%" stopColor="#f59e0b" />
            <stop offset="78%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>

          {/* AI Intelligence Violet Flare */}
          <linearGradient id="coolLogoViolet" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5d0fe" />
            <stop offset="40%" stopColor="#c084fc" />
            <stop offset="85%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>

          {/* Metallic Dual-Tone Rim Border */}
          <linearGradient id="coolLogoBorder" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#f59e0b" stopOpacity="0.8" />
            <stop offset="70%" stopColor="#a855f7" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0.9" />
          </linearGradient>

          {/* Soft Ambient Radial Flare */}
          <radialGradient id="coolLogoCenterGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#a855f7" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#312e81" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Squircle Base with Metallic Double Border */}
        <rect
          x="2.5"
          y="2.5"
          width="59"
          height="59"
          rx="17"
          fill="url(#coolLogoBg)"
          stroke="url(#coolLogoBorder)"
          strokeWidth="1.75"
        />
        <rect
          x="4.5"
          y="4.5"
          width="55"
          height="55"
          rx="15"
          fill="none"
          stroke="#ffffff"
          strokeWidth="0.5"
          strokeOpacity="0.12"
        />

        {/* Ambient Center Glow */}
        <circle cx="32" cy="32" r="25" fill="url(#coolLogoCenterGlow)" />

        {/* Celebration Celestial Orbit Arc with Dotted Stardust */}
        <circle
          cx="32"
          cy="32"
          r="21.5"
          stroke="url(#coolLogoGold)"
          strokeWidth="0.85"
          strokeDasharray="2.5 3.5"
          strokeOpacity="0.4"
        />

        {/* Interlocking 'C' Ribbon Arch (Representing Celebrate & Connection) */}
        <path
          d="M 44 20 C 37 13, 21 15, 17 26 C 13 37, 21 49, 36 50 C 43 50.5, 47 46, 47 46"
          stroke="url(#coolLogoViolet)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />

        {/* Diagonal 4-Point Prismatic AI Starlight */}
        <g transform="rotate(45 32 32)">
          <path
            d="M 32 14 Q 32 32 14 32 Q 32 32 32 50 Q 32 32 50 32 Q 32 32 32 14 Z"
            fill="url(#coolLogoViolet)"
            opacity="0.88"
          />
        </g>

        {/* Primary Majestic 4-Point Celebration Supernova Star */}
        <path
          d="M 32 7 Q 32 32 7 32 Q 32 32 32 57 Q 32 32 57 32 Q 32 32 32 7 Z"
          fill="url(#coolLogoGold)"
        />

        {/* Faceted Light & Shadow Crease Overlays (3D Gem Effect) */}
        <path
          d="M 32 7 Q 32 32 32 57 L 32 32 Z"
          fill="#ffffff"
          opacity="0.25"
        />
        <path
          d="M 7 32 Q 32 32 57 32 L 32 32 Z"
          fill="#000000"
          opacity="0.15"
        />

        {/* Micro Effervescent Celebration Sparkles */}
        <path
          d="M 17 14 Q 17 17 14 17 Q 17 17 17 20 Q 17 17 20 17 Q 17 17 17 14 Z"
          fill="#fef08a"
          opacity="0.9"
        />
        <path
          d="M 47 14 Q 47 17 44 17 Q 47 17 47 20 Q 47 17 50 17 Q 47 17 47 14 Z"
          fill="#c084fc"
          opacity="0.95"
        />
        <path
          d="M 16 46 Q 16 48.5 13.5 48.5 Q 16 48.5 16 51 Q 16 48.5 18.5 48.5 Q 16 48.5 16 46 Z"
          fill="#fef08a"
          opacity="0.75"
        />
        <path
          d="M 48 45 Q 48 47.5 45.5 47.5 Q 48 47.5 48 50 Q 48 47.5 50.5 47.5 Q 48 47.5 48 45 Z"
          fill="#fde047"
          opacity="0.8"
        />

        {/* Core Diamond Jewel */}
        <circle cx="32" cy="32" r="4.5" fill="#ffffff" />
        <circle cx="32" cy="32" r="2.2" fill="#fef9c3" />
        <circle cx="31.2" cy="31.2" r="0.8" fill="#ffffff" />
      </svg>
    </div>
  );
};
