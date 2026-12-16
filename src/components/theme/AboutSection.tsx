
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);
  const blobTwoRef = useRef<HTMLDivElement>(null);
  const blobThreeRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const reveal = revealRef.current;
    const blob = blobRef.current;
    const blobTwo = blobTwoRef.current;
    const blobThree = blobThreeRef.current;
    const content = contentRef.current;

    if (!section || !reveal || !blob || !blobTwo || !blobThree || !content) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    gsap.set([blob, blobTwo, blobThree], {
      scale: 0,
      rotation: -25,
    });

    gsap.set(content, {
      opacity: 0,
      y: 20,
    });

    if (prefersReducedMotion) {
      gsap.set(reveal, { display: "none" });
      gsap.set(content, { opacity: 1, y: 0 });
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        observer.disconnect();

        const timeline = gsap.timeline();

        // Compact liquid shapes expand
        timeline.to(blob, {
          scale: 1.15,
          rotation: 15,
          duration: 0.55,
          ease: "power2.out",
        });

        timeline.to(
          blobTwo,
          {
            scale: 1,
            rotation: -20,
            duration: 0.45,
            ease: "power2.out",
          },
          "-=0.35"
        );

        timeline.to(
          blobThree,
          {
            scale: 0.9,
            rotation: 25,
            duration: 0.45,
            ease: "power2.out",
          },
          "-=0.35"
        );

        // Liquid shapes flow away
        timeline.to(
          [blob, blobTwo, blobThree],
          {
            scale: 0,
            x: (index) => (index === 0 ? "35vw" : "-30vw"),
            y: (index) => (index === 1 ? "-25vh" : "20vh"),
            rotation: 80,
            duration: 0.7,
            ease: "power3.inOut",
            stagger: 0.04,
          },
          "+=0.05"
        );

        // Reveal About content
        timeline.to(
          content,
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: "power2.out",
          },
          "-=0.4"
        );

        timeline.set(reveal, {
          display: "none",
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      gsap.killTweensOf([blob, blobTwo, blobThree, content]);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative isolate overflow-hidden px-5 py-12 text-[#f6f3ea] sm:px-10 sm:py-28 lg:py-36"
    >
      {/* Yellow liquid animation layer */}
      <div
        ref={revealRef}
        className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
      >
        {/* Main yellow blob */}
        <div
          ref={blobRef}
          className="absolute left-1/2 top-1/2 h-[42vmax] w-[42vmax] -translate-x-1/2 -translate-y-1/2 bg-[#fbbc05]"
          style={{
            borderRadius: "42% 58% 63% 37% / 45% 42% 58% 55%",
            transformOrigin: "center",
          }}
        />

        {/* Second blob */}
        <div
          ref={blobTwoRef}
          className="absolute left-[15%] top-[20%] h-[32vmax] w-[32vmax] bg-[#ffd34e]"
          style={{
            borderRadius: "58% 42% 35% 65% / 55% 60% 40% 45%",
            transformOrigin: "center",
          }}
        />

        {/* Third blob */}
        <div
          ref={blobThreeRef}
          className="absolute right-[5%] bottom-[5%] h-[28vmax] w-[28vmax] bg-[#e9a900]"
          style={{
            borderRadius: "45% 55% 60% 40% / 40% 50% 50% 60%",
            transformOrigin: "center",
          }}
        />
      </div>

      {/* Backdrop: solid behind the text, fading out towards the edges and corners so the stars show through */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_closest-side_at_center,rgba(66,133,244,0.1),transparent),radial-gradient(ellipse_farthest-side_at_center,#0c0d12_35%,rgba(12,13,18,0.6)_70%,transparent)]"
      />

      <div
        ref={contentRef}
        className="relative mx-auto grid max-w-6xl items-center gap-8 sm:gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-20"
      >
        {/* Left: About heading */}
        <div className="relative">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.4em] text-[#fbbc05] sm:mb-6">
            Get to know us
          </p>

          <h2 className="text-5xl font-black uppercase leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
            ABOUT
            <br />
            <span className="text-[#fbbc05]">US.</span>
          </h2>

          <p className="mt-5 max-w-md text-sm leading-7 sm:mt-8 text-white/45 sm:text-base">
            Where coding meets chaos and creativity.
          </p>
        </div>

        {/* Right: About content */}
        <div className="relative md:pt-10">
          <div className="mb-5 flex items-center gap-3 sm:mb-7">
            <span className="h-2 w-2 rounded-full bg-[#34a853]" />

            <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/50">
              The story behind Dev-o-lution
            </p>
          </div>

          <h3 className="mb-4 text-2xl sm:mb-6 font-bold leading-snug sm:text-3xl">
            More than a conference.
            <span className="text-[#fbbc05]">
              {" "}A place to evolve.
            </span>
          </h3>

          <p className="text-sm leading-8 text-white/60 sm:text-base">
            Dev-o-lution is GDG DAU&apos;s flagship tech event. It&apos;s not
            just a conference; it&apos;s a collision of ideas, code, and
            future tech.
          </p>

          <p className="mt-5 text-sm leading-8 text-white/60 sm:text-base">
            Join us for workshops, inspiring talks and hands-on learning
            with industry experts and community leaders.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 sm:mt-10">
            <span className="rounded-full border border-white/10 px-5 py-2 text-xs font-medium text-white/60">
              Workshops
            </span>

            <span className="rounded-full border border-white/10 px-5 py-2 text-xs font-medium text-white/60">
              Talks
            </span>

            <span className="rounded-full border border-white/10 px-5 py-2 text-xs font-medium text-white/60">
              Innovation
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
