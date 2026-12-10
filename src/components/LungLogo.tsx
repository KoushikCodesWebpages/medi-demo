import React from "react";
import Image from "next/image";

interface LungLogoProps {
  className?: string;
  size?: number;
  priority?: boolean;
}

/**
 * Renders the official uploaded Western Respiratory & Sleep dual-lobe logo.
 * Marked decorative (`alt=""`) when paired alongside visible practice titles.
 */
export function LungLogo({
  className = "w-11 h-11 object-contain",
  size = 48,
  priority = false,
}: LungLogoProps) {
  return (
    <Image
      src="/images/logo.png"
      alt=""
      width={size}
      height={size}
      priority={priority}
      className={className}
    />
  );
}
