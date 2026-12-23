"use client"

import { useState } from "react"
import { Maximize2, X } from "lucide-react"
import { cn } from "@/lib/utils"
import useModal from "./useModal"

export type Shot = {
  src: string
  alt: string
  width: number
  height: number
  /**
   * framed: a border and rounded corners, for images with their own background.
   * plain: for images that already sit on the stage colour.
   */
  frame: "framed" | "plain"
  /** Width when enlarged. Narrower screens scroll sideways instead of shrinking the text. */
  enlarged: string
}

function Enlarged({ shot, title, onClose }: { shot: Shot; title: string; onClose: () => void }) {
  const { ref, close } = useModal()
  return (
    <dialog
      ref={ref}
      aria-label={`${title} screenshot`}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
      className="m-auto max-h-[92dvh] w-fit max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-[#E6E4DF] bg-[#F5F4F1] text-[#1B1B1B] backdrop:bg-[#1B1B1B]/25"
    >
      <div className="flex max-h-[calc(92dvh-2px)] flex-col">
        <div className="flex items-center justify-between gap-4 px-4 py-2">
          <p className="text-xs text-neutral-500">{title}</p>
          <button
            type="button"
            onClick={close}
            aria-label="Close screenshot"
            className="-mr-2 p-2 pointer-coarse:p-3.5 rounded-md text-neutral-500 hover:text-[#1B1B1B] cursor-pointer"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="min-h-0 overflow-auto overscroll-contain px-4 pb-4">
          <img
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            className={cn("h-auto max-w-none", shot.frame !== "plain" && "rounded-lg border border-[#D8D5CD]", shot.enlarged)}
          />
        </div>
      </div>
    </dialog>
  )
}

/** A screenshot on a fixed-height stage. Click to enlarge. */
export default function Screenshot({ shot, title }: { shot: Shot; title: string }) {
  const [open, setOpen] = useState(false)
  const { src, alt, width, height, frame } = shot

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative flex h-84 w-full shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-[#E6E4DF] bg-[#F5F4F1] px-3 py-8"
      >
        <span className="sr-only">Enlarge screenshot: </span>
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          className={cn("h-auto max-h-full w-auto max-w-full object-contain", frame === "framed" && "rounded-md border border-[#D8D5CD]")}
        />
        <Maximize2
          aria-hidden="true"
          strokeWidth={1.5}
          className="absolute bottom-3 right-3 size-3.5 text-neutral-400 group-hover:text-[#1B1B1B]"
        />
      </button>
      {open && <Enlarged shot={shot} title={title} onClose={() => setOpen(false)} />}
    </>
  )
}
