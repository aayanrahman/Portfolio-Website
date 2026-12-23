"use client"

import { useEffect, useState, type ReactNode } from "react"
import { Check } from "lucide-react"
import { experienceImages } from "@/lib/images"
import PhoneFrame from "./PhoneFrame"
import Segmented from "./Segmented"

// Small previews for the Relay cards. Drawn data is made up; the Zelle screens
// are real ones from a test environment.

const GREEN = "#1C4822"

function Rows({ children }: { children: ReactNode }) {
  return <div className="divide-y divide-[#DEDBD4]">{children}</div>
}

function Row({ title, detail, value, note }: { title: string; detail?: string; value: ReactNode; note?: string }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <div>
        <p className="text-[#1B1B1B]">{title}</p>
        {detail && <p className="text-neutral-500">{detail}</p>}
      </div>
      <div className="text-right whitespace-nowrap tabular-nums">
        <p className="text-[#1B1B1B]">{value}</p>
        {note && <p className="text-neutral-500">{note}</p>}
      </div>
    </div>
  )
}

function Frame({ children }: { children: ReactNode }) {
  return <div className="w-full max-w-80 text-[11px] leading-snug">{children}</div>
}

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

/* ---------- Over-the-air releases ---------- */

const GATES = ["PR comment", "Native diff: 0", "JS bundle built", "Staged rollout"]

export function OtaPreview() {
  // Gates passed so far. null means it has not been run.
  const [passed, setPassed] = useState<number | null>(null)
  const running = passed !== null && passed < GATES.length

  useEffect(() => {
    if (passed === null || passed >= GATES.length) return
    const timer = setTimeout(() => setPassed(passed + 1), 550)
    return () => clearTimeout(timer)
  }, [passed])

  return (
    <Frame>
      <div className="rounded-md border border-[#D8D5CD] bg-[#FCFCFA]">
        <p className="border-b border-[#E6E4DF] px-3 py-2 text-neutral-500">Pull request comment</p>
        <div className="flex items-center justify-between gap-3 px-3 py-2.5">
          <code className="font-mono text-xs text-[#1B1B1B]">/ota</code>
          <button
            type="button"
            aria-disabled={running}
            onClick={() => {
              if (!running) setPassed(0)
            }}
            className={`rounded-md border border-[#D8D5CD] px-2.5 py-1.5 pointer-coarse:px-4 pointer-coarse:py-3.5 text-[11px] ${
              running ? "text-neutral-400 cursor-default" : "text-[#1B1B1B] hover:bg-[#EEECE8] cursor-pointer"
            }`}
          >
            Run /ota
          </button>
        </div>
      </div>
      <ol className="mt-3">
        {GATES.map((gate, i) => {
          const done = passed !== null && i < passed
          return (
            <li key={gate} className={`flex items-center gap-2.5 py-1.5 ${done ? "text-[#1B1B1B]" : "text-neutral-500"}`}>
              <span
                className="flex size-4 items-center justify-center rounded-full border"
                style={{ borderColor: done ? GREEN : "#CFCBC2", color: GREEN }}
              >
                {done && <Check className="size-2.5" strokeWidth={2.5} />}
              </span>
              {gate}
            </li>
          )
        })}
      </ol>
      <p role="status" className="sr-only">{passed === GATES.length ? "All four checks passed" : ""}</p>
    </Frame>
  )
}

/* ---------- Real-time payments ---------- */

export function RtpPreview() {
  return (
    <Frame>
      <p className="text-neutral-500">Activity</p>
      <Rows>
        <Row title="Harbour Bakery" detail="Real-time payment" value="+$1,240.00" note="Settled in seconds" />
        <Row title="Birch Street Market" detail="ACH" value="+$910.50" note="Pending" />
      </Rows>
      <p className="mt-3 border-t border-[#DEDBD4] pt-3 text-neutral-500">Choose an account</p>
      <Rows>
        <Row title="Operating Checking" value={<span style={{ color: GREEN }}>Eligible</span>} />
        <div className="flex items-center justify-between gap-3 py-2 text-neutral-500">
          <p>Tax Savings</p>
          <p>Disabled, ineligible for RTP</p>
        </div>
      </Rows>
    </Frame>
  )
}

/* ---------- Platform upgrades ---------- */

const LEDGER = [
  { item: "React Native", from: "0.86", to: "0.88.1" },
  { item: "iOS lifecycle", from: "AppDelegate", to: "UIScene" },
  { item: "CI toolchain", from: "Xcode 26.6", to: "27.2" },
  { item: "Cold-start push", to: "Fixed" },
]

export function UpgradePreview() {
  return (
    <Frame>
      <dl className="divide-y divide-[#DEDBD4] border-y border-[#DEDBD4]">
        {LEDGER.map(({ item, from, to }) => (
          <div key={item} className="flex items-baseline justify-between gap-3 py-3">
            <dt className="text-neutral-500">{item}</dt>
            <dd className="whitespace-nowrap tabular-nums text-[#1B1B1B]">
              {from && <span className="text-neutral-500">{from} → </span>}
              {to}
            </dd>
          </div>
        ))}
      </dl>
    </Frame>
  )
}
