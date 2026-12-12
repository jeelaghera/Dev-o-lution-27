"use client";

import { useEffect, useRef, useState } from "react";
import type { BufferGeometry, Group, Material } from "three";

/** Full-screen rocket loader: holds for a second, flies inwards as the page loads, then a circle opens to reveal the site. */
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
    let cancelled = false;
    let cleanup = () => {};
    const finish = () => {
      cancelAnimationFrame(raf);
      setDone(true);
    };

    if (!host || !canvas || !x || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      raf = requestAnimationFrame(finish);
      return () => cancelAnimationFrame(raf);
    }

    let loaded = document.readyState === "complete";
    const onLoad = () => (loaded = true);
    window.addEventListener("load", onLoad);
    host.addEventListener("click", finish);

    import("three")
      .then((THREE) => {
        if (cancelled) return;
        const W = host.clientWidth;
        const H = host.clientHeight;
        const cy = H / 2;
        const cx = W / 2;
        canvas.width = W;
        canvas.height = H;

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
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
        // small enough for rocket, flame and text to stack on short screens
        const unit = Math.max(0.5, Math.min(1.2, Math.max(0.8, Math.min(W / 650, H / 400)), (H - 150) / 340));
        tilt.scale.setScalar(unit);
        const lift = 40 + 40 * unit; // rocket sits above the middle
        rocket.position.y = 9; // model's visual middle sits on the pivot

        const add = (geo: BufferGeometry, color: number, y = 0, parent: Group = rocket) => {
          const mesh = new THREE.Mesh(geo, new THREE.MeshPhongMaterial({ color, shininess: 90, specular: 0x666666 }));
          mesh.position.y = y;
          parent.add(mesh);
          return mesh;
        };
        add(new THREE.CylinderGeometry(26, 30, 86, 48), 0xf5f2e9);
        add(new THREE.ConeGeometry(26, 48, 32), 0xea4335, 67);
        add(new THREE.CylinderGeometry(18, 24, 14, 32), 0x555a6e, -50);
        add(new THREE.TorusGeometry(29, 4, 12, 40), 0x34a853, -30).rotation.x = Math.PI / 2;
        add(new THREE.SphereGeometry(13, 24, 16), 0x4285f4, 26).position.z = 23;
        for (let i = 0; i < 3; i++) {
          const fin = new THREE.Group();
          fin.rotation.y = (i * Math.PI * 2) / 3 + Math.PI / 2;
          rocket.add(fin);
          add(new THREE.BoxGeometry(30, 36, 6), 0xea4335, -36, fin).position.x = 36;
        }

        // flat flame: a long pointed outline with side licks, in red, orange and yellow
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
        // kept out of the spinning group, so it never turns edge-on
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

        const stars = Array.from({ length: 110 }, () => [Math.random() * W, Math.random() * H, Math.random() * 1.4 + 0.3]);
        let last: number | undefined;
        let start: number | undefined;
        let go: number | undefined;
        let shown = 0;
        const HOLD = 1; // seconds the rocket waits before moving inwards
        let from: number | undefined; // percentage when it sets off
        let fontsReady = false;
        document.fonts.ready.then(() => (fontsReady = true));
        // images the page asks for up front (lazy ones load later, on scroll)
        const images = Array.from(document.images).filter((img) => img.loading !== "lazy");

        // the loading line sits just under the flame
        const lineY = Math.min(cy - lift + 210 * unit + 16, H - 104);
        if (status.current) status.current.style.top = `${lineY}px`;

        cleanup = () => {
          scene.traverse((o) => {
            if (o instanceof THREE.Mesh) {
              o.geometry.dispose();
              (o.material as Material).dispose();
            }
          });
          renderer.dispose();
          renderer.forceContextLoss();
          gl.remove();
        };

        const frame = (now: number) => {
          start ??= now;
          const t = (now - start) / 1000;
          const dt = Math.min(0.05, (now - (last ?? now)) / 1000);
          last = now;
          const ready = images.filter((img) => img.complete).length + Number(fontsReady) + Number(loaded);
          const real = (ready / (images.length + 2)) * 100;
          // never ahead of the real figure, and slow enough to watch the flight
          shown = Math.min(real, shown + dt * 18);
          if (go === undefined && t >= HOLD && (shown >= 100 || t > 15)) go = t;
          if (t >= HOLD) from ??= Math.min(shown, 90);
          // the flight follows the loading figure: it arrives at 100%
          const k = from === undefined ? 0 : Math.min(1, Math.max(0, (shown - from) / (100 - from)));
          const u = go === undefined ? 0 : t - go; // time since arriving
          const q = Math.min(1, Math.max(0, (u - 0.4) / 2)); // reveal
          if (q >= 1) return finish();
          if (status.current) {
            status.current.textContent = `Loading the site… ${Math.floor(shown)}%`;
            status.current.style.opacity = q ? "0" : "1";
          }
          if (q) {
            // a ringed circle opens from the rocket until the whole site shows
            const soft = 60;
            const reach = Math.hypot(cx, H - cy + lift) + soft;
            const r = q * q * (3 - 2 * q) * reach;
            const at = `circle at ${cx}px ${cy - lift}px`;
            const mask = `radial-gradient(${at}, transparent ${r - soft}px, #000 ${r}px)`;
            host.style.maskImage = mask;
            host.style.webkitMaskImage = mask;
          }
          const e = k * k * k;

          x.fillStyle = "#07080d";
          x.fillRect(0, 0, W, H);

          x.strokeStyle = "#fff";
          for (const [sx, sy, r] of stars) {
            const dx = sx - cx;
            const dy = sy - cy;
            const f = 1 + ((t * 0.1 + e * r * 1.5) % 1);
            x.globalAlpha = 0.3 + r * 0.3;
            x.lineWidth = r;
            x.beginPath();
            x.moveTo(cx + dx * f, cy + dy * f);
            x.lineTo(cx + dx * (f + 0.01 + e * 0.25), cy + dy * (f + 0.01 + e * 0.25));
            x.stroke();
          }
          x.globalAlpha = 1;

          const charge = Math.min(1, t / HOLD);
          const shake = k ? 0 : Math.sin(t * 35) * (1 + charge * 4);
          // shrink at an even visual pace, so the whole journey inwards can be seen
          const size = 1 - 0.6 * k * k * (3 - 2 * k); // never below 40%
          // still during the hold, then a gentle weave on the way in
          const roam = Math.sin(k * Math.PI) * 0.6;
          const sway = Math.sin(t * 1.7) * 40 * unit * roam;
          const bob = (1 - Math.cos(t * 3.1)) * 11 * unit * roam; // upwards only, away from the text
          tilt.position.set(shake + sway, lift / size + bob, -camera.position.z * (1 / size - 1));
          tilt.rotation.z = -Math.cos(t * 1.7) * 0.22 * roam; // leans into each turn
          tilt.rotation.x = -0.45 - Math.min(1, k * 1.5) * 0.8;
          rocket.rotation.y = Math.sin(t * 1.7) * 0.6 * (1 - k) + k * k * Math.PI * 4;
          // the fire builds up gradually during the hold
          const power = 0.25 + 0.75 * charge;
          layers.forEach((l, i) => {
            const flicker = Math.sin(t * 11 + i * 1.7) * 0.05;
            const length = 0.6 + power * 0.7 + k * 0.4;
            l.mesh.scale.set(l.width * (0.8 + power * 0.2) * (1 - flicker), l.length * length * (1 + flicker), 1);
            l.mesh.rotation.z = Math.sin(t * 7 + i * 2.1) * 0.035;
          });

          if (q) {
            const r = q * q * (3 - 2 * q) * (Math.hypot(cx, H - cy + lift) + 60);
            x.strokeStyle = "#4285f4";
            x.lineWidth = 6;
            x.beginPath();
            x.arc(cx, cy - lift, r, 0, Math.PI * 2);
            x.stroke();
          }

          renderer.render(scene, camera);
          raf = requestAnimationFrame(frame);
        };
        raf = requestAnimationFrame(frame);
      })
      .catch(finish);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
      host.removeEventListener("click", finish);
      cleanup();
    };
  }, []);

  if (done) return null;

  return (
    <div ref={root} id="loader" aria-hidden className="fixed inset-0 z-[100] motion-reduce:hidden">
      <noscript>
        <style>{"#loader{display:none}"}</style>
      </noscript>
      <canvas ref={cover} className="absolute inset-0 size-full bg-[#07080d]" />
      <p ref={status} style={{ top: "calc(50% + 32vh)" }}
        className="absolute inset-x-0 z-10 text-center [text-shadow:0_0_8px_#07080d] text-lg font-bold text-[#f5f2e9]">
        Loading the site…
      </p>
    </div>
  );
}
