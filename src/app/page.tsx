
import Image from "next/image";
import Link from "next/link";
import { TeamSection } from "@/components/theme/TeamSection";
import { Countdown } from "@/components/Countdown";
import { EvolveWord } from "@/components/EvolveWord";
import { SocialLinks } from "@/components/SocialLinks";
import { PhotoWall } from "@/components/PhotoWall";
import { AboutSection } from "@/components/theme/AboutSection";
import { FlightPath } from "@/components/home/FlightPath";
import { BouncyText } from "@/components/theme/BouncyText";
import { SiteNav } from "@/components/theme/SiteNav";
import { HeroPlanet } from "@/components/theme/HeroPlanet";
import { Starfield } from "@/components/theme/Starfield";
import { Marquee } from "@/components/theme/Marquee";
import { SiteFooter } from "@/components/theme/SiteFooter";
import { TrackObjects } from "@/components/theme/TrackObjects";

import { BLUE, RED, TRACKS, YELLOW } from "@/lib/event";

const NAV = [
  { label: "About", href: "#about", wide: true },
  { label: "Tracks", href: "#tracks", wide: true },
  { label: "Timeline", href: "#timeline", wide: true },
  { label: "Speakers", href: "#speakers", wide: true },
  { label: "Speaker manual", href: "/speaker-manual" },
];

// Timeline milestones
const TIMELINE = [
  {
    title: "Registration opens",
    when: "25 December 2026",
    text: "Be the first to secure your spot.",
    color: YELLOW,
  },
  {
    title: "Speaker reveal",
    when: "Date to be announced",
    text: "Meet the industry experts joining us.",
    color: BLUE,
  },
  {
    title: "Event day",
    when: "17 January 2027",
    text: "Join us for a day of innovation and learning.",
    color: RED,
  },
];

const H2 =
  "text-4xl font-bold uppercase leading-none tracking-tight sm:text-6xl";

const WRAP = "mx-auto w-full max-w-5xl scroll-mt-28 px-5 py-12 sm:py-20";

export default function Home() {
  return (
    <div className="relative isolate flex min-h-dvh flex-col overflow-x-clip bg-[#0c0d12] text-[#f6f3ea]">
      <Starfield />

      <SiteNav links={NAV} />

      <main>
        {/* ================= HERO SECTION ================= */}
        <section className="mx-auto grid w-full max-w-5xl items-center gap-10 px-5 py-8 sm:gap-12 lg:min-h-[calc(100dvh-6rem)] lg:grid-cols-[3fr_2fr]">
          <div className="flex min-w-0 flex-col items-center gap-6 text-center sm:items-start sm:text-left">
            <p className="inline-block -rotate-3 border-3 border-black bg-[#ea4335] px-4 py-2 font-bold text-black shadow-[5px_5px_0_#f6f3ea]">
              GDG DAU presents
            </p>

            <h1 className="w-full">
              <Image
                src="/dev_logo_cropped.png"
                alt="Dev-o-lution"
                width={1875}
                height={320}
                preload
                className="mx-auto h-auto w-full max-w-xl invert sm:mx-0"
              />

              <span className="mt-3 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:justify-start">
                <span className="extrude text-6xl font-bold text-[#fbbc05] sm:text-7xl">
                  2027
                </span>

                <span className="tape relative rotate-2 bg-[#f6f3ea] px-5 py-2 text-2xl font-bold uppercase text-black shadow-[6px_6px_0_#34a853]">
                  <BouncyText text="Coming soon" />
                </span>
              </span>
            </h1>

            <Countdown />

            <EvolveWord />

            <button
              type="button"
              disabled
              className="cursor-not-allowed border-3 border-dashed border-[#f6f3ea]/70 px-5 py-3 text-base font-bold text-[#f6f3ea]/80 min-[360px]:px-6 min-[360px]:text-lg"
            >
              Registration opening soon
            </button>

            <SocialLinks />
          </div>

          <HeroPlanet />
        </section>

        {/* ================= MARQUEE ================= */}
        <Marquee items={TRACKS.map(({ name }) => name)} />

        {/* ================= ABOUT SECTION ================= */}
        <AboutSection />

        {/* ================= PHOTO WALL ================= */}
        <PhotoWall />

        {/* ================= EVENT TRACKS ================= */}
        <TrackObjects />

        {/* ================= TIMELINE ================= */}
        <section id="timeline" className={WRAP}>
          {/* Heading */}
          <div className="mb-8 sm:mb-16">
            <p className="mb-4 inline-block -rotate-2 border-2 border-black bg-[#fbbc05] px-4 py-2 font-bold uppercase text-black shadow-[4px_4px_0_#f6f3ea]">
              Our journey begins
            </p>

            <h2 className={H2}>
              THE FLOW<span className="text-[#fbbc05]">.</span>
            </h2>

            <p className="mt-5 max-w-xl text-lg text-[#f6f3ea]/75">
              From the first registration to the big day.
              Follow our journey to Dev-o-lution 2027.
            </p>
          </div>

          {/* Rocket Timeline */}
          <FlightPath>
            <ol className="relative space-y-10 pb-10 pt-4 sm:space-y-16 sm:pb-12 sm:pt-8 md:space-y-24">
              {TIMELINE.map(({ title, when, text, color }, index) => (
                <li
                  key={title}
                  className="relative grid grid-cols-[38px_minmax(0,1fr)] items-center md:grid-cols-[1fr_64px_1fr]"
                >
                  {/* Milestone marker */}
                  <div className="relative z-10 col-start-1 row-start-1 flex justify-center md:col-start-2">
                    <span
                      className="h-5 w-5 rounded-full border-[4px] border-[#0c0d12] shadow-[0_0_0_2px_#f6f3ea]"
                      style={{ backgroundColor: color }}
                    />
                  </div>

                  {/* Timeline card */}
                  <article
                    className={`group relative col-start-2 row-start-1 overflow-hidden border-2 border-[#f6f3ea] bg-[#15171f] p-5 transition-all duration-300 hover:-translate-y-2 sm:p-8 md:col-start-auto md:w-full ${
                      index % 2 === 0
                        ? "md:col-start-1 md:row-start-1 md:text-right"
                        : "md:col-start-3 md:row-start-1 md:text-left"
                    }`}
                    style={{
                      boxShadow: `7px 7px 0 ${color}`,
                    }}
                  >
                    {/* Milestone number */}
                    <span className="absolute right-3 top-2 text-6xl font-black text-white/[0.06]">
                      0{index + 1}
                    </span>

                    {/* Date */}
                    <div
                      className={`relative mb-5 ${
                        index % 2 === 0 ? "md:ml-auto" : ""
                      }`}
                    >
                      <p
                        className="text-xs font-black uppercase tracking-[0.22em]"
                        style={{ color }}
                      >
                        MILESTONE 0{index + 1}
                      </p>

                      <h3
                        className="mt-2 text-3xl font-black uppercase leading-[0.95] tracking-tight sm:text-4xl lg:text-5xl"
                        style={{ color }}
                      >
                        {when}
                      </h3>
                    </div>

                    {/* Divider */}
                    <div
                      className={`mb-5 h-1 w-14 transition-all duration-500 group-hover:w-24 ${
                        index % 2 === 0 ? "md:ml-auto" : ""
                      }`}
                      style={{ backgroundColor: color }}
                    />

                    {/* Event title */}
                    <h4 className="text-xl font-black uppercase tracking-tight sm:text-2xl">
                      {title}
                    </h4>

                    {/* Description */}
                    <p className="mt-3 text-sm leading-relaxed text-[#f6f3ea]/70 sm:text-base">
                      {text}
                    </p>

                    {/* Bottom decoration */}
                    <div className="mt-6 flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f6f3ea]/40">
                        DEV-O-LUTION 2027
                      </span>

                      <span
                        className="text-xl transition-transform duration-300 group-hover:translate-x-1"
                        style={{ color }}
                      >
                        →
                      </span>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </FlightPath>
        </section>

        {/* ================= SPEAKERS ================= */}
        <section id="speakers" className={WRAP}>
          <h2 className={H2}>The lineup</h2>

          <div className="mt-8 flex flex-col items-center gap-4 border-3 border-dashed border-[#f6f3ea]/60 bg-[#15171f] px-5 py-8 text-center sm:mt-10 sm:gap-5 sm:px-6 sm:py-12">
            <p
              aria-hidden
              className="extrude text-7xl font-bold text-[#fbbc05] sm:text-8xl"
            >
              ?
            </p>

            <h3 className="text-2xl font-bold sm:text-3xl">
              Our 2027 speakers are still in orbit
            </h3>

            <p className="max-w-md text-base text-[#f6f3ea]/80 sm:text-lg">
              The lineup will appear here once it is announced.
            </p>

            <Link
              href="/speaker-manual"
              className="border-3 border-black bg-[#34a853] px-5 py-3 text-lg font-bold text-black shadow-[6px_6px_0_#f6f3ea] hover:-translate-y-1 sm:px-6 sm:text-xl"
            >
              Want to speak? Read the speaker manual
            </Link>
          </div>
        </section>
        {/* ================= TEAM SECTION ================= */}
<TeamSection />
      </main>

      {/* ================= FOOTER ================= */}
      <SiteFooter />
    </div>
  );
}
