"use client"

import { useEffect, useState, type ReactNode } from "react"
import { Check } from "lucide-react"
import Segmented from "./Segmented"

// Small previews for the Relay cards. All names and amounts are made up.

const GREEN = "#084C35"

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

type ZelleView = "payees" | "send" | "activity"

const VIEWS: { label: string; value: ZelleView }[] = [
  { label: "Payees", value: "payees" },
  { label: "Send", value: "send" },
  { label: "Activity", value: "activity" },
]

const PAYEES = [
  { name: "Juniper Books", alias: "pay@juniper.example", status: "Enrolled", next: "Ready to receive money." },
  {
    name: "Cedar Dairy",
    alias: "hello@cedar.example",
    status: "Name mismatch",
    next: "Enrolled under another name. Check with them before sending.",
  },
  {
    name: "Elm Paper Goods",
    alias: "elm@paper.example",
    status: "Not enrolled",
    next: "They need to enroll before you can send.",
  },
]

function Payees() {
  const [selected, setSelected] = useState(0)
  return (
    <>
      <Rows>
        {PAYEES.map((payee, i) => (
          <button
            key={payee.name}
            type="button"
            aria-pressed={i === selected}
            onClick={() => setSelected(i)}
            className="flex w-full items-center justify-between gap-3 py-2 text-left cursor-pointer"
          >
            <span>
              <span className={`block text-[#1B1B1B] ${i === selected ? "font-medium" : ""}`}>{payee.name}</span>
              <span className="block text-neutral-500">{payee.alias}</span>
            </span>
            <span
              className="whitespace-nowrap"
              style={{ color: i === selected ? (i === 0 ? GREEN : "#1B1B1B") : "#737373" }}
            >
              {payee.status}
            </span>
          </button>
        ))}
      </Rows>
      <p aria-live="polite" className="border-t border-[#DEDBD4] pt-2 text-neutral-500">{PAYEES[selected].next}</p>
    </>
  )
}

function Send() {
  return (
    <>
      <p className="py-3 text-center font-serif text-2xl font-semibold tabular-nums text-[#1B1B1B]">$420.00</p>
      <div className="border-t border-[#DEDBD4]">
        <Rows>
          <Row title="To" value="Juniper Books" />
          <Row title="From" value="Operating Checking" />
          <Row
            title="MFA"
            value={
              <span className="inline-flex items-center gap-1" style={{ color: GREEN }}>
                <Check className="size-3" strokeWidth={2} /> Verified
              </span>
            }
          />
        </Rows>
      </div>
    </>
  )
}

function Activity() {
  return (
    <Rows>
      <Row title="Juniper Books" detail="Dec 18" value="-$420.00" note="Pending" />
      <Row title="Birch Street Market" detail="Dec 16" value="+$910.50" note="Settled" />
      <Row title="Alder Roasting Supply" detail="Dec 12" value="-$386.20" note="Settled" />
    </Rows>
  )
}

export function ZellePreview() {
  const [view, setView] = useState<ZelleView>("payees")
  return (
    <Frame>
      <Segmented label="Zelle screens" options={VIEWS} value={view} onSelect={setView} />
      {/* Fixed height, so switching screens never moves the card. */}
      <div className="mt-3 h-48">
        {view === "payees" && <Payees />}
        {view === "send" && <Send />}
        {view === "activity" && <Activity />}
      </div>
    </Frame>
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
            className={`rounded-md border border-[#D8D5CD] px-2.5 py-1.5 text-[11px] ${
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
