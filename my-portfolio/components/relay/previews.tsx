import type { ReactNode } from "react"

// Static drawings for the Relay cards. All names and amounts are made up.

function Rows({ children }: { children: ReactNode }) {
  return <div className="w-full max-w-72 divide-y divide-[#DEDBD4] text-[11px] leading-snug">{children}</div>
}

function Row({ title, detail, value }: { title: string; detail?: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <div>
        <p className="text-[#1B1B1B]">{title}</p>
        {detail && <p className="text-neutral-500">{detail}</p>}
      </div>
      <p className="text-neutral-600 whitespace-nowrap tabular-nums">{value}</p>
    </div>
  )
}

function CheckFrame({ sharp }: { sharp: boolean }) {
  return (
    <figure className="flex-1 min-w-0">
      <svg viewBox="0 0 240 132" className="w-full" fill="none" stroke="#1B1B1B" aria-hidden="true">
        <g style={sharp ? undefined : { filter: "blur(2px)" }} opacity={sharp ? 1 : 0.65}>
          <rect x="22" y="22" width="196" height="88" fill="#FCFCFA" strokeWidth="1" />
          <g fill="#1B1B1B" stroke="none" fontSize="8">
            <text x="32" y="38">Northwind Coffee Co.</text>
            <text x="32" y="63" fill="#6B6B6B">Pay to</text>
            <text x="60" y="62">Alder Roasting Supply</text>
            <text x="169" y="62" fontSize="9">$1,240.00</text>
            <text x="32" y="101" fill="#6B6B6B" letterSpacing="1.5">000000000 0000</text>
          </g>
          <path d="M58 66h98M32 80h176M150 98h58" strokeWidth="0.6" stroke="#A8A49B" />
          <path d="M154 95c6-9 9-8 8-2s7-7 10-4 5 3 9 0 7 1 14-1" strokeWidth="0.9" />
          {sharp && <rect x="164" y="51" width="48" height="15" stroke="#084C35" strokeWidth="1" />}
        </g>
        <path
          d="M10 26V10h16M214 10h16v16M230 106v16h-16M26 122H10v-16"
          stroke={sharp ? "#084C35" : "#A8A49B"}
          strokeWidth="1.5"
        />
      </svg>
      <figcaption className="mt-2 text-center text-[11px] leading-snug">
        <span className="block text-[#1B1B1B]">{sharp ? "Sharp, captured" : "Blurry, held back"}</span>
        <span className="block text-neutral-500">{sharp ? "Amount read on device" : "Tap to retake"}</span>
      </figcaption>
    </figure>
  )
}

export function CheckDepositPreview() {
  return (
    <div className="flex w-full items-center gap-4 sm:gap-10 sm:px-6">
      <CheckFrame sharp={false} />
      <CheckFrame sharp />
    </div>
  )
}

export function PayeePreview() {
  return (
    <Rows>
      <Row title="Juniper Books" detail="pay@juniper.example" value="Enrolled" />
      <Row title="Cedar Dairy" detail="hello@cedar.example" value="Name mismatch" />
      <Row title="Elm Paper Goods" detail="elm@paper.example" value="Not enrolled" />
    </Rows>
  )
}

const OTA_STEPS = ["PR comment", "Native diff check", "Bundle build", "Staged rollout"]

export function OtaPreview() {
  return (
    <div className="w-full max-w-72 text-[11px] leading-snug">
      <p className="mb-3 font-mono text-[#1B1B1B]">/ota</p>
      <ol className="border-l border-[#CFCBC2]">
        {OTA_STEPS.map((step) => (
          <li key={step} className="relative py-1 pl-4 text-neutral-600">
            <span aria-hidden="true" className="absolute left-0 top-1/2 h-px w-2.5 bg-[#CFCBC2]" />
            {step}
          </li>
        ))}
      </ol>
    </div>
  )
}

export function RtpPreview() {
  return (
    <Rows>
      <Row title="Harbour Bakery" detail="Real-time payment" value="+$1,240.00" />
      <Row title="Birch Street Market" detail="ACH" value="+$910.50" />
    </Rows>
  )
}

export function UpgradePreview() {
  return (
    <Rows>
      <Row title="React Native" value="0.86 → 0.88.1" />
      <Row title="iOS lifecycle" value="UIScene" />
      <Row title="CI" value="Xcode 27" />
    </Rows>
  )
}
