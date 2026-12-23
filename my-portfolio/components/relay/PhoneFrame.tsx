import type { CSSProperties, ReactNode } from "react"
import { cn } from "@/lib/utils"

interface PhoneFrameProps {
  children: ReactNode
  className?: string
  style?: CSSProperties
}

/** A plain phone outline. Set its height; the width follows from the screen. */
export default function PhoneFrame({ children, className, style }: PhoneFrameProps) {
  return (
    <span className={cn("block rounded-[1.75rem] border border-[#58585A] bg-[#111] p-1.5", className)} style={style}>
      <span className="relative block aspect-[6/13] h-full overflow-hidden rounded-[1.35rem]">{children}</span>
    </span>
  )
}
