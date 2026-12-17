"use client";

import {
  createContext,
  useContext,
  useRef,
  type HTMLAttributes,
  type PropsWithChildren,
} from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
  type UseScrollOptions,
} from "framer-motion";
import { cn } from "@/lib/cn";

type StackingCardsContextValue = {
  progress: MotionValue<number>;
  scaleMultiplier: number;
  totalCards: number;
  reduceMotion: boolean;
};

const StackingCardsContext = createContext<StackingCardsContextValue | null>(
  null,
);

function useStackingCardsContext() {
  const context = useContext(StackingCardsContext);
  if (!context) {
    throw new Error("StackingCardItem must be used within StackingCards");
  }
  return context;
}

export function useStackingProgress(): MotionValue<number> {
  return useStackingCardsContext().progress;
}

type StackingCardsProps = PropsWithChildren<
  HTMLAttributes<HTMLDivElement> & {
    totalCards: number;
    scaleMultiplier?: number;
    scrollOptions?: Omit<UseScrollOptions, "target">;
  }
>;

export function StackingCards({
  children,
  className,
  totalCards,
  scaleMultiplier = 0.04,
  scrollOptions,
  ...props
}: StackingCardsProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
    ...scrollOptions,
  });

  return (
    <StackingCardsContext.Provider
      value={{
        progress: scrollYProgress,
        scaleMultiplier,
        totalCards,
        reduceMotion,
      }}
    >
      <div ref={targetRef} className={cn("relative", className)} {...props}>
        {children}
      </div>
    </StackingCardsContext.Provider>
  );
}

type StackingCardItemProps = PropsWithChildren<
  HTMLAttributes<HTMLDivElement> & {
    index: number;
    topPosition?: string;
    stickyTopClassName?: string;
  }
>;

export function StackingCardItem({
  index,
  topPosition,
  stickyTopClassName = "top-0",
  className,
  children,
  ...props
}: StackingCardItemProps) {
  const { progress, scaleMultiplier, totalCards, reduceMotion } =
    useStackingCardsContext();

  const scaleTo = 1 - (totalCards - index) * scaleMultiplier;
  const rangeScale = [index * (1 / totalCards), 1] as [number, number];
  const scale = useTransform(progress, rangeScale, [1, scaleTo]);
  const top = topPosition ?? `${6 + index * 1.5}%`;

  if (reduceMotion) {
    return (
      <div className={cn("relative", className)} {...props}>
        {children}
      </div>
    );
  }

  return (
    <div
      className={cn("sticky h-full", stickyTopClassName, className)}
      style={{ zIndex: index + 1 }}
      {...props}
    >
      <motion.div className="relative h-full origin-top" style={{ top, scale }}>
        {children}
      </motion.div>
    </div>
  );
}
