import { useEffect, useRef } from "react";
import kohakuAsset from "@/assets/koi_kohaku.webp.asset.json";
import pearlAsset from "@/assets/koi_pearl.webp.asset.json";
import goldenAsset from "@/assets/koi_golden.webp.asset.json";
import inkAsset from "@/assets/koi_ink.webp.asset.json";

const SOURCES = [kohakuAsset.url, pearlAsset.url, goldenAsset.url, inkAsset.url] as const;

const SEEDS = [
  { source: 0, x: 0.35, y: 0.77, depth: 1, size: 1.08, speed: 16, angle: 1.1 },
  { source: 2, x: 0.63, y: 0.69, depth: 0.86, size: 0.9, speed: 13, angle: -0.8 },
  { source: 1, x: 0.48, y: 0.87, depth: 0.68, size: 0.84, speed: 11, angle: 2.2 },
  { source: 3, x: 0.62, y: 0.88, depth: 0.52, size: 0.96, speed: 9, angle: -2.1 },
  { source: 0, x: 0.4, y: 0.62, depth: 0.55, size: 0.66, speed: 8, angle: 2.75 },
  { source: 2, x: 0.58, y: 0.58, depth: 0.44, size: 0.58, speed: 7, angle: 0.25 },
] as const;

type Koi = Omit<(typeof SEEDS)[number], "x" | "y" | "angle"> & {
  /** Pre-filtered sprite: depth tint and blur are baked in once, never per frame. */
  body: HTMLCanvasElement;
  /** Pre-blurred dark silhouette with SHADOW_PAD transparent margin. */
  shadow: HTMLCanvasElement;
  x: number;
  y: number;
  angle: number;
  targetAngle: number;
  phase: number;
  turnIn: number;
};

type Ripple = { x: number; y: number; age: number; life: number; size: number };
type Drop = { x: number; y: number; vx: number; vy: number; age: number; life: number };

const SPRITE_MAX = 420;
const SHADOW_PAD = 16;

/** Bakes a canvas filter into an offscreen sprite once, so the animation loop never runs filters. */
function bake(image: HTMLImageElement, filter: string, pad = 0) {
  const scale = Math.min(1, SPRITE_MAX / image.naturalHeight);
  const w = Math.max(1, Math.round(image.naturalWidth * scale));
  const h = Math.max(1, Math.round(image.naturalHeight * scale));
  const sprite = document.createElement("canvas");
  sprite.width = w + pad * 2;
  sprite.height = h + pad * 2;
  const ctx = sprite.getContext("2d");
  if (ctx) {
    ctx.filter = filter;
    ctx.drawImage(image, pad, pad, w, h);
  }
  return sprite;
}

function wrapAngle(angle: number) {
  return Math.atan2(Math.sin(angle), Math.cos(angle));
}

function koiLength(fish: Koi, width: number) {
  const base = Math.min(190, Math.max(92, width * 0.145));
  return base * fish.size * (0.72 + fish.depth * 0.38);
}

export function KoiPond({ paused = false }: { paused?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let disposed = false;
    let animationFrame = 0;
    let width = 1;
    let height = 1;
    let pixelRatio = 1;
    let previousTime = performance.now();
    let fish: Koi[] = [];
    let ripples: Ripple[] = [];
    let drops: Drop[] = [];
    const surfaceTimers = new Map<Koi, number>();
    const reducedMotion = paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const drawFish = (koi: Koi, time: number) => {
      const length = koiLength(koi, width);
      const body = koi.body;
      const imageRatio = body.width / body.height;
      const fishWidth = length * imageRatio;

      context.save();
      context.translate(koi.x, koi.y);
      context.rotate(koi.angle);

      // A soft, displaced silhouette anchors the fish below the water surface.
      context.save();
      context.translate(length * 0.035, length * 0.05);
      context.scale(1.04, 1.04);
      context.globalAlpha = 0.08 + koi.depth * 0.09;
      const padScale = length / body.height;
      const shadowW = koi.shadow.width * padScale;
      const shadowH = koi.shadow.height * padScale;
      context.drawImage(koi.shadow, -shadowW / 2, -shadowH / 2, shadowW, shadowH);
      context.restore();

      context.globalAlpha = 0.34 + koi.depth * 0.5;

      // Horizontal slices let the body and long fins bend instead of moving as a stiff image.
      // Fewer slices on small screens: the bend looks the same, with far fewer draw calls.
      const slices = width < 640
        ? Math.round(Math.min(26, Math.max(18, length / 5)))
        : Math.round(Math.min(40, Math.max(26, length / 4)));
      const swim = time * (2.05 + koi.speed * 0.035) + koi.phase;
      for (let index = 0; index < slices; index += 1) {
        const progress = index / (slices - 1);
        const sourceY = Math.floor((index * body.height) / slices);
        const sourceHeight = Math.min(
          body.height - sourceY,
          Math.ceil(body.height / slices) + 1,
        );
        const tailWeight = Math.pow(progress, 1.7);
        const bend = Math.sin(swim - progress * 4.8) * length * (0.005 + 0.032 * tailWeight);
        const finPulse = 1 + Math.sin(swim * 0.72 + progress * 2.4) *
          (0.012 + 0.025 * Math.pow(Math.sin(Math.PI * progress), 2));
        const destinationY = -length / 2 + (index / slices) * length;

        context.drawImage(
          body,
          0,
          sourceY,
          body.width,
          sourceHeight,
          (-fishWidth * finPulse) / 2 + bend,
          destinationY,
          fishWidth * finPulse,
          length / slices + 0.8,
        );
      }
      context.restore();
    };

    const addRipple = (x: number, y: number, size: number) => {
      if (ripples.length < 24) ripples.push({ x, y, age: 0, life: 2.4 + Math.random() * 0.8, size });
    };

    const addSplash = (x: number, y: number) => {
      const count = 3 + Math.floor(Math.random() * 4);
      for (let index = 0; index < count; index += 1) {
        const spread = (Math.random() - 0.5) * 1.6;
        drops.push({ x, y, vx: Math.sin(spread) * (14 + Math.random() * 16), vy: -(32 + Math.random() * 26), age: 0, life: 0.7 + Math.random() * 0.35 });
      }
    };

    const updateSurface = (delta: number) => {
      for (const koi of fish) {
        if (koi.depth < 0.8) continue;
        const next = (surfaceTimers.get(koi) ?? 4 + Math.random() * 5) - delta;
        if (next <= 0) {
          const head = koiLength(koi, width) * 0.38;
          const x = koi.x + Math.sin(koi.angle) * head;
          const y = koi.y - Math.cos(koi.angle) * head;
          addRipple(x, y, koiLength(koi, width) * 0.32);
          if (Math.random() < 0.55) addSplash(x, y);
          surfaceTimers.set(koi, 6 + Math.random() * 9);
        } else {
          surfaceTimers.set(koi, next);
        }
      }
      ripples = ripples.filter((ripple) => (ripple.age += delta) < ripple.life);
      drops = drops.filter((drop) => {
        drop.age += delta;
        drop.vy += 120 * delta;
        drop.x += drop.vx * delta;
        drop.y += drop.vy * delta;
        return drop.age < drop.life;
      });
    };

    const drawSurface = () => {
      context.save();
      for (const ripple of ripples) {
        const progress = ripple.age / ripple.life;
        const radius = ripple.size * (0.25 + progress * 1.9);
        for (const [scale, alpha] of [[1, 0.42], [0.62, 0.24]] as const) {
          context.globalAlpha = alpha * Math.pow(1 - progress, 1.6);
          context.strokeStyle = "rgba(242, 232, 215, 1)";
          context.lineWidth = 1.2 * (1 - progress) + 0.4;
          context.beginPath();
          context.ellipse(ripple.x, ripple.y, radius * scale, radius * scale * 0.38, 0, 0, Math.PI * 2);
          context.stroke();
        }
      }
      context.fillStyle = "rgba(242, 232, 215, 1)";
      for (const drop of drops) {
        context.globalAlpha = 0.55 * (1 - drop.age / drop.life);
        context.beginPath();
        context.arc(drop.x, drop.y, 1.3, 0, Math.PI * 2);
        context.fill();
      }
      context.restore();
    };

    const draw = (time: number) => {
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.clearRect(0, 0, width, height);
      for (const koi of fish) drawFish(koi, time);
      drawSurface();
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const oldWidth = width;
      const oldHeight = height;
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);

      if (fish.length > 0 && oldWidth > 1 && oldHeight > 1) {
        for (const koi of fish) {
          koi.x = (koi.x / oldWidth) * width;
          koi.y = (koi.y / oldHeight) * height;
        }
      }
      if (reducedMotion) draw(0);
    };

    const update = (delta: number, time: number) => {
      const centerX = width * 0.5;
      const centerY = height * (width < 640 ? 0.69 : 0.73);
      const radiusX = width * (width < 640 ? 0.32 : 0.25);
      const radiusY = height * (width < 640 ? 0.18 : 0.25);

      for (const koi of fish) {
        koi.turnIn -= delta;
        if (koi.turnIn <= 0) {
          koi.targetAngle += (Math.random() - 0.5) * 1.8;
          koi.turnIn = 2.8 + Math.random() * 5.5;
        }

        const pondDistance = Math.pow((koi.x - centerX) / radiusX, 2) + Math.pow((koi.y - centerY) / radiusY, 2);
        if (pondDistance > 0.82) {
          koi.targetAngle = Math.atan2(centerX - koi.x, -(centerY - koi.y));
          koi.turnIn = 1.2;
        }

        // The existing ripple locations gently influence nearby swimming directions.
        for (const [rippleX, rippleY] of [[0.3, 0.7], [0.68, 0.58]] as const) {
          const dx = koi.x - rippleX * width;
          const dy = koi.y - rippleY * height;
          const distance = Math.hypot(dx, dy);
          if (distance < 70 + koiLength(koi, width) * 0.25 && distance > 1) {
            koi.targetAngle = Math.atan2(dx, -dy);
            koi.turnIn = Math.max(koi.turnIn, 0.8);
          }
        }
      }

      // Mild separation keeps paths independent without rigid school behavior.
      for (let first = 0; first < fish.length; first += 1) {
        for (let second = first + 1; second < fish.length; second += 1) {
          const a = fish[first];
          const b = fish[second];
          if (!a || !b) continue;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.hypot(dx, dy);
          const comfort = (koiLength(a, width) + koiLength(b, width)) * 0.2;
          if (distance < comfort && distance > 1) {
            a.targetAngle = Math.atan2(dx, -dy);
            b.targetAngle = Math.atan2(-dx, dy);
          }
        }
      }

      for (const koi of fish) {
        const turn = wrapAngle(koi.targetAngle - koi.angle);
        koi.angle += turn * Math.min(1, delta * 0.72);
        koi.angle += Math.sin(time * 0.37 + koi.phase) * delta * 0.035;
        const speed = koi.speed * (0.88 + 0.12 * Math.sin(time * 0.6 + koi.phase));
        koi.x += Math.sin(koi.angle) * speed * delta;
        koi.y -= Math.cos(koi.angle) * speed * delta;
      }
    };

    const tick = (now: number) => {
      if (width < 640 && now - previousTime < 1000 / 30) { animationFrame = requestAnimationFrame(tick); return; }
      const delta = Math.min((now - previousTime) / 1000, 0.05);
      previousTime = now;
      update(delta, now / 1000);
      updateSurface(delta);
      draw(now / 1000);
      animationFrame = requestAnimationFrame(tick);
    };

    // Stop drawing while the tab is hidden; resume without a time jump.
    let running = false;
    const onVisibility = () => {
      if (reducedMotion || fish.length === 0) return;
      if (document.hidden) {
        cancelAnimationFrame(animationFrame);
        running = false;
      } else if (!running) {
        running = true;
        previousTime = performance.now();
        animationFrame = requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onPointerDown = (event: PointerEvent) => {
      if (reducedMotion) return;
      const bounds = canvas.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      addRipple(x, y, 42);
      setTimeout(() => !disposed && addRipple(x, y, 28), 260);
    };
    canvas.addEventListener("pointerdown", onPointerDown);

    // Cursor trail: a soft ripple each time the pointer glides a little over the pond.
    let lastX = -1e4, lastY = -1e4, lastAt = 0;
    const onPointerMove = (event: PointerEvent) => {
      if (reducedMotion || event.pointerType === "touch") return;
      const bounds = canvas.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      if (x < 0 || y < 0 || x > bounds.width || y > bounds.height) return;
      const now = performance.now();
      if (Math.hypot(x - lastX, y - lastY) < 38 || now - lastAt < 90) return;
      lastX = x; lastY = y; lastAt = now;
      addRipple(x, y, 22);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    // Start loading fish a frame later so the canvas never delays the first paint.
    const startFrame = requestAnimationFrame(() => Promise.all(
      SOURCES.map(
        (source) =>
          new Promise<HTMLImageElement | null>((resolve) => {
            const image = new Image();
            image.decoding = "async";
            image.onload = () => resolve(image);
            image.onerror = () => resolve(null);
            image.src = source;
          }),
      ),
    ).then((images) => {
      if (disposed) return;
      const loaded = images.filter((image): image is HTMLImageElement => image !== null);
      if (loaded.length === 0) return;

      const shadows = new Map<HTMLImageElement, HTMLCanvasElement>();
      fish = SEEDS.map((seed, index) => {
        const image = loaded[seed.source % loaded.length]!;
        let shadow = shadows.get(image);
        if (!shadow) {
          shadow = bake(image, "blur(5px) brightness(0)", SHADOW_PAD);
          shadows.set(image, shadow);
        }
        return {
        ...seed,
        body: bake(
          image,
          `blur(${(1 - seed.depth) * 0.65}px) saturate(${0.68 + seed.depth * 0.22}) brightness(${0.58 + seed.depth * 0.36})`,
        ),
        shadow,
        x: seed.x * width,
        y: (width < 640 ? 0.69 + (seed.y - 0.73) * 0.65 : seed.y) * height,
        angle: seed.angle,
        targetAngle: seed.angle,
        phase: index * 1.73 + 0.4,
        turnIn: 3.2 + index * 0.91,
        };
      }).sort((a, b) => a.depth - b.depth);

      if (reducedMotion) {
        draw(0);
      } else {
        if (!document.hidden) {
          running = true;
          previousTime = performance.now();
          animationFrame = requestAnimationFrame(tick);
        }
      }
    }));

    return () => {
      disposed = true;
      cancelAnimationFrame(startFrame);
      cancelAnimationFrame(animationFrame);
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
      observer.disconnect();
    };
  }, [paused]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}
