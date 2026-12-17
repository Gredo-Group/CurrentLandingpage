"use client";

import { InfoIcon } from "lucide-react";
import { Globe, GlobeSvg } from "@/components/ui/globe";
import { Pulse } from "@/components/ui/globe-utils/pulse";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/globe-utils/tooltip";

/** Standalone demo of the shadcn/21st Globe (Radix tooltip API). */
export function GlobeDemo() {
  return (
    <TooltipProvider>
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Globe>
          <GlobeSvg>
            <foreignObject x={200} y={180} width={20} height={20}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    className="flex size-full items-center justify-center"
                  >
                    <Pulse />
                  </button>
                </TooltipTrigger>
                <TooltipContent className="flex flex-col gap-1.5 pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-muted-foreground">USA Kansas</p>
                    <p className="font-medium tabular-nums">$121,000</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <InfoIcon className="text-destructive" size={16} />
                    <p className="text-xs text-destructive/80">only 8 left</p>
                  </div>
                </TooltipContent>
              </Tooltip>
            </foreignObject>

            <foreignObject x={600} y={80} width={40} height={40}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    className="flex size-full items-center justify-center"
                  >
                    <Pulse />
                  </button>
                </TooltipTrigger>
                <TooltipContent className="flex flex-col gap-1.5 pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-muted-foreground">Europe France</p>
                    <p className="font-medium tabular-nums">$121,000</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <InfoIcon className="text-amber-400" size={16} />
                    <p className="text-xs text-amber-500/90">15 left</p>
                  </div>
                </TooltipContent>
              </Tooltip>
            </foreignObject>
          </GlobeSvg>
        </Globe>
      </div>
    </TooltipProvider>
  );
}

export default GlobeDemo;
