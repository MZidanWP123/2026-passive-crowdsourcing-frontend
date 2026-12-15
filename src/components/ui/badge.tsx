import type { HTMLAttributes } from "react";

type BadgeTone = "success" | "warning" | "danger" | "neutral";

export function Badge({ className = "", tone = "neutral", ...props }: HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone }) {
  return <span className={`ui-badge ui-badge--${tone} ${className}`} {...props} />;
}
