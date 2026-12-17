import Image from "next/image";
import { cn } from "@/lib/cn";

type PhoneFrameProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

/** Slim device chrome — corner radii match a real phone, not a pill. */
export function PhoneFrame({ src, alt, className, priority }: PhoneFrameProps) {
  return (
    <div className={cn("relative mx-auto w-[220px] sm:w-[240px]", className)}>
      <div
        className="relative rounded-[1.65rem] p-[2px] shadow-[0_28px_70px_rgba(0,0,0,0.55)] sm:rounded-[1.75rem]"
        style={{
          background:
            "linear-gradient(160deg, #5c5c60 0%, #242428 40%, #0e0e10 75%, #3a3a3e 100%)",
        }}
      >
        {/* Hardware buttons */}
        <span
          aria-hidden
          className="absolute -left-[2px] top-[15%] h-6 w-[2px] rounded-l-[1px] bg-[#4a4a4e]"
        />
        <span
          aria-hidden
          className="absolute -left-[2px] top-[24%] h-10 w-[2px] rounded-l-[1px] bg-[#4a4a4e]"
        />
        <span
          aria-hidden
          className="absolute -left-[2px] top-[38%] h-10 w-[2px] rounded-l-[1px] bg-[#4a4a4e]"
        />
        <span
          aria-hidden
          className="absolute -right-[2px] top-[28%] h-14 w-[2px] rounded-r-[1px] bg-[#4a4a4e]"
        />

        <div className="relative overflow-hidden rounded-[1.5rem] bg-black ring-1 ring-white/8 sm:rounded-[1.6rem]">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] ring-1 ring-inset ring-white/10"
          />

          <Image
            src={src}
            alt={alt}
            width={480}
            height={960}
            priority={priority}
            className="block h-auto w-full object-cover object-top"
          />

          <div
            aria-hidden
            className="absolute bottom-[6px] left-1/2 z-30 h-[3px] w-[90px] -translate-x-1/2 rounded-full bg-white/50"
          />
        </div>
      </div>
    </div>
  );
}
