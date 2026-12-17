import * as React from "react";
import { cn } from "@/lib/utils";

export function Pulse({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "relative flex size-2 [&>*:first-child]:bg-primary/50 [&>*:last-child]:bg-primary/90",
        className,
      )}
      {...props}
    >
      <span className="absolute inline-flex size-full animate-ping rounded-full" />
      <span className="relative inline-flex size-full rounded-full" />
    </div>
  );
}
