"use client"

import { cn } from "@/lib/utils"
import type { Variants } from "framer-motion"
import { motion, useInView } from "framer-motion"
import Image from "next/image"
import { useMemo, useRef } from "react"
import { Badge } from "../ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"

// ----------------------------------------------------------------------

type RoadmapCardProps = {
  position: "left" | "right"
  description: string
  id: number
  image: string
  subtitle: string
  title: string
  caption: string
}

const CARD_VARIANT: Variants = {
  "hidden-left": {
    opacity: 0,
    x: -52,
  },
  "hidden-right": {
    opacity: 0,
    x: 52,
  },
  visible: {
    opacity: 1,
    transition: {
      bounce: 0.5,
      duration: 0.8,
      ease: "easeOut",
      type: "spring",
    },
    x: 0,
  },
}

const CAPTION_VARIANT: Variants = {
  "hidden-left": {
    opacity: 0,
    x: -52,
  },
  "hidden-right": {
    opacity: 0,
    x: 52,
  },
  visible: {
    opacity: 1,
    transition: {
      bounce: 0.5,
      duration: 0.8,
      ease: "easeOut",
      type: "spring",
    },
    x: 0,
  },
}

const ICON_VARIANT: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
}

// ----------------------------------------------------------------------

const RoadmapCard = ({ caption, description, image, position, subtitle, title }: RoadmapCardProps) => {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.8, once: true })

  const animationStates = useMemo(() => {
    const hiddenState = position === "left" ? "hidden-left" : "hidden-right"
    return {
      card: inView ? "visible" : hiddenState,
      caption: inView ? "visible" : hiddenState,
      icon: inView ? "visible" : "hidden",
    }
  }, [inView, position])

  return (
    <div
      ref={ref}
      className={cn(
        "relative flex flex-col items-start gap-4",
        position === "left" ? "md:flex-row" : "md:flex-row-reverse",
      )}
    >
      {/* -- Icon -- */}
      <motion.div
        className="bg-background absolute top-[calc(50%-32px)] bottom-0 left-[-8px] z-30 flex h-16 w-12 items-center rounded-full p-2 shadow-lg md:top-8 md:left-1/2 md:translate-x-[-50%]"
        variants={ICON_VARIANT}
        animate={animationStates.icon}
      >
        <Image src={image} alt={title} width={32} height={32} className="invert" />

        {/* -- Caption -- */}
        <motion.div
          variants={CAPTION_VARIANT}
          animate={animationStates.caption}
          className={cn("absolute z-20 hidden p-2 md:block", position === "left" ? "md:left-16" : "md:-left-36")}
        >
          <p className="text-base text-nowrap text-gray-400">{caption}</p>
        </motion.div>
      </motion.div>

      {/* -- Card -- */}
      <motion.div
        variants={CARD_VARIANT}
        animate={animationStates.card}
        className={cn("ml-14 w-[calc(100%-80px)] md:ml-0 md:w-[45%]", position === "left" ? "md:mr-8" : "md:ml-8")}
      >
        <Card>
          <CardHeader className="text-start">
            <Badge variant="secondary" className="w-fit md:hidden">
              {caption}
            </Badge>
            <CardTitle className="flex justify-between gap-2 text-2xl">{title}</CardTitle>
            <CardDescription>{subtitle}</CardDescription>
          </CardHeader>
          <CardContent className="text-start whitespace-pre-line">
            <p className="text-muted-foreground mb-4">{description}</p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
export default RoadmapCard
