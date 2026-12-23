"use client"

import { useState } from "react"
import { experienceImages } from "@/lib/images"
import PhoneFrame from "./PhoneFrame"
import Segmented from "./Segmented"

// The Zelle screens are real ones from a test environment.

/* ---------- Zelle ---------- */

const { zelle } = experienceImages.relay

const ZELLE_SCREENS = [
  { label: "Method", src: zelle.method, alt: "Select a payment method, with Zelle listed at $0" },
  { label: "Verify", src: zelle.verify, alt: "Confirm Zelle phone number, showing the recipient can receive payments" },
  { label: "Feed", src: zelle.feed, alt: "Posted transactions with Zelle payments, one of them returned" },
  {
    label: "Timeline",
    src: zelle.timeline,
    alt: "Zelle payment status timeline: submitted, approved, sent with Zelle, then failed with a refund on its way",
  },
]

export function ZellePreview() {
  const [active, setActive] = useState(0)
  return (
    <div className="flex w-full max-w-80 flex-col items-center gap-5">
      <div className="w-full">
        <Segmented
          label="Zelle screens"
          options={ZELLE_SCREENS.map(({ label }, i) => ({ label, value: i }))}
          value={active}
          onSelect={setActive}
          fill
        />
      </div>
      <PhoneFrame className="h-[24.5rem]">
        {/* All four stay mounted, so switching never waits on a download. */}
        {ZELLE_SCREENS.map(({ label, src, alt }, i) => (
          <img
            key={label}
            src={src}
            alt={alt}
            className={`absolute inset-0 h-full w-full object-cover ${i === active ? "" : "invisible"}`}
          />
        ))}
      </PhoneFrame>
    </div>
  )
}
