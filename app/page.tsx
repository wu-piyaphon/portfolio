import RoadmapCard from "@/components/cards/roadmap-card"
import Divider from "@/components/divider"
import TypingText from "@/components/typing-text"
import { EXPERIENCES, ICON_SIZE } from "@/constants"
import Image from "next/image"
import Link from "next/link"

export default function Home() {
  return (
    <div className="p-8 font-(family-name:--font-geist-sans)">
      {/* -- Hero -- */}
      <section className="flex min-h-screen items-center justify-center pb-20 sm:p-20">
        <main className="row-start-2 flex flex-col items-center gap-8">
          <Image
            className="aspect-square rounded-full object-cover"
            src="/images/profile.webp"
            alt="My Profile Image"
            width={140}
            height={140}
            quality={100}
            priority
          />

          <h1 className="text-center">
            Experienced web developer
            <br />
            specializing in{" "}
            <span className="bg-linear-to-tr from-[#008DD2] to-[#01B2EB] bg-clip-text text-transparent">React</span>
          </h1>

          <h6 className="max-w-2xl text-center text-gray-400">
            I have strong foundation in HTML, CSS, and TypeScript, and I am skilled in creating interactive and visually
            appealing software applications using React and Next.js
          </h6>

          <div className="flex flex-row items-center gap-4">
            <Link
              className="bg-foreground text-background flex h-10 w-[126px] items-center justify-center gap-2 rounded-sm border border-solid border-transparent px-4 text-sm font-semibold transition-colors hover:bg-[#383838] sm:h-12 sm:min-w-[145px] sm:px-5 sm:text-base dark:hover:bg-[#ccc]"
              href="https://www.linkedin.com/in/piyaphon-wu"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image src="/linkedIn.svg" alt="LinkedIn" width={18} height={18} />
              LinkedIn
            </Link>
            <Link
              className="text-background flex h-10 w-[126px] items-center justify-center gap-2 rounded-sm border border-solid border-transparent bg-[#0077d2] px-4 text-sm font-semibold transition-colors hover:bg-[#383838] sm:h-12 sm:min-w-[145px] sm:px-5 sm:text-base dark:hover:bg-[#0066d2]"
              href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV
            </Link>
          </div>
        </main>
      </section>

      {/* -- About -- */}
      <section className="pb-20 text-center sm:p-20">
        <h6 className="mb-8 tracking-widest text-gray-400">EXPLORE ABOUT ME</h6>
        <Divider
          number={1}
          title="About"
          subtitle={
            <TypingText
              text={{
                desktop: `As a web developer with a passion for creating functional and visually appealing web applications,\nI am always eager to learn and take on new challenges to improve my skills.`,
                tablet: `As a web developer with a passion for creating functional and visually\nappealing web applications,I am always eager to learn\nand take on new challenges to improve my skills.`,
                mobile: `As a web developer with a passion for creating\nfunctional and visually appealing web applications\nI am always eager to learn and take on\nnew challenges to improve my skills.`,
              }}
            />
          }
        />

        <h6 className="mb-8 text-center tracking-widest text-gray-400">EXPERIENCE WITH</h6>
        <div className="flex flex-wrap justify-center gap-8 dark:invert">
          <Image src="/html.svg" alt="HTML" width={ICON_SIZE} height={ICON_SIZE} />
          <Image src="/css.svg" alt="CSS" width={ICON_SIZE} height={ICON_SIZE} />
          <Image
            className="scale-90 rounded-sm"
            src="/typescript.svg"
            alt="TypeScript"
            width={ICON_SIZE}
            height={ICON_SIZE}
          />
          <Image src="/tailwind-css.svg" alt="Tailwind CSS" width={ICON_SIZE} height={ICON_SIZE} />
          <Image src="/react.svg" alt="React" width={ICON_SIZE} height={ICON_SIZE} />
          <Image src="/next-js.svg" alt="Next.js" width={ICON_SIZE} height={ICON_SIZE} />
        </div>
      </section>

      {/* -- Work Experience -- */}
      <section className="pb-20 text-center sm:p-20">
        <Divider number={2} title="My Experience" color="orange" />
        <div className="relative mx-auto max-w-7xl">
          {/* -- Divider -- */}
          <div className="absolute top-0 bottom-0 left-[16px] h-full w-px bg-gray-300/50 md:left-1/2 md:translate-x-[-50%]" />

          <div className="block space-y-12">
            {EXPERIENCES.map((item, index) => (
              <RoadmapCard key={item.id} position={index % 2 === 0 ? "left" : "right"} {...item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
