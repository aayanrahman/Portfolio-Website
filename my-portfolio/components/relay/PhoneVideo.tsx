"use client"

import { useEffect, useRef, useState } from "react"
import { Play } from "lucide-react"
import PhoneFrame from "./PhoneFrame"

interface PhoneVideoProps {
  src: string
  label: string
  /** Seconds during which the app is held sideways, so the phone turns with it. */
  landscape: { from: number; to: number }
}

/** A portrait screen recording in a phone frame. Click to pause or play. */
export default function PhoneVideo({ src, label, landscape: { from, to } }: PhoneVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(false)
  const [sideways, setSideways] = useState(false)

  // timeupdate only fires about four times a second, which is late enough to
  // see the camera screen on its side, so the clock is read every frame.
  useEffect(() => {
    let frame = 0
    const read = () => {
      const time = ref.current?.currentTime ?? 0
      setSideways(time >= from && time < to)
      frame = requestAnimationFrame(read)
    }
    frame = requestAnimationFrame(read)
    return () => cancelAnimationFrame(frame)
  }, [from, to])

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
      className="relative flex h-[27.5rem] w-full cursor-pointer items-center justify-center rounded-md [container-type:inline-size]"
    >
      <PhoneFrame
        className="h-full shrink-0 motion-reduce:!transition-none"
        // On its side the phone is as wide as it was tall. tan(atan2()) divides
        // two lengths, giving the scale that fits it to the space available.
        // It shrinks early and grows back late, because its diagonal is widest
        // partway through the turn.
        style={{
          rotate: sideways ? "-90deg" : "0deg",
          scale: sideways ? "min(1, tan(atan2(94cqw, 27.5rem)))" : "1",
          transition: `rotate 700ms ease-in-out, scale 350ms ease-in-out ${sideways ? "0ms" : "350ms"}`,
        }}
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
          className="h-full w-full object-cover"
        >
          <source src={src} type="video/mp4" />
        </video>
      </PhoneFrame>
      {paused && (
        <span className="absolute inset-0 m-auto flex size-10 items-center justify-center rounded-full bg-[#FCFCFA] text-[#1B1B1B]">
          <Play className="size-4" strokeWidth={1.5} />
        </span>
      )}
    </button>
  )
}
