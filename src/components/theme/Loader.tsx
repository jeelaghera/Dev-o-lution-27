
"use client";

import { useEffect, useRef, useState } from "react";
import type { BufferGeometry, Group } from "three";

export function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const cover = useRef<HTMLCanvasElement>(null);
  const status = useRef<HTMLParagraphElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const host = root.current;
    const canvas = cover.current;
    const x = canvas?.getContext("2d");

    let raf = 0;
    let frameScheduled = false;
    let cancelled = false;
    let finished = false;
    let initialized = false;
    let forceComplete = false;
    let cleanup = () => {};
    let timeout = 0;

    let frame: (now: number) => void;

    const finish = () => {
      if (finished) return;

      finished = true;
      clearTimeout(timeout);
      cancelAnimationFrame(raf);
      frameScheduled = false;
      setDone(true);
    };

    const scheduleFrame = () => {
      if (!frameScheduled && !cancelled && !finished) {
        frameScheduled = true;

        raf = requestAnimationFrame((now) => {
          frameScheduled = false;
          frame(now);
        });
      }
    };

    if (
      !host ||
      !canvas ||
      !x ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      raf = requestAnimationFrame(finish);
      return () => cancelAnimationFrame(raf);
    }

    let loaded = document.readyState === "complete";
    let fontsReady = false;

    const onLoad = () => {
      loaded = true;
    };

    window.addEventListener("load", onLoad);
    host.addEventListener("click", finish);

    // 15-second fallback if resources never finish loading.
    timeout = window.setTimeout(() => {
      if (initialized) {
        forceComplete = true;
        scheduleFrame();
      } else {
        finish();
      }
    }, 15000);

    document.fonts.ready.then(() => {
      fontsReady = true;
    });

    const images = Array.from(document.images).filter(
      (img) => img.loading !== "lazy"
    );

    import("three")
      .then((THREE) => {
        if (cancelled || finished) return;

        let W = Math.max(1, host.clientWidth);
        let H = Math.max(1, host.clientHeight);
        let cx = W / 2;
        let cy = H / 2;

        const renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
        });

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(W, H);

        const gl = renderer.domElement;
        gl.style.cssText = "position:absolute;inset:0";
        host.appendChild(gl);

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(50, W / H, 1, 20000);
        camera.position.z = cy / Math.tan((Math.PI * 25) / 180);

        scene.add(new THREE.AmbientLight(0xffffff, 1.7));

        const sun = new THREE.DirectionalLight(0xffffff, 2.2);
        sun.position.set(-1, 2, 3);
        scene.add(sun);

        const tilt = new THREE.Group();
        const rocket = new THREE.Group();

        scene.add(tilt);
        tilt.add(rocket);

        let unit = 1;
        let lift = 80;

        const updateScale = () => {
          unit = Math.max(
            0.5,
            Math.min(
              1.2,
              Math.max(0.8, Math.min(W / 650, H / 400)),
              (H - 150) / 340
            )
          );

          lift = 40 + 40 * unit;
          tilt.scale.setScalar(unit);
        };

        updateScale();

        rocket.position.y = 9;

        const add = (
          geo: BufferGeometry,
          color: number,
          y = 0,
          parent: Group = rocket
        ) => {
          const mesh = new THREE.Mesh(
            geo,
            new THREE.MeshPhongMaterial({
              color,
              shininess: 90,
              specular: 0x666666,
            })
          );

          mesh.position.y = y;
          parent.add(mesh);

          return mesh;
        };

        // Rocket body
        add(new THREE.CylinderGeometry(26, 30, 86, 48), 0xf5f2e9);
        add(new THREE.ConeGeometry(26, 48, 32), 0xea4335, 67);
        add(new THREE.CylinderGeometry(18, 24, 14, 32), 0x555a6e, -50);

        add(
          new THREE.TorusGeometry(29, 4, 12, 40),
          0x34a853,
          -30
        ).rotation.x = Math.PI / 2;

        add(new THREE.SphereGeometry(13, 24, 16), 0x4285f4, 26)
          .position.z = 23;

        // Rocket fins
        for (let i = 0; i < 3; i++) {
          const fin = new THREE.Group();

          fin.rotation.y = (i * Math.PI * 2) / 3 + Math.PI / 2;
          rocket.add(fin);

          add(
            new THREE.BoxGeometry(30, 36, 6),
            0xea4335,
            -36,
            fin
          ).position.x = 36;
        }

        // Rocket flame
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

        const tongue = new THREE.ShapeGeometry(outline, 16);

        const fire = new THREE.Group();
        fire.position.y = -46;
        tilt.add(fire);

        const layers = [
          { color: 0xf23a14, width: 1, length: 1 },
          { color: 0xff8a00, width: 0.74, length: 0.8 },
          { color: 0xffd200, width: 0.48, length: 0.57 },
          { color: 0xfff6c2, width: 0.3, length: 0.22 },
        ].map((l, i) => {
          const mesh = new THREE.Mesh(
            tongue,
            new THREE.MeshBasicMaterial({ color: l.color })
          );

          mesh.position.z = i * 0.6;
          fire.add(mesh);

          return { ...l, mesh };
        });

        // Background stars - original starfield preserved
        const createStars = () =>
          Array.from({ length: 110 }, () => [
            Math.random() * W,
            Math.random() * H,
            Math.random() * 1.4 + 0.3,
          ]);

        let stars = createStars();

        // Loading and animation state
        let last: number | undefined;
        let start: number | undefined;
        let shown = 0;
        let from: number | undefined;
        let completedAt: number | undefined;

        const HOLD = 1;
        const PAUSE = 0.7;
        const TURN_DURATION = 0.55;
        const FLIGHT_DURATION = 1.15;
        const FADE_DURATION = 0.85;

        const updateStatusPosition = () => {
          const lineY = Math.min(
            cy - lift + 210 * unit + 16,
            H - 104
          );

          if (status.current) {
            status.current.style.top = `${lineY}px`;
          }
        };

        // Responsive canvas and camera updates
        const resize = () => {
          if (cancelled || finished) return;

          W = Math.max(1, host.clientWidth);
          H = Math.max(1, host.clientHeight);

          cx = W / 2;
          cy = H / 2;

          canvas.width = W;
          canvas.height = H;

          renderer.setSize(W, H);

          camera.aspect = W / H;
          camera.position.z = cy / Math.tan((Math.PI * 25) / 180);
          camera.updateProjectionMatrix();

          updateScale();

          stars = createStars();
          updateStatusPosition();
        };

        window.addEventListener("resize", resize);
        updateStatusPosition();

        cleanup = () => {
          window.removeEventListener("resize", resize);

          scene.traverse((o) => {
            if (o instanceof THREE.Mesh) {
              o.geometry.dispose();

              const materials = Array.isArray(o.material)
                ? o.material
                : [o.material];

              materials.forEach((material) => material.dispose());
            }
          });

          tongue.dispose();
          renderer.dispose();
          renderer.forceContextLoss();
          gl.remove();
        };

        initialized = true;

        frame = (now: number) => {
          if (cancelled || finished) return;

          start ??= now;

          const t = (now - start) / 1000;
          const dt = Math.min(0.05, (now - (last ?? now)) / 1000);
          last = now;

          // Loading progress with timeout fallback
          const ready =
            images.filter((img) => img.complete).length +
            Number(fontsReady) +
            Number(loaded);

          const real = forceComplete
            ? 100
            : (ready / (images.length + 2)) * 100;

          shown = forceComplete
            ? 100
            : Math.min(real, shown + dt * 18);

          if (t >= HOLD) {
            from ??= Math.min(shown, 90);
          }

          // Start ending sequence reliably at 100%
          if (shown >= 100) {
            completedAt ??= now;
          }

          const elapsed =
            completedAt === undefined
              ? 0
              : (now - completedAt) / 1000;

          // Pause, turn, fly upward
          const turn = Math.min(
            1,
            Math.max(0, (elapsed - PAUSE) / TURN_DURATION)
          );

          const flight = Math.min(
            1,
            Math.max(
              0,
              (elapsed - PAUSE - TURN_DURATION) / FLIGHT_DURATION
            )
          );

          const smoothTurn = turn * turn * (3 - 2 * turn);
          const smoothFlight = flight * flight * (3 - 2 * flight);

          const flightStart = PAUSE + TURN_DURATION;

          // Rocket exits before loader fades
          const fadeStart = flightStart + FLIGHT_DURATION;

          const fade = Math.min(
            1,
            Math.max(0, (elapsed - fadeStart) / FADE_DURATION)
          );

          if (status.current) {
            status.current.textContent =
              `Loading the site… ${Math.floor(shown)}%`;
            status.current.style.opacity = String(1 - fade);
          }

          host.style.opacity = String(1 - fade);

          const totalDuration = fadeStart + FADE_DURATION;

          if (elapsed >= totalDuration) {
            finish();
            return;
          }

          // Background
          x.fillStyle = "#07080d";
          x.fillRect(0, 0, W, H);

          // Original starfield animation
          const e = Math.pow(
            Math.min(1, Math.max(0, (shown - (from ?? 0)) / 100)),
            3
          );

          x.strokeStyle = "#fff";

          for (const [sx, sy, r] of stars) {
            const dx = sx - cx;
            const dy = sy - cy;

            const f = 1 + ((t * 0.1 + e * r * 1.5) % 1);

            x.globalAlpha = 0.3 + r * 0.3;
            x.lineWidth = r;

            x.beginPath();
            x.moveTo(cx + dx * f, cy + dy * f);

            x.lineTo(
              cx + dx * (f + 0.01 + e * 0.25),
              cy + dy * (f + 0.01 + e * 0.25)
            );

            x.stroke();
          }

          x.globalAlpha = 1;

          // Original inward movement and shrinking
          const charge = Math.min(1, t / HOLD);

          const k =
            from === undefined
              ? 0
              : Math.min(
                  1,
                  Math.max(0, (shown - from) / (100 - from))
                );

          const shake = k ? 0 : Math.sin(t * 35) * (1 + charge * 4);

          const size = 1 - 0.6 * k * k * (3 - 2 * k);
          const roam = Math.sin(k * Math.PI) * 0.6;

          const sway = Math.sin(t * 1.7) * 40 * unit * roam;
          const bob = (1 - Math.cos(t * 3.1)) * 11 * unit * roam;

          // Upward flight
          const upwardTravel = smoothFlight * (H + 500);

          tilt.position.set(
            shake + sway,
            lift / size + bob + upwardTravel,
            -camera.position.z * (1 / size - 1)
          );

          // Direction change
          tilt.rotation.z =
            -Math.cos(t * 1.7) * 0.22 * roam * (1 - smoothTurn);

          tilt.rotation.x =
            -0.45 -
            Math.min(1, k * 1.5) * 0.8 * (1 - smoothTurn);

          // Original spinning
          rocket.rotation.y =
            Math.sin(t * 1.7) * 0.6 * (1 - k) +
            k * k * Math.PI * 4 * (1 - smoothTurn);

          // Stronger flame during take-off
          const power = 0.25 + 0.75 * charge + smoothFlight * 0.8;

          layers.forEach((l, i) => {
            const flicker = Math.sin(t * 11 + i * 1.7) * 0.05;

            const length = 0.6 + power * 0.7 + smoothFlight * 0.8;

            l.mesh.scale.set(
              l.width * (0.8 + power * 0.2) * (1 - flicker),
              l.length * length * (1 + flicker),
              1
            );

            l.mesh.rotation.z = Math.sin(t * 7 + i * 2.1) * 0.035;
          });

          renderer.render(scene, camera);

          scheduleFrame();
        };

        scheduleFrame();
      })
      .catch(finish);

    return () => {
      cancelled = true;
      finished = true;

      clearTimeout(timeout);
      cancelAnimationFrame(raf);

      window.removeEventListener("load", onLoad);
      host.removeEventListener("click", finish);

      cleanup();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={root}
      id="loader"
      aria-hidden="true"
      className="fixed inset-0 z-[100] motion-reduce:hidden"
      style={{ opacity: 1 }}
    >
      <noscript>
        <style>{"#loader{display:none}"}</style>
      </noscript>

      <canvas
        ref={cover}
        className="absolute inset-0 size-full bg-[#07080d]"
      />

      <p
        ref={status}
        style={{ top: "calc(50% + 32vh)" }}
        className="absolute inset-x-0 z-10 text-center [text-shadow:0_0_8px_#07080d] text-lg font-bold text-[#f5f2e9]"
      >
        Loading the site…
      </p>
    </div>
  );
}
