"use client";

import { useEffect, useRef, useState } from "react";
import type * as Three from "three";

// Start fetching three.js as soon as this module runs, not after hydration.
const threeModule: Promise<typeof Three> | null =
  typeof window === "undefined" ? null : import("three");

/** Shortest time the loader stays up, in seconds, so it never just flashes. */
const MIN_SHOW = 0.8;
/** Force the exit after this long even if some resource never finishes. */
const MAX_WAIT = 4;
/** Exit timeline, in seconds after loading reaches 100%. */
const TURN = 0.3;
const FLIGHT_START = 0.12;
const FLIGHT = 0.7;
const FADE_START = 0.5;
const FADE = 0.35;
const STAR_COUNT = 110;

type Rocket = {
  resize: (w: number, h: number) => void;
  draw: (s: { t: number; turn: number; flight: number; charge: number }) => void;
  statusTop: () => number;
  dispose: () => void;
};

/** Builds the 3D rocket. Same model as before; lighter settings for phones. */
function buildRocket(THREE: typeof Three, host: HTMLElement, W: number, H: number): Rocket {
  const dpr = window.devicePixelRatio || 1;
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: dpr < 2, // high-density screens don't need MSAA
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(dpr, 1.5));
  renderer.setSize(W, H);
  const gl = renderer.domElement;
  gl.style.cssText = "position:absolute;inset:0";
  host.appendChild(gl);
  gl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, easing: "ease-out" });

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, W / H, 1, 20000);
  scene.add(new THREE.AmbientLight(0xffffff, 1.7));
  const sun = new THREE.DirectionalLight(0xffffff, 2.2);
  sun.position.set(-1, 2, 3);
  scene.add(sun);

  const tilt = new THREE.Group();
  const rocket = new THREE.Group();
  scene.add(tilt);
  tilt.add(rocket);
  rocket.position.y = 9;

  const add = (geo: Three.BufferGeometry, color: number, y = 0, parent: Three.Group = rocket) => {
    const mesh = new THREE.Mesh(
      geo,
      new THREE.MeshPhongMaterial({ color, shininess: 90, specular: 0x666666 }),
    );
    mesh.position.y = y;
    parent.add(mesh);
    return mesh;
  };

  add(new THREE.CylinderGeometry(26, 30, 86, 32), 0xf5f2e9);
  add(new THREE.ConeGeometry(26, 48, 32), 0xea4335, 67);
  add(new THREE.CylinderGeometry(18, 24, 14, 24), 0x555a6e, -50);
  add(new THREE.TorusGeometry(29, 4, 10, 32), 0x34a853, -30).rotation.x = Math.PI / 2;
  add(new THREE.SphereGeometry(13, 20, 14), 0x4285f4, 26).position.z = 23;
  for (let i = 0; i < 3; i++) {
    const fin = new THREE.Group();
    fin.rotation.y = (i * Math.PI * 2) / 3 + Math.PI / 2;
    rocket.add(fin);
    add(new THREE.BoxGeometry(30, 36, 6), 0xea4335, -36, fin).position.x = 36;
  }

  const outline = new THREE.Shape()
    .moveTo(-17, 0)
    .quadraticCurveTo(-42, -28, -31, -66)
    .quadraticCurveTo(-28, -52, -22, -48)
    .quadraticCurveTo(-28, -80, -10, -92)
    .quadraticCurveTo(-13, -76, -9, -70)
    .quadraticCurveTo(-10, -100, 2, -125)
    .quadraticCurveTo(4, -98, 14, -82)
    .quadraticCurveTo(15, -92, 13, -100)
    .quadraticCurveTo(34, -76, 27, -52)
    .quadraticCurveTo(32, -58, 34, -68)
    .quadraticCurveTo(44, -28, 17, 0);
  const tongue = new THREE.ShapeGeometry(outline, 12);
  const fire = new THREE.Group();
  fire.position.y = -46;
  tilt.add(fire);
  const layers = [
    { color: 0xf23a14, width: 1, length: 1 },
    { color: 0xff8a00, width: 0.74, length: 0.8 },
    { color: 0xffd200, width: 0.48, length: 0.57 },
    { color: 0xfff6c2, width: 0.3, length: 0.22 },
  ].map((l, i) => {
    const mesh = new THREE.Mesh(tongue, new THREE.MeshBasicMaterial({ color: l.color }));
    mesh.position.z = i * 0.6;
    fire.add(mesh);
    return { ...l, mesh };
  });

  let w = W;
  let h = H;
  let unit = 1;
  let lift = 80;
  const resize = (nw: number, nh: number) => {
    w = nw;
    h = nh;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.position.z = h / 2 / Math.tan((Math.PI * 25) / 180);
    camera.updateProjectionMatrix();
    unit = Math.max(0.5, Math.min(1.2, Math.max(0.8, Math.min(w / 650, h / 400)), (h - 150) / 340));
    lift = 40 + 40 * unit;
    tilt.scale.setScalar(unit);
  };
  resize(W, H);

  // Compile shaders now so the first animated frame doesn't stall.
  renderer.compile(scene, camera);

  return {
    resize,
    statusTop: () => Math.min(h / 2 - lift + 210 * unit + 16, h - 104),
    draw({ t, turn, flight, charge }) {
      const sway = Math.sin(t * 1.7) * 24 * unit * (1 - turn);
      const bob = (1 - Math.cos(t * 3.1)) * 7 * unit * (1 - turn);
      const rumble = Math.sin(t * 31) * 1.2 * charge * (1 - turn);
      // accelerate like a launch: slow off the pad, fast out of frame
      const travel = flight * flight * flight * (h + 420 * unit);

      tilt.position.set(sway + rumble, lift + bob + travel, 0);
      tilt.rotation.z = -Math.cos(t * 1.7) * 0.13 * (1 - turn);
      tilt.rotation.x = -0.45;
      const spin = turn * turn * (3 - 2 * turn);
      rocket.rotation.y = Math.sin(t * 1.7) * 0.6 * (1 - spin) + spin * Math.PI * 2;

      const power = 0.25 + 0.75 * charge + flight * 0.8;
      const length = 0.6 + power * 0.7 + flight * 0.8;
      layers.forEach((l, i) => {
        const flicker = Math.sin(t * 11 + i * 1.7) * 0.05;
        l.mesh.scale.set(
          l.width * (0.8 + power * 0.2) * (1 - flicker),
          l.length * length * (1 + flicker),
          1,
        );
        l.mesh.rotation.z = Math.sin(t * 7 + i * 2.1) * 0.035;
      });

      renderer.render(scene, camera);
    },
    dispose() {
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
        }
      });
      renderer.dispose();
      renderer.forceContextLoss();
      gl.remove();
    },
  };
}

export function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const cover = useRef<HTMLCanvasElement>(null);
  const status = useRef<HTMLParagraphElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const host = root.current;
    const canvas = cover.current;
    const ctx = canvas?.getContext("2d");
    const label = status.current;

    if (!host || !canvas || !ctx || !label || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const raf = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(raf);
    }

    let raf = 0;
    let stopped = false;
    let rocket: Rocket | null = null;

    const finish = () => {
      if (stopped) return;
      stopped = true;
      cancelAnimationFrame(raf);
      setDone(true);
    };

    // ---- what "loaded" means: parsed page, fonts, and eager images ----
    // Not the window load event: slow third-party files (e.g. the custom cursor) would hold it up.
    let parsed = document.readyState !== "loading";
    let fontsReady = false;
    const onParsed = () => (parsed = true);
    document.addEventListener("DOMContentLoaded", onParsed);
    document.fonts.ready.then(() => (fontsReady = true));
    const images = Array.from(document.images).filter((img) => img.loading !== "lazy");

    // ---- 2D starfield, sized to the screen from the first frame ----
    let W = 1;
    let H = 1;
    const sizeCanvas = () => {
      W = Math.max(1, host.clientWidth);
      H = Math.max(1, host.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    sizeCanvas();

    // each star keeps its own phase so they recycle one at a time, not all at once
    const stars = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.4 + 0.3,
      phase: Math.random(),
    }));
    // draw in three brightness bands: 3 strokes per frame instead of 110
    const bands = [0, 1, 2].map((b) => stars.filter((s) => Math.min(2, Math.floor((s.r - 0.3) / 0.47)) === b));

    const onResize = () => {
      sizeCanvas();
      rocket?.resize(W, H);
      if (rocket) label.style.top = `${rocket.statusTop()}px`;
    };
    window.addEventListener("resize", onResize);
    host.addEventListener("click", finish);

    threeModule
      ?.then((THREE) => {
        if (stopped) return;
        rocket = buildRocket(THREE, host, W, H);
        label.style.top = `${rocket.statusTop()}px`;
      })
      .catch(() => {
        /* no WebGL or chunk failed: the starfield still runs and exits normally */
      });

    // ---- frame loop: everything is driven by the clock, so nothing freezes while loading stalls ----
    let start: number | undefined;
    let last: number | undefined;
    let shown = 0;
    let printed = -1;
    let completedAt: number | undefined;

    const frame = (now: number) => {
      if (stopped) return;
      start ??= now;
      const t = (now - start) / 1000;
      const dt = Math.min(0.05, (now - (last ?? now)) / 1000);
      last = now;

      const ready = images.filter((img) => img.complete).length + Number(fontsReady) + Number(parsed);
      const real = t >= MAX_WAIT ? 100 : (ready / (images.length + 2)) * 100;
      // climbs smoothly toward the real value, never faster than the minimum show time allows
      shown = Math.min(real, (t / MIN_SHOW) * 100, shown + dt * 160);
      if (shown >= 100) completedAt ??= t;

      const e = completedAt === undefined ? 0 : t - completedAt;
      const clamp = (v: number) => Math.min(1, Math.max(0, v));
      const turn = clamp(e / TURN);
      const flight = clamp((e - FLIGHT_START) / FLIGHT);
      const fade = clamp((e - FADE_START) / FADE);
      if (e >= FADE_START + FADE) return finish();

      host.style.opacity = String(1 - fade * fade);
      const pct = Math.floor(shown);
      if (pct !== printed) {
        printed = pct;
        label.textContent = `Loading the site… ${pct}%`;
      }

      // starfield: speeds into warp as loading completes and the rocket launches
      const warp = 0.12 * (shown / 100) ** 2 + 0.9 * flight;
      const cx = W / 2;
      const cy = H / 2;
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = "#fff";
      bands.forEach((band, b) => {
        ctx.globalAlpha = 0.4 + b * 0.25;
        ctx.lineWidth = 0.55 + b * 0.47;
        ctx.beginPath();
        for (const s of band) {
          s.phase = (s.phase + dt * (0.1 + warp * s.r * 1.5)) % 1;
          if (s.phase < 0.08) continue; // just recycled: hide until it has moved off the centre
          const f = 1 + s.phase;
          const dx = (s.x * W - cx) * f;
          const dy = (s.y * H - cy) * f;
          const streak = 1.01 + warp * 0.25;
          ctx.moveTo(cx + dx, cy + dy);
          ctx.lineTo(cx + dx * streak, cy + dy * streak);
        }
        ctx.stroke();
      });
      ctx.globalAlpha = 1;

      rocket?.draw({ t, turn, flight, charge: Math.min(1, t / 0.6) });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      document.removeEventListener("DOMContentLoaded", onParsed);
      window.removeEventListener("resize", onResize);
      host.removeEventListener("click", finish);
      rocket?.dispose();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={root}
      id="loader"
      aria-hidden="true"
      className="fixed inset-0 z-[100] bg-[#07080d] will-change-[opacity] motion-reduce:hidden"
    >
      <noscript>
        <style>{"#loader{display:none}"}</style>
      </noscript>
      <canvas ref={cover} className="absolute inset-0 size-full" />
      <p
        ref={status}
        style={{ top: "calc(50% + 32vh)" }}
        className="absolute inset-x-0 z-10 text-center text-lg font-bold text-[#f5f2e9] [text-shadow:0_0_8px_#07080d]"
      >
        Loading the site…
      </p>
    </div>
  );
}
