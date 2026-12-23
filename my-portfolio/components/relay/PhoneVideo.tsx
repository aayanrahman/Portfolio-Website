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

const TURN_MS = 700

/**
 * Turns the phone anticlockwise by up to 90 degrees, scaled so that its tilted
 * outline fits the box around it at every angle.
 */
function pose(phone: HTMLElement, box: HTMLElement, turned: number) {
  const degrees = 90 * turned * turned * (3 - 2 * turned)
  const angle = (degrees * Math.PI) / 180
  const { offsetWidth: w, offsetHeight: h } = phone
  const width = w * Math.cos(angle) + h * Math.sin(angle)
  const height = w * Math.sin(angle) + h * Math.cos(angle)
  const scale = Math.min(1, box.clientWidth / width, box.clientHeight / height)
  return `rotate(${-degrees.toFixed(2)}deg) scale(${scale.toFixed(4)})`
}

/** A portrait screen recording in a phone frame. Click to pause or play. */
export default function PhoneVideo({ src, label, landscape: { from, to } }: PhoneVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const box = useRef<HTMLButtonElement>(null)
  const phone = useRef<HTMLSpanElement>(null)
  const [paused, setPaused] = useState(false)

  // timeupdate only fires about four times a second, which is late enough to
  // see the camera screen on its side, so the clock is read every frame. The
  // turn is drawn here too, as one transform. Separate CSS transitions for
  // rotate and scale leave the browser to combine them, and cannot keep the
  // phone inside its box partway through.
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    let last: number | undefined
    let turned = 0 // 0 is upright, 1 is on its side.
    let drawn = ""
    const draw = (now: number) => {
      const time = ref.current?.currentTime ?? 0
      const target = time >= from && time < to ? 1 : 0
      const step = still.matches ? 1 : (now - (last ?? now)) / TURN_MS
      last = now
      turned = target > turned ? Math.min(target, turned + step) : Math.max(target, turned - step)

      if (phone.current && box.current) {
        const next = pose(phone.current, box.current, turned)
        if (next !== drawn) phone.current.style.transform = drawn = next
      }
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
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
      ref={box}
      type="button"
      onClick={toggle}
      aria-label={`${paused ? "Play" : "Pause"} video: ${label}`}
      className="relative flex h-[27.5rem] w-full min-w-0 cursor-pointer items-center justify-center rounded-md"
    >
      <PhoneFrame ref={phone} className="h-full shrink-0 will-change-transform">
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
