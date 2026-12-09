import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  customLogoUrl?: string | null;
}

export default function BrandLogo({
  variant = "light",
  size = "md",
  customLogoUrl = null,
}: BrandLogoProps) {
  const iconSize = size === "sm" ? 32 : size === "lg" ? 44 : 38;
  const primaryText = variant === "light" ? "#FFFFFF" : "#0A192F";
  const subText = variant === "light" ? "#7CC4FA" : "#007BFF";

  return (
    <span className={`mf-logo mf-logo-${size}`}>
      {customLogoUrl ? (
        <img
          src={customLogoUrl}
          alt="Mechaform Designs logo"
          width={iconSize}
          height={iconSize}
          style={{
            width: iconSize,
            height: iconSize,
            objectFit: "contain",
            borderRadius: "8px",
          }}
        />
      ) : (
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="logoOuter" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00C6FF" />
              <stop offset="100%" stopColor="#007BFF" />
            </linearGradient>
          </defs>
          <rect
            x="2"
            y="2"
            width="60"
            height="60"
            rx="14"
            fill={variant === "light" ? "#0F294A" : "#0A192F"}
            stroke="url(#logoOuter)"
            strokeWidth="2"
          />
          {/* Precision hexagonal CAD outer frame */}
          <polygon
            points="32,11 50,21.5 50,42.5 32,53 14,42.5 14,21.5"
            stroke="#00C6FF"
            strokeOpacity="0.8"
            strokeWidth="2"
            fill="none"
          />
          {/* Isometric M mechanical bridge */}
          <polyline
            points="20,40 20,25 32,33 44,25 44,40"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Precision vertical axis */}
          <line
            x1="32"
            y1="33"
            x2="32"
            y2="46"
            stroke="#00C6FF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="32" cy="18.5" r="2.5" fill="#00C6FF" />
        </svg>
      )}
      <span className="mf-logo-words">
        <span className="mf-logo-title" style={{ color: primaryText }}>
          MECHAFORM
        </span>
        <span className="mf-logo-sub" style={{ color: subText }}>
          DESIGNS
        </span>
      </span>
    </span>
  );
}
