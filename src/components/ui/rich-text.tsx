import { cn } from "@/lib/utils";

// Renders "**highlighted**" segments of a translation string as emphasised spans.
export function RichText({ text, className }: { text: string; className?: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className={cn("text-gray-900 dark:text-white font-medium", className)}>
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
}
