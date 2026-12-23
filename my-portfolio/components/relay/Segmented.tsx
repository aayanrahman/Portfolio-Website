interface SegmentedProps<T extends string | number> {
  label: string
  options: { label: string; value: T }[]
  value: T
  onSelect: (value: T) => void
  /** Share the full width equally, for tabs in a narrow card. */
  fill?: boolean
}

export default function Segmented<T extends string | number>({ label, options, value, onSelect, fill }: SegmentedProps<T>) {
  return (
    <div role="group" aria-label={label} className="flex border border-[#E6E4DF] rounded-md divide-x divide-[#E6E4DF] bg-[#FCFCFA]">
      {options.map((option) => (
        <button
          key={option.label}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onSelect(option.value)}
          className={`${fill ? "flex-1 px-1" : "px-3"} py-2 pointer-coarse:py-3.5 text-xs whitespace-nowrap cursor-pointer first:rounded-l-md last:rounded-r-md ${
            option.value === value ? "bg-[#EEECE8] text-[#1B1B1B] font-medium" : "text-neutral-500 hover:text-[#1B1B1B]"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
