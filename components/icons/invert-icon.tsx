import Image from "next/image"

type InvertIconProps = {
  icon: string
  alt: string
}

export default function InvertIcon({ icon, alt }: InvertIconProps) {
  return <Image src={`/icons/${icon}`} alt={alt} width={48} height={48} className="dark:invert" />
}
