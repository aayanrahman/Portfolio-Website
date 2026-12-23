"use client"

import { useState } from "react"
import { Maximize2, X } from "lucide-react"
import { cn } from "@/lib/utils"
import PhoneFrame from "./PhoneFrame"
import useModal from "./useModal"

export type Shot = {
  src: string
  alt: string
  width: number
  height: number
  /**
   * phone: a portrait screen in a phone that runs off the bottom of the stage.
   * framed: a border and rounded corners, for images with their own background.
   * plain: for images that already sit on the stage colour.
   */
  frame: "phone" | "framed" | "plain"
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
  const image = { src, width, height, loading: "lazy" } as const

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "group relative flex h-84 w-full shrink-0 cursor-pointer justify-center overflow-hidden rounded-lg border border-[#E6E4DF] bg-[#F5F4F1]",
          frame === "phone" ? "items-start pt-4" : "items-center p-3",
        )}
      >
        <span className="sr-only">Enlarge screenshot: </span>
        {frame === "phone" ? (
          <PhoneFrame className="w-50 shrink-0">
            <img {...image} alt={alt} className="absolute inset-x-0 top-0 h-auto w-full" />
          </PhoneFrame>
        ) : (
          <img
            {...image}
            alt={alt}
            className={cn("h-auto max-h-full w-full object-contain", frame === "framed" && "rounded-md border border-[#D8D5CD]")}
          />
        )}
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
