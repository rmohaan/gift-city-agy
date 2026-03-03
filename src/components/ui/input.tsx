import * as React from "react"

import { cn } from "@/lib/utils"

export interface InputProps extends React.ComponentProps<"input"> {
  persona?: "nri" | "fii" | "lrs" | "fif";
}

function Input({ className, type, persona, ...props }: InputProps) {
  const personaFocus = persona ? {
    nri: "focus-visible:border-blue-500 focus-visible:ring-blue-500/50",
    fii: "focus-visible:border-emerald-500 focus-visible:ring-emerald-500/50",
    lrs: "focus-visible:border-purple-500 focus-visible:ring-purple-500/50",
    fif: "focus-visible:border-amber-500 focus-visible:ring-amber-500/50",
  }[persona] : "focus-visible:border-ring focus-visible:ring-ring/50";

  const personaBorder = persona ? {
    nri: "border-blue-200",
    fii: "border-emerald-200",
    lrs: "border-purple-200",
    fif: "border-amber-200",
  }[persona] : "border-input";

  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        personaBorder,
        "focus-visible:ring-[3px]",
        personaFocus,
        "aria-invalid:border-red-600 aria-invalid:text-red-900 focus-visible:aria-invalid:border-red-600 focus-visible:aria-invalid:ring-red-600/50",
        className
      )}
      {...props}
    />
  )
}

export { Input }
