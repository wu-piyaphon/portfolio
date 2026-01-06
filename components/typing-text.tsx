"use client"

import { cn } from "@/lib/utils"
import { useInView } from "framer-motion"
import { useRef } from "react"

// ----------------------------------------------------------------------

type TypingTextProps = {
  text: {
    desktop: string
    mobile: string
    tablet: string
  }
}

// ----------------------------------------------------------------------

export default function TypingText({ text }: TypingTextProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const desktopTexts = text.desktop.split("\n")
  const tabletTexts = text.tablet.split("\n")
  const mobileTexts = text.mobile.split("\n")

  const renderText = (text: string, index: number, displayClass: string) => (
    <div className={cn("mx-auto", displayClass)} key={text}>
      <h6
        className={cn(
          isInView && "animate-typing",
          "overflow-hidden whitespace-nowrap opacity-0 [animation-delay:var(--animation-delay)]",
        )}
        style={{ "--animation-delay": `${index * 2000}ms` } as React.CSSProperties}
      >
        {text}
      </h6>
    </div>
  )

  return (
    <div ref={ref} className="mx-auto flex max-w-full flex-col gap-2 overflow-hidden">
      {desktopTexts.map((text, index) => renderText(text, index, "hidden lg:block"))}
      {tabletTexts.map((text, index) => renderText(text, index, "hidden md:block lg:hidden"))}
      {mobileTexts.map((text, index) => renderText(text, index, "block md:hidden"))}
    </div>
  )
}
