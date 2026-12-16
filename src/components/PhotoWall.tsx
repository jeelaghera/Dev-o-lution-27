
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const photos = [
  {
    id: 1,
    src: "/photowall/pic1.jpg",
    title: "TECH TALKS",
    subtitle: "Ideas and insights from industry experts",
    color: "#ea4335",
  },
  {
    id: 2,
    src: "/photowall/pic2.jpg",
    title: "WORKSHOPS",
    subtitle: "Learn, experiment and build something new",
    color: "#fbbc05",
  },
  {
    id: 3,
    src: "/photowall/pic3.jpg",
    title: "FUTURE TECH",
    subtitle: "Explore technologies shaping tomorrow",
    color: "#4285f4",
  },
  {
    id: 4,
    src: "/photowall/pic4.jpg",
    title: "INNOVATION",
    subtitle: "Turn bold ideas into possibilities",
    color: "#34a853",
  },
  {
    id: 5,
    src: "/photowall/pic5.jpg",
    title: "COMMUNITY",
    subtitle: "Connect, collaborate and grow together",
    color: "#ea4335",
  },
  {
    id: 6,
    src: "/photowall/pic6.jpg",
    title: "OPEN SOURCE",
    subtitle: "Create, contribute and make an impact",
    color: "#fbbc05",
  },
];

export function PhotoWall() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;

    const cards = ring.querySelectorAll(".orbit-card");

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    gsap.set(cards, {
      opacity: 0,
      scale: 0.8,
    });

    const entrance = gsap.to(cards, {
      opacity: 1,
      scale: 1,
      duration: 1,
      stagger: 0.12,
      ease: "power3.out",
      delay: 0.2,
    });

    let rotation: gsap.core.Tween | null = null;

    if (!reducedMotion) {
      rotation = gsap.to(ring, {
        rotateY: 360,
        duration: 28, // seconds per full turn
        repeat: -1,
        ease: "none",
      });
    }

    return () => {
      entrance.kill();
      rotation?.kill();
    };
  }, []);

  return (
    <section
      id="photowall"
      className="relative isolate overflow-hidden px-5 py-12 text-[#f6f3ea] sm:py-32"
    >
      {/* Ambient lighting: fades to nothing before the section's edges, so it never ends in a hard line */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_closest-side_at_50%_55%,rgba(59,130,246,0.16),rgba(59,130,246,0.06)_55%,transparent)]"
      />

      {/* Heading */}
      <div className="relative z-10 mx-auto mb-3 max-w-3xl text-center sm:mb-6">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.4em] text-[#34a853] sm:text-sm">
          Where ideas meet innovation
        </p>

        <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
          MORE THAN A{" "}
          <span className="text-[#fbbc05]">TECH EVENT</span>
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#f6f3ea]/60 sm:text-base">
          A collision of ideas, code and future tech. Discover new
          possibilities through inspiring talks, hands-on workshops
          and a community of creators.
        </p>
      </div>

      {/* 3D rotating photo wall */}
      <div
        className="relative mx-auto flex h-[220px] w-full max-w-6xl items-center justify-center sm:h-[320px] lg:h-[350px]"
        style={{ perspective: "1400px" }}
      >
        <div
          ref={ringRef}
          className="relative h-full w-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {photos.map((photo, index) => {
            const angle = index * 60;

            return (
              <article
                key={photo.id}
                className="orbit-card group absolute left-1/2 top-1/2 w-[210px] sm:w-[280px] md:w-[310px]"
                style={{
                  transform: `translate(-50%, -50%) rotateY(${angle}deg) translateZ(clamp(180px, 28vw, 340px))`,
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                }}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm border-3 border-[#f6f3ea] bg-[#15171f] shadow-[8px_8px_0_#ea4335] transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[12px_12px_0_#34a853]">
                  {/* Photo */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{
                      backgroundImage: `url("${photo.src}")`,
                    }}
                  />

                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                  {/* Card number */}
                  <span className="absolute right-3 top-3 border-2 border-black px-3 py-1 text-[9px] font-bold tracking-widest text-black"
                    style={{ backgroundColor: photo.color }}
                  >
                    0{photo.id}
                  </span>

                  {/* Card content */}
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                    <p className="mb-2 text-[9px] font-bold tracking-[0.2em] text-[#fbbc05]">
                      DEV-O-LUTION 2027
                    </p>

                    <h3 className="text-lg font-extrabold tracking-wide sm:text-2xl">
                      {photo.title}
                    </h3>

                    <p className="mt-1 text-xs text-white/75">
                      {photo.subtitle}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <p className="mt-5 text-center text-xs font-bold tracking-widest text-[#f6f3ea]/40">
        IDEAS · CODE · INNOVATION · COMMUNITY
      </p>
    </section>
  );
}
