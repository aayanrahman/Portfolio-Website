"use client"

import {
  memo,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react"
import {
  ArrowLeftRight,
  Camera,
  ChevronRight,
  ChevronUp,
  CircleDollarSign,
  CreditCard,
  House,
  Info,
  Layers,
  Plus,
  ReceiptText,
  Search,
  Settings,
  SlidersHorizontal,
  Wifi,
  type LucideIcon,
} from "lucide-react"
import Segmented from "./Segmented"

type Layout = "before" | "after"

// The whole device is sized in one unit that tracks the stage width (--u), so
// it scales down to a phone without a resize listener. Proportions are measured
// from the Xcode simulator.
const u = (n: number) => `calc(var(--u) * ${n})`

const HALF_W = 20
const HEIGHT = 28.5
const DEPTH = 1
const FRAME = 0.2
const BEZEL = 0.4
const CORNER = 3.1
const HINGE_CORNER = 0.2
const STRIP_W = 3.5
const TAB_BAR_H = 3.4

const GREEN = "#1C4822"
const CREAM = "#F8F6EE"
const LIME = "#C8E267"
const HAIRLINE = "#E2DFD3"

const PRESETS = [
  { label: "Folded", value: 0 },
  { label: "Half-Fold", value: 120 },
  { label: "Unfolded", value: 180 },
]

const LAYOUTS: { label: string; value: Layout }[] = [
  { label: "Before", value: "before" },
  { label: "After", value: "after" },
]

const TABS: { label: string; Icon: LucideIcon }[] = [
  { label: "Home", Icon: House },
  { label: "Accounts", Icon: Layers },
  { label: "Cards", Icon: CreditCard },
  { label: "Payments", Icon: CircleDollarSign },
  { label: "Settings", Icon: Settings },
]

const ACTIONS: { label: string; Icon: LucideIcon }[] = [
  { label: "Deposit Check", Icon: Camera },
  { label: "Move Money", Icon: ArrowLeftRight },
  { label: "Request Money", Icon: ReceiptText },
  { label: "Add Money", Icon: CircleDollarSign },
]

const BALANCE = "$48,210.35"

/* ---------- Relay Home screen ---------- */

function Icon({ of: Glyph, size, stroke = 1.5 }: { of: LucideIcon; size: number; stroke?: number }) {
  return <Glyph strokeWidth={stroke} className="shrink-0" style={{ width: u(size), height: u(size) }} />
}

function Tabs() {
  return TABS.map((tab, i) => (
    <div
      key={tab.label}
      className="flex flex-col items-center"
      style={{ gap: u(0.15), color: i === 0 ? LIME : CREAM, fontSize: u(0.58), lineHeight: 1.3 }}
    >
      <Icon of={tab.Icon} size={1.15} stroke={1.3} />
      {tab.label}
    </div>
  ))
}

function StatusRing() {
  return (
    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" style={{ width: u(1.8), height: u(1.8) }}>
      <path d="M7.5 28.5a15 15 0 1 1 21 0" strokeWidth="2.4" strokeLinecap="round" />
      <g fill="currentColor" stroke="none" opacity="0.45">
        <circle cx="12.5" cy="32" r="1.1" />
        <circle cx="18" cy="33.2" r="1.1" />
        <circle cx="23.5" cy="32" r="1.1" />
      </g>
      <Wifi x="10" y="9.5" width="16" height="16" strokeWidth="3" />
    </svg>
  )
}

function Banner({ title, detail, height }: { title: string; detail: string; height: number }) {
  return (
    <div
      className="flex shrink-0 items-center justify-between"
      style={{ height: u(height), padding: `0 ${u(0.7)}`, background: LIME, borderRadius: u(0.15), gap: u(0.8) }}
    >
      <div style={{ lineHeight: 1.35 }}>
        <div className="font-semibold" style={{ fontSize: u(0.66) }}>{title}</div>
        <div style={{ fontSize: u(0.54), opacity: 0.8 }}>{detail}</div>
      </div>
      <Icon of={ChevronRight} size={0.9} />
    </div>
  )
}

function RoundButton({ of: Glyph }: { of: LucideIcon }) {
  return (
    <div
      className="flex items-center justify-center rounded-full"
      style={{ width: u(1.75), height: u(1.75), border: `1px solid ${GREEN}` }}
    >
      <Icon of={Glyph} size={0.85} />
    </div>
  )
}

/** `wide` is the open inner display; otherwise this is the cover display. */
const HomeScreen = memo(function HomeScreen({ wide, layout }: { wide: boolean; layout: Layout }) {
  const after = layout === "after"
  return (
    <div className="absolute inset-0" style={{ background: after ? GREEN : "#000", color: GREEN }}>
      <div
        className="absolute left-0 top-0 flex flex-col overflow-hidden"
        style={{
          right: u(STRIP_W),
          bottom: 0,
          background: CREAM,
          borderRadius: after ? 0 : `0 ${u(1.5)} ${u(1.5)} 0`,
        }}
      >
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden" style={{ paddingTop: u(1.2) }}>
          <div className="flex shrink-0 flex-col" style={{ padding: `0 ${u(0.8)}`, gap: u(0.65) }}>
            <Banner title="Snap receipts from your texts" detail="Enable SMS receipts" height={2.8} />
            <Banner
              title="Switch your business purchases in seconds"
              detail="Set your Relay card as the default across multiple merchants at once."
              height={wide ? 2.8 : 4}
            />
          </div>

          <div className="shrink-0" style={{ padding: `${u(1.2)} ${u(0.8)} 0` }}>
            <div className="font-serif font-bold tracking-tight" style={{ fontSize: u(1.3), lineHeight: 1.3 }}>
              Northwind Coffee Co.
            </div>
            <div
              className="flex items-center font-semibold"
              style={{ marginTop: u(0.8), gap: u(0.3), fontSize: u(0.6), lineHeight: 1.3 }}
            >
              Available balance <Icon of={Info} size={0.7} />
            </div>
            <div
              className="flex items-center justify-between"
              style={{ padding: `${u(0.3)} 0 ${u(0.55)}`, borderBottom: `1px solid ${HAIRLINE}` }}
            >
              <span className="font-serif tabular-nums" style={{ fontSize: u(1.4), lineHeight: 1.3 }}>{BALANCE}</span>
              <Icon of={ChevronUp} size={1} stroke={2} />
            </div>
            {wide && (
              <div
                className="flex items-center justify-between"
                style={{ height: u(2.2), fontSize: u(0.6), borderBottom: `1px solid ${HAIRLINE}` }}
              >
                <span className="flex items-center" style={{ gap: u(0.3) }}>
                  Total balance <Icon of={Info} size={0.7} />
                </span>
                <span className="tabular-nums">{BALANCE}</span>
              </div>
            )}
          </div>

          <div
            className="grid shrink-0 grid-cols-4 text-center font-medium"
            style={{ padding: `${u(1.4)} ${u(0.6)} ${u(1.1)}`, fontSize: u(0.6), lineHeight: 1.35 }}
          >
            {ACTIONS.map((action) => (
              <div key={action.label} className="flex flex-col items-center" style={{ gap: u(0.5) }}>
                <div
                  className="flex items-center justify-center rounded-full"
                  style={{ width: u(2.3), height: u(2.3), background: LIME }}
                >
                  <Icon of={action.Icon} size={0.95} />
                </div>
                <span style={{ maxWidth: wide ? undefined : u(3) }}>{action.label}</span>
              </div>
            ))}
          </div>

          <div
            className="relative flex-1"
            style={{ background: "#FFFEFA", borderRadius: `${u(1)} ${u(1)} 0 0`, padding: `${u(0.9)} ${u(0.8)} 0` }}
          >
            <div className="flex items-center justify-between">
              <span className="font-serif font-bold" style={{ fontSize: u(0.85) }}>Pending transactions</span>
              <span className="flex" style={{ gap: u(0.3) }}>
                <RoundButton of={Search} />
                <RoundButton of={SlidersHorizontal} />
              </span>
            </div>
            <div
              className="absolute flex items-center justify-center rounded-full"
              style={{
                width: u(1.9),
                height: u(1.9),
                right: u(0.75),
                top: u(-1.2),
                background: CREAM,
                boxShadow: `0 ${u(0.05)} ${u(0.3)} rgba(27,27,27,0.12)`,
              }}
            >
              <Icon of={Plus} size={0.95} />
            </div>
          </div>
        </div>

        {!after && (
          <div
            className="flex shrink-0 items-center justify-around"
            style={{ height: u(TAB_BAR_H), background: GREEN, padding: `0 ${u(0.4)}` }}
          >
            <Tabs />
          </div>
        )}
      </div>

      <div
        className="absolute inset-y-0 right-0 flex flex-col items-center"
        style={{ width: u(STRIP_W), padding: `${u(wide ? 1.3 : 1.1)} 0 ${u(2)}` }}
      >
        {!wide && (
          <div className="shrink-0 rounded-full bg-black" style={{ width: u(1.5), height: u(1.5), marginBottom: u(0.7) }} />
        )}
        <div
          className="flex flex-col items-center font-semibold text-white"
          style={{ fontSize: u(0.72), lineHeight: 1.3, gap: u(0.3) }}
        >
          1:06
          <StatusRing />
        </div>
        {after && (
          <div className="mt-auto flex flex-col" style={{ gap: u(0.6) }}>
            <Tabs />
          </div>
        )}
      </div>
    </div>
  )
})

/* ---------- Hardware ---------- */

const rad = (deg: number) => (deg * Math.PI) / 180
// Fixed precision keeps server and client markup identical.
const fix = (n: number) => Number(n.toFixed(3))

// Viewing distance. Short enough that the edges visibly converge on the spine.
const PERSPECTIVE = 78

// A slight turn when closed, so the spine shows as it does in the simulator.
const CLOSED_TURN = 13

/**
 * Both halves rotate about the spine. Above 90 degrees they open symmetrically
 * toward the viewer. Below it the whole device also turns, so the back of the
 * left half (the cover display) finishes facing front.
 */
function pose(angle: number) {
  const swing = 180 - angle
  const t = Math.min(angle / 90, 1)
  const right = angle >= 90 ? -swing / 2 : CLOSED_TURN - (45 + CLOSED_TURN) * t * t * (3 - 2 * t)
  const left = swing + right

  const leftZ = HALF_W * Math.sin(rad(left))
  const rightZ = -HALF_W * Math.sin(rad(right))
  // Stepping back as an edge swings forward keeps it inside the stage.
  const back = 0.6 * Math.max(leftZ, rightZ, 0)

  const edges = [
    { x: 0, z: 0 },
    { x: -HALF_W * Math.cos(rad(left)), z: leftZ },
    { x: HALF_W * Math.cos(rad(right)), z: rightZ },
  ].map(({ x, z }) => ({ x, scale: PERSPECTIVE / (PERSPECTIVE + back - z) }))

  // Centre the projected silhouette. Which edges are outermost depends on the
  // shift itself, so this settles over a few passes.
  let shift = 0
  let width = 0
  for (let pass = 0; pass < 4; pass++) {
    const at = (e: (typeof edges)[number]) => (e.x + shift) * e.scale
    const min = edges.reduce((a, b) => (at(b) < at(a) ? b : a))
    const max = edges.reduce((a, b) => (at(b) > at(a) ? b : a))
    shift = -(min.x * min.scale + max.x * max.scale) / (min.scale + max.scale)
    width = at(max) - at(min)
  }

  return {
    left: fix(left),
    right: fix(right),
    back: fix(back),
    shift: fix(shift),
    width: fix(width),
    // Looking down slightly mid-fold brings the top edge of the chassis into view.
    tilt: fix(-1 - 2 * Math.sin(rad(swing))),
    fold: fix(Math.sin(rad(Math.min(swing, 90)))),
  }
}

/** Aluminium frame, black bezel, then glass. `spine` is the hinge side. */
function Panel({
  spine,
  children,
  style,
}: {
  spine: "left" | "right"
  children: ReactNode
  style?: CSSProperties
}) {
  const corners = (outer: number, hinge: number) =>
    spine === "right"
      ? `${u(outer)} ${u(hinge)} ${u(hinge)} ${u(outer)}`
      : `${u(hinge)} ${u(outer)} ${u(outer)} ${u(hinge)}`
  const inset = (n: number, hinge: number) =>
    spine === "right" ? `${u(n)} ${u(hinge)} ${u(n)} ${u(n)}` : `${u(n)} ${u(n)} ${u(n)} ${u(hinge)}`
  const cover = style !== undefined

  return (
    <div
      className="absolute inset-0 [backface-visibility:hidden]"
      style={{
        background: "linear-gradient(115deg, #A5A5A8, #636366 18%, #4A4A4C 55%, #6E6E71 88%, #98989B)",
        borderRadius: corners(CORNER, HINGE_CORNER),
        padding: inset(FRAME, cover ? FRAME : 0),
        ...style,
      }}
    >
      <div
        className="h-full bg-black"
        style={{ borderRadius: corners(CORNER - FRAME, HINGE_CORNER), padding: inset(BEZEL, cover ? BEZEL : 0) }}
      >
        <div
          className="relative h-full overflow-hidden"
          style={{ borderRadius: corners(CORNER - FRAME - BEZEL, cover ? 0.4 : 0) }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}

function InnerHalf({ side, fold, layout }: { side: "left" | "right"; fold: number; layout: Layout }) {
  const left = side === "left"
  return (
    <Panel spine={left ? "right" : "left"}>
      <div className="absolute inset-y-0" style={{ width: "200%", left: left ? 0 : "-100%" }}>
        <HomeScreen wide layout={layout} />
      </div>
      <div className="absolute inset-0 bg-[#1B1B1B]" style={{ opacity: fix(fold * (left ? 0.05 : 0.1)) }} />
      <div
        className="absolute inset-0"
        style={{
          opacity: fix(0.12 + fold * 0.88),
          background: `linear-gradient(to ${left ? "left" : "right"}, rgba(27,27,27,0.24), rgba(27,27,27,0.07) 9%, rgba(27,27,27,0) 34%)`,
        }}
      />
    </Panel>
  )
}

// Slices through the chassis, front to back. Stacked, they give the rounded
// corners real depth, with a lighter band along the middle of the rim.
const SLICES = ["#3C3C3E", "#6E6E71", "#9A9A9D", "#A9A9AC", "#8E8E91", "#626265", "#3C3C3E"]

function Chassis({ spine }: { spine: "left" | "right" }) {
  const radius =
    spine === "right"
      ? `${u(CORNER)} ${u(HINGE_CORNER)} ${u(HINGE_CORNER)} ${u(CORNER)}`
      : `${u(HINGE_CORNER)} ${u(CORNER)} ${u(CORNER)} ${u(HINGE_CORNER)}`
  return (
    <>
      {SLICES.map((tone, i) => (
        <div
          key={i}
          className="absolute inset-0"
          style={{
            background: tone,
            borderRadius: radius,
            transform: `translateZ(${u(fix((-DEPTH * (i + 0.5)) / SLICES.length))})`,
          }}
        />
      ))}
      <Wall at={spine === "right" ? "0%" : "100%"} inset={CORNER} />
      <Wall at={spine === "right" ? "100%" : "0%"} inset={HINGE_CORNER} />
    </>
  )
}

/** Straight run of the rim, closing the gaps between slices when seen edge-on. */
function Wall({ at, inset }: { at: "0%" | "100%"; inset: number }) {
  return (
    <div
      className="absolute"
      style={{
        left: at,
        top: u(inset),
        bottom: u(inset),
        width: u(DEPTH),
        background: "linear-gradient(to right, #4A4A4C, #A9A9AC 45%, #7C7C7F 70%, #3C3C3E)",
        transformOrigin: "left",
        transform: "rotateY(90deg)",
      }}
    />
  )
}

function Button({ style }: { style: CSSProperties }) {
  return (
    <div
      className="absolute"
      style={{ background: "#77777A", borderRadius: u(0.08), transform: `translateZ(${u(-DEPTH / 2)})`, ...style }}
    />
  )
}

function Device({
  angle,
  layout,
  dragHandlers,
}: {
  angle: number
  layout: Layout
  dragHandlers: HTMLAttributes<HTMLDivElement>
}) {
  const { left, right, back, shift, width, tilt, fold } = pose(angle)
  const half: CSSProperties = { width: u(HALF_W), height: u(HEIGHT), transformStyle: "preserve-3d" }

  return (
    <div className="relative" style={{ perspective: u(PERSPECTIVE) }}>
      {/* Ground shadow. It follows the silhouette and lifts a little as the device opens flat. */}
      <div
        className="pointer-events-none absolute left-0"
        style={{
          top: u(HEIGHT - 0.6),
          width: u(HALF_W * 2),
          height: u(4.2),
          opacity: fix(0.55 + fold * 0.45),
          transform: `scaleX(${fix((width / (HALF_W * 2)) * 1.12)})`,
          background:
            "radial-gradient(closest-side, rgba(27,27,27,0.34), rgba(27,27,27,0.15) 45%, rgba(27,27,27,0.04) 75%, rgba(27,27,27,0))",
        }}
      />
      {/* This flat plane cuts in front of the turned halves, so it must not take the pointer. */}
      <div
        className="pointer-events-none relative"
        style={{
          width: u(HALF_W * 2),
          height: u(HEIGHT),
          transformStyle: "preserve-3d",
          transform: `translate3d(${u(shift)}, 0, ${u(-back)}) rotateX(${tilt}deg)`,
        }}
      >
        <div
          className="absolute right-0 top-0"
          style={{ ...half, transformOrigin: "left center", transform: `rotateY(${right}deg)` }}
        >
          <Button style={{ top: u(-0.13), left: u(9), width: u(2.6), height: u(0.3) }} />
          <Button style={{ top: u(-0.13), left: u(12.2), width: u(2.6), height: u(0.3) }} />
          <Button style={{ right: u(-0.13), top: u(8.2), width: u(0.3), height: u(4.4) }} />
          <Chassis spine="left" />
          <InnerHalf side="right" fold={fold} layout={layout} />
        </div>
        <div
          {...dragHandlers}
          className="pointer-events-auto absolute left-0 top-0 cursor-grab touch-pan-y active:cursor-grabbing"
          style={{ ...half, transformOrigin: "right center", transform: `rotateY(${left}deg)` }}
        >
          <Chassis spine="right" />
          <InnerHalf side="left" fold={fold} layout={layout} />
          <Panel spine="left" style={{ transform: `translateZ(${u(-DEPTH)}) rotateY(180deg)` }}>
            <HomeScreen wide={false} layout={layout} />
          </Panel>
        </div>
      </div>
    </div>
  )
}

function describe(layout: Layout) {
  return layout === "before"
    ? "Before: a dead black strip on the right, with the tab bar taking height from the bottom."
    : "After: the strip becomes the tab bar, and Home gets its full height back."
}

export default function DuoHome() {
  const [angle, setAngle] = useState(180)
  const [target, setTarget] = useState(180)
  const [layout, setLayout] = useState<Layout>("after")
  const frame = useRef(0)
  const drag = useRef<{ x: number; angle: number; travel: number } | null>(null)

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  const jumpTo = (next: number) => {
    cancelAnimationFrame(frame.current)
    setTarget(next)
    setAngle(next)
  }

  const foldTo = (next: number) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      jumpTo(next)
      return
    }
    cancelAnimationFrame(frame.current)
    setTarget(next)
    const from = angle
    const duration = 350 + Math.abs(next - from) * 3
    let start: number | undefined
    const step = (now: number) => {
      start ??= now
      const t = Math.min((now - start) / duration, 1)
      const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2
      setAngle(from + (next - from) * eased)
      if (t < 1) frame.current = requestAnimationFrame(step)
    }
    frame.current = requestAnimationFrame(step)
  }

  const endDrag = () => {
    drag.current = null
  }

  const dragHandlers = {
    onPointerDown: (e: ReactPointerEvent<HTMLDivElement>) => {
      if (e.button !== 0) return
      e.currentTarget.setPointerCapture(e.pointerId)
      jumpTo(angle)
      // offsetWidth ignores the 3D transform, so this is the half's true width.
      drag.current = { x: e.clientX, angle, travel: e.currentTarget.offsetWidth * 1.5 }
    },
    onPointerMove: (e: ReactPointerEvent<HTMLDivElement>) => {
      if (!drag.current) return
      const { x, angle: from, travel } = drag.current
      jumpTo(Math.max(0, Math.min(180, from - ((e.clientX - x) / travel) * 180)))
    },
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
  }

  const caption = describe(layout)

  return (
    <div>
      <div className="[container-type:inline-size] overflow-hidden bg-[#EEECE8]">
        <div
          role="img"
          aria-label={`Relay Home screen on an iPhone Duo with sample data. ${caption}`}
          className="flex aspect-[5/4] items-center justify-center pb-[2cqw] [--u:2.15cqw] sm:aspect-[16/9] sm:[--u:1.45cqw]"
        >
          <div aria-hidden="true" className="select-none">
            <Device angle={angle} layout={layout} dragHandlers={dragHandlers} />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-y border-[#E6E4DF] px-6 py-4 md:px-8">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <Segmented label="Fold position" options={PRESETS} value={target} onSelect={foldTo} />
          <Segmented label="Tab bar design" options={LAYOUTS} value={layout} onSelect={setLayout} />
          <label className="flex flex-1 items-center gap-3 min-w-40">
            <span className="sr-only">Hinge angle</span>
            <input
              type="range"
              min={0}
              max={180}
              value={Math.round(angle)}
              aria-valuetext={`${Math.round(angle)} degrees`}
              onChange={(e) => jumpTo(Number(e.target.value))}
              className="hinge-range"
            />
            <span className="w-9 text-right text-xs tabular-nums text-neutral-500">{Math.round(angle)}°</span>
          </label>
        </div>
        <p aria-live="polite" className="text-xs text-neutral-500 leading-relaxed">{caption}</p>
      </div>
    </div>
  )
}
