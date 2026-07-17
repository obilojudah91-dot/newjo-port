import { cn } from "@/lib/utils";

/**
 * The site's signature structural device: every section is introduced with
 * real code syntax lifted from Obilo's own vernacular (JSX tags, imports,
 * shell prompts) instead of a generic 01 / 02 / 03 counter. The syntax
 * itself communicates what the section is for.
 */
export function SectionTag({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "font-mono-tag inline-flex items-center gap-2 text-[13px] font-medium tracking-wide text-signal",
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-signal" />
      {children}
    </span>
  );
}
