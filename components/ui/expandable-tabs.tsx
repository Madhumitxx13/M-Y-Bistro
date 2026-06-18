"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { type LucideIcon } from "lucide-react";
import { useOnClickOutside } from "usehooks-ts";
import { cn } from "@/lib/utils";

export type Tab = {
  title: string;
  icon: LucideIcon;
  href: string;
};

const buttonVariants = {
  initial: { gap: 0, paddingLeft: ".6rem", paddingRight: ".6rem" },
  animate: (active: boolean) => ({
    gap: active ? ".5rem" : 0,
    paddingLeft: active ? "1rem" : ".6rem",
    paddingRight: active ? "1rem" : ".6rem",
  }),
};

const spanVariants = {
  initial: { width: 0, opacity: 0 },
  animate: { width: "auto", opacity: 1 },
  exit: { width: 0, opacity: 0 },
};

const transition = { delay: 0.05, type: "spring" as const, bounce: 0, duration: 0.5 };

export function ExpandableTabs({
  tabs,
  className,
  activeIndex,
  onSelect,
}: {
  tabs: Tab[];
  className?: string;
  activeIndex?: number | null;
  onSelect?: (index: number) => void;
}) {
  const [selected, setSelected] = React.useState<number | null>(
    activeIndex ?? null
  );
  const outsideRef = React.useRef<HTMLDivElement>(null);
  useOnClickOutside(outsideRef as React.RefObject<HTMLElement>, () =>
    setSelected(null)
  );

  React.useEffect(() => {
    if (activeIndex !== undefined) setSelected(activeIndex);
  }, [activeIndex]);

  const handle = (index: number) => {
    setSelected(index);
    onSelect?.(index);
  };

  return (
    <div
      ref={outsideRef}
      className={cn(
        "flex flex-wrap items-center justify-center gap-1 rounded-full p-1",
        className
      )}
    >
      {tabs.map((tab, index) => {
        const Icon = tab.icon;
        const active = selected === index;
        return (
          <motion.a
            key={tab.title}
            href={tab.href}
            variants={buttonVariants}
            initial="initial"
            animate="animate"
            custom={active}
            onClick={() => handle(index)}
            onMouseEnter={() => setSelected(index)}
            transition={transition}
            className={cn(
              "relative flex items-center rounded-full px-3 py-2 text-sm font-medium transition-colors duration-300",
              active
                ? "bg-gold text-cocoa shadow-[0_6px_18px_-6px_rgba(242,207,90,0.8)]"
                : "text-cocoa/80 hover:bg-white/50 hover:text-cocoa"
            )}
          >
            <Icon size={18} strokeWidth={2.1} />
            <AnimatePresence initial={false}>
              {active && (
                <motion.span
                  variants={spanVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={transition}
                  className="overflow-hidden whitespace-nowrap"
                >
                  {tab.title}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.a>
        );
      })}
    </div>
  );
}
