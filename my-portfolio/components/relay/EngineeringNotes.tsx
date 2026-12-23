"use client"

import { useEffect, useRef } from "react"
import { X } from "lucide-react"

export type Notes = {
  problem: string
  decisions: { title: string; body: string }[]
}

interface EngineeringNotesProps {
  title: string
  domain: string
  notes: Notes
  stack: string[]
  onClose: () => void
}

export default function EngineeringNotes({ title, domain, notes, stack, onClose }: EngineeringNotesProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()

    const { body } = document
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    body.style.overflow = "hidden"
    body.style.paddingRight = `${scrollbar}px`
    return () => {
      body.style.overflow = ""
      body.style.paddingRight = ""
    }
  }, [])

  // Closing through the element, not by unmounting, is what returns focus to
  // the button that opened it.
  const close = () => ref.current?.close()

  return (
    <dialog
      ref={ref}
      aria-labelledby="relay-notes-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
      className="m-0 ml-auto h-dvh max-h-none w-full max-w-lg overflow-y-auto overscroll-contain border-l border-[#E6E4DF] bg-[#FCFCFA] text-[#1B1B1B] backdrop:bg-[#1B1B1B]/25"
    >
      <div className="min-h-full px-6 pb-6 md:px-10 md:pb-10">
        {/* On a phone the drawer covers the backdrop, so the close button has to stay in reach. */}
        <div className="sticky top-0 -mx-6 mb-4 flex items-start justify-between gap-4 bg-[#FCFCFA] px-6 pb-4 pt-6 md:-mx-10 md:px-10 md:pt-10">
          <div>
            <p className="text-xs text-neutral-500 mb-1">{domain}</p>
            <h3 id="relay-notes-title" className="font-serif font-semibold text-xl leading-snug">{title}</h3>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close engineering notes"
            className="-mr-2 -mt-1 p-2 pointer-coarse:-mr-3.5 pointer-coarse:-mt-2.5 pointer-coarse:p-3.5 rounded-md text-neutral-500 hover:text-[#1B1B1B] cursor-pointer"
          >
            <X className="size-4" />
          </button>
        </div>

        <h4 className="text-xs text-neutral-500 mb-2">The problem</h4>
        <p className="text-sm text-[#4A4A4A] leading-relaxed mb-8">{notes.problem}</p>

        <h4 className="text-xs text-neutral-500 mb-2">Decisions and trade-offs</h4>
        <dl className="border-t border-[#E6E4DF] mb-8">
          {notes.decisions.map((d) => (
            <div key={d.title} className="border-b border-[#E6E4DF] py-4">
              <dt className="text-sm font-medium mb-1">{d.title}</dt>
              <dd className="text-sm text-[#4A4A4A] leading-relaxed">{d.body}</dd>
            </div>
          ))}
        </dl>

        <p className="text-xs text-neutral-500">{stack.join(", ")}</p>
      </div>
    </dialog>
  )
}
