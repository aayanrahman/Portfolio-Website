"use client"

import { useState, type ReactNode } from "react"
import Tag from "@/components/Tag"
import { experienceImages, videos } from "@/lib/images"
import DuoHome from "./DuoHome"
import EngineeringNotes, { type Notes } from "./EngineeringNotes"
import PhoneVideo from "./PhoneVideo"
import Screenshot, { type Shot } from "./Screenshot"
// TODO: Uncomment once Zelle launches publicly
// import { ZellePreview } from "./previews"

type RelayWork = {
  title: string
  domain: string
  domainVariant: "mint" | "blush" | "blue"
  description: string
  stack: string[]
  preview?: ReactNode
  screenshot?: Shot
  /** Portrait recording. Makes the card wide, with the phone beside the copy. */
  video?: { src: string; landscape: { from: number; to: number } }
  notes: Notes
}

const duo: RelayWork = {
  title: "iPhone Duo, End to End",
  domain: "Mobile",
  domainVariant: "blue",
  description:
    "Led Relay's iPhone Duo support from the first layout with Product Design through the Xcode 27 and iOS 27 migration, device testing, bug review, and rollout. The side tab bar takes over the black status strip on the right edge and gives the Home screen its full height back.",
  stack: ["React Native", "TypeScript", "Responsive UI", "iOS 27", "Xcode 27"],
  notes: {
    problem:
      "The iPhone Duo keeps its status bar in a vertical strip about 84pt wide on the right edge. The app stopped short of it, so people saw a dead black column beside a tab bar that still took height from the bottom of the screen.",
    decisions: [
      {
        title: "Use the strip instead of avoiding it",
        body: "The system already reserves that edge for the time and battery. Moving navigation there puts two fixed elements in one place and returns the bottom of the screen to content.",
      },
      {
        title: "Colour to the edge, content inside the inset",
        body: "The green runs the full height and touches the screen edge. The tabs respect the inset and stack from the bottom, so they never collide with the status bar above them.",
      },
      {
        title: "Same edge, folded or open",
        body: "The strip sits on the right edge in both positions, so navigation stays put as the device unfolds. The cost is a second tab bar layout to maintain, with the same five destinations in the same order.",
      },
      {
        title: "One owner from layout to rollout",
        body: "The layout, the Xcode 27 and iOS 27 migration, device testing, bug review, and rollout were led as one piece of work. A change to any of them could affect the others, so they were checked together.",
      },
    ],
  },
}

const artifacts: RelayWork[] = [
  {
    title: "Camera-First Check Deposit",
    domain: "Mobile",
    domainVariant: "blue",
    description:
      "Flipped check deposit from form-first to camera-first, with on-device OCR filling in the amount through iOS Vision and Android ML Kit. Shipped live blur and lighting checks on Android, with tap to retake.",
    stack: ["React Native", "iOS Vision", "ML Kit OCR", "Android Camera"],
    // The camera is on screen from 2.5s to 7.4s. The turn starts just before
    // each cut, so the phone is already moving when the screen changes.
    video: { src: videos.checkDeposit, landscape: { from: 2.1, to: 7.05 } },
    notes: {
      problem:
        "The old flow asked people to type details that were already printed on the check in their hand. A poor photo also surfaced late, after the work of filling in the form was done.",
      decisions: [
        {
          title: "Photo first, form second",
          body: "Starting with the camera lets the check fill in the amount. The form is still there, but it becomes something to confirm.",
        },
        {
          title: "Read the amount on the device",
          body: "On-device OCR avoids a network round trip just to read a number. The trade-off is two recognisers, Vision on iOS and ML Kit on Android, that have to behave like one feature.",
        },
        {
          title: "Judge quality before capture",
          body: "Blur and lighting are checked while the camera is live, when moving the phone still helps. If a photo is not good enough, a tap retakes it.",
        },
      ],
    },
  },
  // TODO: Uncomment once Zelle launches publicly
  // {
  //   title: "Zelle Payees & Send",
  //   domain: "Payments",
  //   domainVariant: "mint",
  //   description:
  //     "Built the mobile Zelle payee and send flow end to end, covering enrollment checks, MFA before sending, and duplicate aliases. Also fixed how bank verification errors were classified across backend services.",
  //   stack: ["React Native", "TypeScript", "Node.js", "Payments"],
  //   preview: <ZellePreview />,
  //   notes: {
  //     problem:
  //       "A Zelle payment goes to an email or phone number, so the app has to establish who is behind it before money moves. Verification can fail in several ways, and each one needs a different next step from the sender.",
  //     decisions: [
  //       {
  //         title: "Three outcomes, not pass or fail",
  //         body: "Enrolled, name mismatch, and not enrolled are separate states. A mismatch asks the sender to check the recipient, while a missing enrollment is something only the recipient can fix.",
  //       },
  //       {
  //         title: "Match specific errors before general ones",
  //         body: "A broad rule placed early swallows the precise cause and shows a vague message. Checking the narrow cases first keeps the useful answer, but the order of the rules now matters and has to be protected.",
  //       },
  //       {
  //         title: "MFA gates the send",
  //         body: "Sending waits for multi-factor authentication. It adds a step, which is a fair price at the point where money leaves the account.",
  //       },
  //     ],
  //   },
  // },
  {
    title: "Over-the-Air Releases",
    domain: "Tooling",
    domainVariant: "blush",
    description:
      "Owned production over-the-air releases for the mobile app. Designed a workflow where commenting /ota on a pull request ships a JavaScript fix safely, without waiting on App Store review.",
    stack: ["GitHub Actions", "CI/CD", "OTA Releases"],
    screenshot: {
      src: experienceImages.relay.ota,
      width: 1400,
      height: 956,
      frame: "framed",
      enlarged: "w-[max(44rem,min(60rem,100vw-4rem))]",
      alt: "GitHub pull request: aayanrahman comments /ota ios dry-run, github-actions replies with the OTA dry-run plan for ota/1.0.0, then aayanrahman comments /ota ios",
    },
    notes: {
      problem:
        "An over-the-air update replaces JavaScript but not native code. If a bundle expects native code that the installed app does not have, a quick fix can become a crash.",
      decisions: [
        {
          title: "Check the native directories first",
          body: "The workflow compares the native directories before it builds. If they changed, the fix needs a store release. The check is deliberately blunt: it may block a harmless change, but that costs less than shipping a broken one.",
        },
        {
          title: "Start from the pull request",
          body: "A comment keeps the request next to the code and its review, so there is a record of what shipped and who asked for it.",
        },
        {
          title: "Roll out in stages",
          body: "A staged rollout takes longer to reach everyone, but a bad bundle reaches fewer people before it is stopped.",
        },
      ],
    },
  },
  {
    title: "Real-Time Payments",
    domain: "Payments",
    domainVariant: "mint",
    description:
      "Shipped mobile support for inbound Real-Time Payments, so instant transfers appear natively alongside ACH. Made payment errors clearer by showing ineligible savings accounts as disabled instead of leaving people to guess.",
    stack: ["React Native", "GraphQL", "Core Banking"],
    screenshot: {
      src: experienceImages.relay.rtp,
      width: 1179,
      height: 1122,
      frame: "framed",
      enlarged: "w-[min(36rem,100vw-4rem)]",
      alt: "Relay transaction details for a received RTP: +$102.00 from Sandbox Simulated Counterparty, with a status timeline showing the payment initiated and settled on Nov 11, 2026",
    },
    notes: {
      problem:
        "Instant transfers needed to read as their own payment type while sitting in the same activity people already use for ACH. Separately, some savings accounts cannot be used for certain payments, and the app needed to say so clearly.",
      decisions: [
        {
          title: "Disabled, not hidden",
          body: "If an account disappears from a list, it looks like a bug or missing money. Showing it disabled confirms that it exists and cannot be used here, at the cost of a slightly longer list.",
        },
        {
          title: "One activity list",
          body: "Real-time payments sit beside ACH with their own label. People can look for a deposit without first knowing which network carried it.",
        },
      ],
    },
  },
  {
    title: "React Native & iOS 27 Upgrades",
    domain: "Infrastructure",
    domainVariant: "blue",
    description:
      "Upgraded React Native from 0.86 to 0.88.1 and moved iOS to the UIScene lifecycle, including cold-start push handling. Bumped CI to Xcode 27 and unblocked mobile release builds.",
    stack: ["React Native", "Swift / iOS", "Xcode", "Detox"],
    screenshot: {
      src: experienceImages.relay.rnIos27,
      width: 1176,
      height: 832,
      frame: "plain",
      enlarged: "w-[max(40rem,min(54rem,100vw-4rem))]",
      alt: "Relay login screen side by side: letterboxed with a black strip on Xcode 26, and filling the whole screen on Xcode 27.2 with iOS 27 and React Native 0.88.1",
    },
    notes: {
      problem:
        "The framework, the iOS app lifecycle, and the build toolchain all had to move, and each one can break a release build. The app also had to keep working for someone opening it from a notification.",
      decisions: [
        {
          title: "Treat cold-start push as its own path",
          body: "Under UIScene, a notification that launches the app arrives with the scene connection rather than the old app launch options. Without handling that, the app opens but forgets why.",
        },
        {
          title: "Move CI with the code",
          body: "Building on Xcode 27 in CI surfaces toolchain failures on a pull request instead of on release day.",
        },
      ],
    },
  },
]

function Stack({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((s) => (
        <span key={s} className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-neutral-200/60 text-neutral-600">
          {s}
        </span>
      ))}
    </div>
  )
}

function NotesButton({ title, onClick }: { title: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Read engineering notes: ${title}`}
      className="self-start py-1 pointer-coarse:-my-2 pointer-coarse:py-3.5 text-xs text-neutral-500 underline decoration-[#CFCBC2] underline-offset-4 hover:text-[#1B1B1B] cursor-pointer"
    >
      Read engineering notes
    </button>
  )
}

export default function RelayExperience() {
  const [open, setOpen] = useState<RelayWork | null>(null)

  return (
    <div className="mb-16">
      <div className="bg-[#F5F4F1] border border-[#E6E4DF] rounded-2xl overflow-hidden mb-8">
        <DuoHome />
        <div className="p-6 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#BEE3D2]/40 border border-[#BEE3D2]/50 text-[#1B1B1B]">
                  Co-op
                </span>
              </div>
              <h3 className="font-serif font-semibold text-2xl">Relay Financial</h3>
              <p className="text-neutral-500 text-sm mt-0.5">Software Engineering Intern · Core Banking · Toronto, ON</p>
            </div>
            <p className="text-sm text-neutral-500 italic whitespace-nowrap">Sep 2026 – Dec 2026</p>
          </div>
          <p className="text-[#6B6B6B] text-sm leading-relaxed">
            Led the iPhone Duo work end to end on the Core Banking team, from design to rollout. Also shipped payment
            flows, check deposit, and over-the-air release tooling across the React Native app and the backend services
            behind it.
          </p>

          <div className="mt-6 grid gap-3 border-t border-[#E6E4DF] pt-6 md:grid-cols-[1fr_2fr] md:gap-8">
            <h4 className="font-serif font-semibold text-base leading-snug">{duo.title}</h4>
            <div className="flex flex-col gap-3">
              <p className="text-xs text-neutral-600 leading-relaxed">{duo.description}</p>
              <Stack items={duo.stack} />
              <NotesButton title={duo.title} onClick={() => setOpen(duo)} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {artifacts.map((artifact) => (
          <div
            key={artifact.title}
            className={`bg-[#F5F4F1] border border-[#E6E4DF] rounded-xl p-5 flex flex-col card-hover ${
              artifact.video ? "gap-5 sm:col-span-2 lg:col-span-3 sm:flex-row sm:gap-6" : "gap-3"
            }`}
          >
            {artifact.screenshot ? (
              <Screenshot shot={artifact.screenshot} title={artifact.title} />
            ) : (
              <div
                className={`flex items-center justify-center rounded-lg border border-[#E6E4DF] bg-[#EEECE8] ${
                  artifact.video ? "px-3 py-5 sm:w-3/5" : "flex-1 p-5"
                }`}
              >
                {artifact.video ? <PhoneVideo {...artifact.video} label={artifact.title} /> : artifact.preview}
              </div>
            )}

            <div className={`flex flex-col gap-3 ${artifact.video ? "sm:w-2/5 sm:justify-center" : "flex-1"}`}>
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-serif font-semibold text-base leading-snug">{artifact.title}</h4>
                <Tag variant={artifact.domainVariant}>{artifact.domain}</Tag>
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed">{artifact.description}</p>
              <div className={artifact.video ? undefined : "flex-1"}>
                <Stack items={artifact.stack} />
              </div>
              <NotesButton title={artifact.title} onClick={() => setOpen(artifact)} />
            </div>
          </div>
        ))}
      </div>

      {open && <EngineeringNotes {...open} onClose={() => setOpen(null)} />}
    </div>
  )
}
