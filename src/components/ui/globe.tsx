"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { SVG_GLOBE_PATH } from "@/components/ui/globe-utils/svg-globe-path";

interface GlobePinProps extends React.ComponentProps<"g"> {
  x: number;
  y: number;
}

export function GlobeGlow({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 rounded-full blur-3xl",
        className,
      )}
      {...props}
    />
  );
}

export function GlobeSvg({
  className,
  children,
  ...props
}: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 1259 477"
      className={cn("size-full", className)}
      preserveAspectRatio="xMidYMid meet"
      {...props}
    >
      <defs>
        <linearGradient
          id="paint0_linear_255_765"
          x1="629.21"
          y1="-67.3351"
          x2="629.21"
          y2="627.144"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.12" stopColor="#0a3d24" />
          <stop offset="0.42" stopColor="#13dc66" />
          <stop offset="0.88" stopColor="#e8edf4" />
        </linearGradient>
        <linearGradient
          id="gx_land_solid"
          x1="629.21"
          y1="0"
          x2="629.21"
          y2="477"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#0f5132" stopOpacity="0.92" />
          <stop offset="0.55" stopColor="#147a45" stopOpacity="0.78" />
          <stop offset="1" stopColor="#13dc66" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      {/* Base land — high contrast so continents read clearly */}
      <path
        d={SVG_GLOBE_PATH.p15b69c00}
        fillRule="evenodd"
        clipRule="evenodd"
        fill="url(#gx_land_solid)"
      />
      {/* Soft primary wash on top */}
      <path
        d={SVG_GLOBE_PATH.p15b69c00}
        fillRule="evenodd"
        clipRule="evenodd"
        fill="url(#paint0_linear_255_765)"
        fillOpacity="0.28"
      />

      {children}
    </svg>
  );
}

export function Globe({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "relative flex aspect-2/1 w-full items-center justify-center",
        className,
      )}
      {...props}
    />
  );
}

export function GlobePin({ x, y, ...props }: GlobePinProps) {
  return (
    <g {...props}>
      <circle cx={x} cy={y} r="4" className="fill-primary" />
      <circle cx={x} cy={y} r="12" className="fill-primary/20 animate-pulse" />
    </g>
  );
}

export default Globe;
