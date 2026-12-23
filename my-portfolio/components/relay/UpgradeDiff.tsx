import { Check } from "lucide-react"

// Drawn to sit beside the GitHub screenshot on the over-the-air card, so it
// uses GitHub's dark palette and that image's proportions, growing taller only
// where the text needs it. File names are generic.

const FILES = [
  { path: "package.json", before: '"react-native": "0.86"', after: '"react-native": "0.88.1"' },
  { path: "ios/SceneDelegate.swift", before: "AppDelegate lifecycle", after: "UISceneDelegate + cold-start push" },
  { path: "ci/ios-release.yml", before: 'xcode: "26.6"', after: 'xcode: "27.2"' },
]

const CHECKS = ["Xcode 27.2 build", "iOS 27"]

function Line({ sign, children }: { sign: "+" | "-"; children: string }) {
  return (
    <p className={`whitespace-pre px-2.5 ${sign === "+" ? "bg-[#12261E] text-[#7EE787]" : "bg-[#25171C] text-[#FFA198]"}`}>
      {sign} {children}
    </p>
  )
}

export default function UpgradeDiff() {
  return (
    <div className="@container w-full">
      <div
        role="img"
        aria-label="Pull request diff across 3 files: React Native 0.86 to 0.88.1, AppDelegate lifecycle to UISceneDelegate with cold-start push, and Xcode 26.6 to 27.2 in CI. The Xcode 27.2 build and iOS 27 checks pass."
        className="overflow-hidden rounded-md border border-[#30363D] bg-[#0D1117] font-mono text-[10px] leading-[1.5] text-[#E6EDF3] @min-[258px]:text-[11px]"
      >
        <div aria-hidden="true" className="flex min-h-[calc(100cqw*956/1400-2px)] flex-col">
          <div className="flex items-center justify-between gap-2 border-b border-[#30363D] bg-[#161B22] px-2.5 py-1">
            <span className="whitespace-nowrap font-semibold">upgrade/rn-0.88-ios27</span>
            <span className="whitespace-nowrap">
              <span className="text-[#3FB950]">+3</span> <span className="text-[#F85149]">-3</span>
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-between">
            {FILES.map(({ path, before, after }) => (
              <div key={path}>
                <p className="px-2.5 py-px text-[#8B949E]">{path}</p>
                <Line sign="-">{before}</Line>
                <Line sign="+">{after}</Line>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3 border-t border-[#30363D] bg-[#161B22] px-2.5 py-1 text-[#8B949E]">
            {CHECKS.map((check) => (
              <span key={check} className="flex items-center gap-1 whitespace-nowrap">
                {check}
                <Check className="size-3 text-[#3FB950]" strokeWidth={2.5} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
