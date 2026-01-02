type DividerColorVariants = "blue" | "purple" | "orange"

type Divider = {
  number: number
  title: string
  subtitle?: string | React.ReactNode
  color?: DividerColorVariants
}

const TITLE_GRADIENT_COLORS: Record<DividerColorVariants, { from: string; to: string }> = {
  blue: { from: "from-[#0069d2]", to: "to-[#00e5ff]" },
  orange: { from: "from-[#d44b36]", to: "to-[#d09d1d]" },
  purple: { from: "from-[#8e339c]", to: "to-[#e90681]" },
}

// ----------------------------------------------------------------------

export default function Divider({ color = "blue", number, subtitle, title }: Divider) {
  return (
    <div className="mb-36 grid grid-flow-row justify-center gap-8 text-center">
      <div>
        <div className={`vertical-section-line from-transparent ${TITLE_GRADIENT_COLORS[color].to}`} />
        <div
          className={`relative bg-linear-to-r ${TITLE_GRADIENT_COLORS[color].from} ${TITLE_GRADIENT_COLORS[color].to} z-10 mx-auto mt-[-20px] flex h-16 w-16 items-center rounded-full bg-gray-400 text-center`}
        >
          <p className="w-full text-2xl text-black">{number}</p>
        </div>
      </div>
      <h2
        className={`mx-auto bg-linear-to-r bg-clip-text font-bold text-transparent ${TITLE_GRADIENT_COLORS[color].from} ${TITLE_GRADIENT_COLORS[color].to}`}
      >
        {title}
      </h2>
      {typeof subtitle === "string" ? <h6 className="max-w-5xl text-gray-400">{subtitle}</h6> : subtitle}
    </div>
  )
}
