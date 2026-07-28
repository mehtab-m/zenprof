import { tickerItems } from '../../data/process'

export function Ticker() {
  const line = tickerItems.join(' ◆ ') + ' ◆'

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-[var(--wire-faint)] bg-[var(--color-panel)] py-4"
    >
      <div className="ticker-track flex w-max whitespace-nowrap">
        <span className="font-display px-4 text-[42px] font-bold uppercase" style={{ fontVariationSettings: "'wdth' 125" }}>
          {line}
        </span>
        <span className="font-display px-4 text-[42px] font-bold uppercase" style={{ fontVariationSettings: "'wdth' 125" }}>
          {line}
        </span>
      </div>
    </div>
  )
}
