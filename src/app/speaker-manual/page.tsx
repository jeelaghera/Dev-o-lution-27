import type { Metadata } from "next";
import Image from "next/image";
import {
  ChartColumn,
  Code,
  Megaphone,
  PenTool,
  Rocket,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { Marquee } from "@/components/theme/Marquee";
import { SiteFooter } from "@/components/theme/SiteFooter";
import { SiteNav } from "@/components/theme/SiteNav";
import { HeroPlanet } from "@/components/theme/HeroPlanet";
import { Starfield } from "@/components/theme/Starfield";
import { BouncyText } from "@/components/theme/BouncyText";
import { TrackObjects } from "@/components/theme/TrackObjects";
import { StickerBoard } from "@/components/speaker-manual/StickerBoard";
import { BLUE, GREEN, RED, TRACKS, YELLOW } from "@/lib/event";

export const metadata: Metadata = {
  title: "Speaker Manual | Dev-o-lution 2027",
  description:
    "Session formats, conference tracks and speaker benefits for Dev-o-lution 2027 by GDG DAU.",
};

const NAV = [
  { label: "Formats", href: "#formats" },
  { label: "Tracks", href: "#tracks" },
  { label: "Benefits", href: "#benefits" },
];

const AUDIENCE = [
  { who: "Aspiring Developers & Engineers", Icon: Code, color: BLUE, tilt: "-rotate-3" },
  { who: "Tech Innovators & Designers", Icon: PenTool, color: RED, tilt: "rotate-2" },
  { who: "ML/AI Enthusiasts", Icon: Sparkles, color: YELLOW, tilt: "-rotate-1" },
  { who: "Data Scientists & Analysts", Icon: ChartColumn, color: GREEN, tilt: "rotate-3" },
  { who: "Startup Founders & Entrepreneurs", Icon: Rocket, color: YELLOW, tilt: "-rotate-2" },
  { who: "Technology Leaders", Icon: Users, color: BLUE, tilt: "rotate-1" },
];

// Length of the time axis the session bars are drawn on, in minutes
const AXIS = 120;
const TICKS = [0, 30, 60, 90, 120];

const FORMATS = [
  {
    name: "Keynote Talks",
    min: 30,
    max: 45,
    color: BLUE,
    text: "Share your groundbreaking work and vision with the community.",
  },
  {
    name: "Technical Workshops",
    min: 90,
    max: 120,
    color: GREEN,
    text: "Lead an immersive, hands-on session sharing your specialized expertise.",
  },
];

const BENEFITS = [
  {
    title: "Industry Recognition",
    text: "Position yourself as a thought leader in your domain and expand your professional influence.",
    Icon: Trophy,
    color: YELLOW,
    tilt: "md:-rotate-2",
  },
  {
    title: "Elite Network Access",
    text: "Connect with top-tier speakers, innovators, and decision-makers from leading organizations.",
    Icon: Users,
    color: BLUE,
    tilt: "md:rotate-1 md:translate-y-6",
  },
  {
    title: "Platform Amplification",
    text: "Leverage our extensive community reach to amplify your message and personal brand.",
    Icon: Megaphone,
    color: RED,
    tilt: "md:-rotate-1",
  },
];

const H2 =
  "text-3xl font-bold uppercase leading-none tracking-tight [overflow-wrap:anywhere] min-[400px]:text-4xl sm:text-6xl";
const WRAP = "mx-auto w-full max-w-5xl px-5";

export default function SpeakerManual() {
  return (
    <div className="relative isolate flex-1 overflow-x-clip bg-[#0c0d12] text-[#f6f3ea]">
      <Starfield />
      <SiteNav links={NAV} collapse />

      <main>
        <section
          className={`${WRAP} grid items-center gap-10 py-8 sm:gap-12 sm:py-14 lg:min-h-[calc(100dvh-6rem)] lg:grid-cols-[3fr_2fr]`}
        >
          <div>
            <p className="inline-block -rotate-3 border-3 border-black bg-[#ea4335] px-4 py-2 font-bold text-black shadow-[5px_5px_0_#f6f3ea]">
              Calling all speakers
            </p>
            <h1 className="mt-6 sm:mt-8">
              <span className="block text-3xl font-bold uppercase leading-[1.05] tracking-tight min-[400px]:text-4xl sm:text-6xl">
                <BouncyText text="Share your expertise at" />
              </span>
              <Image
                src="/dev_logo_cropped.png"
                alt="Dev-o-lution"
                width={1875}
                height={320}
                preload
                className="mt-5 h-auto w-full max-w-xl invert"
              />
              <span className="extrude mt-3 block text-5xl font-bold text-[#fbbc05] min-[400px]:text-6xl sm:text-8xl">
                2027
              </span>
            </h1>
            <p className="tape relative mt-8 inline-block max-w-md rotate-1 bg-[#f6f3ea] px-5 py-4 text-base min-[400px]:text-lg sm:mt-10 sm:px-6 font-bold text-black shadow-[7px_7px_0_#34a853] sm:text-xl">
              Inspire 500+ developers and shape the future of technology
            </p>
          </div>
          <HeroPlanet />
        </section>

        <Marquee items={TRACKS.map(({ name }) => name)} />

        <section className={`${WRAP} py-12 sm:py-20`}>
          <div className="tape relative border-3 border-black bg-[#f6f3ea] p-5 text-black shadow-[8px_8px_0_#ea4335] sm:p-12 sm:shadow-[12px_12px_0_#ea4335]">
            <h2 className={`${H2} inline-block -rotate-1 bg-[#0c0d12] px-3 py-2 text-[#f6f3ea] sm:px-4 sm:py-3`}>
              Your expertise matters
            </h2>
            <div className="mt-6 max-w-3xl space-y-5 text-base leading-relaxed min-[400px]:text-lg sm:mt-8 sm:text-xl">
              <p>
                Dev-o-lution 2027 is seeking exceptional speakers like you to{" "}
                <mark className="bg-[#fbbc05] px-1">inspire, educate, and lead</mark> our
                community of 500+ developers and technologists.
              </p>
              <p>
                As an industry expert, your unique insights and experiences will shape
                the future of technology in{" "}
                <mark className="bg-[#9dc0fb] px-1">Gandhinagar and beyond</mark>. We
                invite you to share your groundbreaking work, innovative solutions, and
                vision for the tech landscape.
              </p>
            </div>
          </div>
        </section>

        <section className={`${WRAP} py-12 text-center sm:py-20`}>
          <h2 className={H2}>Your audience</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-[#f6f3ea]/80">
            You&apos;ll be presenting to an eager audience of passionate technologists,
            including:
          </p>
          <p aria-hidden className="mt-6 hidden font-bold text-[#fbbc05] pointer-fine:block">
            Drag the stickers around
          </p>
          <StickerBoard>
            {AUDIENCE.map(({ who, Icon, color, tilt }) => (
              <li
                key={who}
                className={`${tilt} flex items-center gap-3 border-3 border-black px-4 py-3 text-left text-base font-bold max-[479px]:w-full sm:px-5 sm:py-4 sm:text-lg text-black shadow-[6px_6px_0_#f6f3ea] pointer-fine:cursor-grab pointer-fine:active:cursor-grabbing sm:text-xl`}
                style={{ background: color }}
              >
                <Icon aria-hidden className="size-6 shrink-0 sm:size-7" />
                {who}
              </li>
            ))}
          </StickerBoard>
        </section>

        <section id="formats" className={`${WRAP} scroll-mt-28 py-12 sm:py-20`}>
          <h2 className={H2}>Session formats</h2>
          <div className="mt-8 border-3 border-[#f6f3ea] bg-[#15171f] p-5 shadow-[8px_8px_0_#34a853] sm:mt-10 sm:p-10 sm:shadow-[12px_12px_0_#34a853]">
            <ul className="space-y-10 sm:space-y-12">
              {FORMATS.map(({ name, min, max, color, text }) => (
                <li key={name}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-2xl font-bold sm:text-3xl">{name}</h3>
                    <p
                      className="rotate-2 border-3 border-black px-3 py-1 text-base font-bold sm:text-lg tabular-nums text-black"
                      style={{ background: color }}
                    >
                      <span className="sr-only">Duration: </span>
                      {min}–{max} minutes
                    </p>
                  </div>
                  <p className="mt-2 text-lg text-[#f6f3ea]/80">{text}</p>
                  {/* solid up to the minimum length, striped up to the maximum */}
                  <div aria-hidden className="relative mt-5 h-9 border-3 border-[#f6f3ea]">
                    <div
                      className="stripes absolute inset-y-0 left-0"
                      style={{ width: `${(max / AXIS) * 100}%`, color }}
                    />
                    <div
                      className="absolute inset-y-0 left-0"
                      style={{ width: `${(min / AXIS) * 100}%`, background: color }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <div aria-hidden className="relative mt-3 h-6 text-sm font-bold tabular-nums sm:text-base text-[#f6f3ea]/70">
              {TICKS.map((t) => (
                <span
                  key={t}
                  className="absolute whitespace-nowrap"
                  style={{
                    left: `${(t / AXIS) * 100}%`,
                    transform: `translateX(-${(t / AXIS) * 100}%)`,
                  }}
                >
                  {t === AXIS ? `${t} min` : t}
                </span>
              ))}
            </div>
          </div>
        </section>

        <TrackObjects
          eyebrow="Pick your stage"
          title="Conference tracks"
          description="Choose the track that aligns with your expertise. We welcome innovative topics and fresh perspectives within these domains."
        />

        <section id="benefits" className={`${WRAP} scroll-mt-28 py-12 sm:py-20`}>
          <h2 className={H2}>Speaker benefits</h2>
          <ul className="mt-12 grid gap-10 sm:mt-14 md:grid-cols-3 md:gap-7">
            {BENEFITS.map(({ title, text, Icon, color, tilt }) => (
              <li
                key={title}
                className={`${tilt} relative border-3 border-[#f6f3ea] bg-[#15171f] px-5 pb-7 pt-11 sm:px-6 sm:pb-8 sm:pt-12`}
                style={{ boxShadow: `9px 9px 0 ${color}` }}
              >
                <span
                  aria-hidden
                  className="absolute -top-7 left-5 flex size-14 -rotate-6 items-center justify-center rounded-full border-3 border-black text-black"
                  style={{ background: color }}
                >
                  <Icon className="size-7" />
                </span>
                <h3 className="text-2xl font-bold leading-tight">{title}</h3>
                <p className="mt-3 leading-relaxed text-[#f6f3ea]/85">{text}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
