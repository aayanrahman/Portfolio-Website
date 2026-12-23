"use client"

import { useRef, useState } from "react"
import { Play } from "lucide-react"

/** A portrait screen recording in a plain phone frame. Click to pause or play. */
export default function PhoneVideo({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(false)

  const toggle = () => {
    const video = ref.current
    if (!video) return
    if (video.paused) void video.play()
    else video.pause()
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`${paused ? "Play" : "Pause"} video: ${label}`}
      className="relative block w-44 shrink-0 cursor-pointer rounded-[1.75rem] border border-[#58585A] bg-[#111] p-1.5"
    >
      <video
        ref={ref}
        autoPlay
        muted
        loop
        playsInline
        controls={false}
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        className="block aspect-[6/13] w-full rounded-[1.35rem] object-cover"
      >
        <source src={src} type="video/mp4" />
      </video>
      {paused && (
        <span className="absolute inset-0 m-auto flex size-10 items-center justify-center rounded-full bg-[#FCFCFA] text-[#1B1B1B]">
          <Play className="size-4" strokeWidth={1.5} />
        </span>
      )}
    </button>
  )
}
