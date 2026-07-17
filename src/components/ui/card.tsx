import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-line bg-paper p-7 transition-all duration-300",
        className
      )}
      {...props}
    />
  );
}

export function Badge({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "font-mono-tag inline-flex items-center rounded-full border border-ink/10 bg-ivory px-3 py-1 text-[12px] text-ink/70",
        className
      )}
      {...props}
    />
  );
}
