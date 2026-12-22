"use client";

import { type CSSProperties, type PointerEvent, useEffect, useRef, useState } from "react";
import { ART, evolution } from "@/lib/evolution";
import { Evolution } from "./Evolution";
import { motionPaused } from "@/lib/motion";

/** Box a figure stands in, in artwork pixels. Feet on the bottom edge. */
const VIEW = { width: 420, height: 790 };
/** Pixels across that box. Everything on the stage shares this grid. */
const COLS = 46;
const LAST = evolution.length - 1;
/** Strength of the digits behind him, out of 1. */
const DIGIT = 0.17;
/** Space between the two digits, as a share of their height. */
const GAP = 0.12;
/** Around his head, in artwork pixels: fully clear within the first, back to normal by the second. */
const FACE = [68, 96];
/** Pixel size, in artwork pixels, when he streams into his younger selves. */
const GRAIN = 15;
/** Scroll length of each part, in screens. */
const PART = { intro: 0.45, scenes: LAST, hold: 0.3, outro: 2, rest: 0.45 };
const SCREENS = PART.intro + PART.scenes + PART.hold + PART.outro + PART.rest;

const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);
const rgb = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));

/** Clumpy noise, ranked so a threshold of 0.3 always covers 30% of the cells. */
function noise(cols: number, rows: number) {
  const hash = (x: number, y: number) => {
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const smooth = (x: number, y: number) => {
    const [ix, iy] = [Math.floor(x), Math.floor(y)];
    const [fx, fy] = [x - ix, y - iy];
    return mix(mix(hash(ix, iy), hash(ix + 1, iy), fx), mix(hash(ix, iy + 1), hash(ix + 1, iy + 1), fx), fy);
  };
  const raw = Array.from({ length: cols * rows }, (_, i) => {
    const [x, y] = [i % cols, Math.floor(i / cols)];
    return 0.65 * smooth(x / 5, y / 5) + 0.35 * hash(x + 9, y + 4);
  });
  const order = raw.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]);
  const out = new Float32Array(raw.length);
  order.forEach(([, i], rank) => {
    out[i] = rank / raw.length;
  });
  return out;
}

type Layer = { alpha: Float32Array; luma: Float32Array };
/** `face` is 1 over his head, fading to 0 around it. */
type Scene = { figure: Layer; face: Float32Array; digits: Float32Array; image: HTMLImageElement };
type Rect = { x: number; y: number; w: number; h: number };
/** One pixel of a younger self: where it lands, and where on him it leaves from (0 to 1). */
type Grain = { x: number; y: number; w: number; h: number; solid: boolean; light: boolean; sx: number; sy: number; r: number; r2: number };

/**
 * One pinned stage on one pixel grid. It scrolls in as a plain section while a
 * 12-year-old with a phone builds himself up, and scrolling grows him to today.
 * Then the colour breaks away in tiles, and he streams back out into everyone
 * he has been. The cursor breaks him apart anywhere.
 */
export function Story() {
  const art = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const brush = useRef<(x: number, y: number) => void>(() => {});
  /** Which scene's text shows: -1 before the first, past the last once he leaves. */
  const [active, setActive] = useState(-1);
  /** The whole line-up has formed, so its heading can show. */
  const [formed, setFormed] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = section.current;
    const board = stage.current;
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!root || !board || !el || !ctx) return;

    let images: HTMLImageElement[] = [];
    let scenes: Scene[] = [];
    let order = new Float32Array();
    let heat = new Float32Array();
    let hot = false;
    let raf = 0;
    let last = 0;
    let gone = false;
    let page = "#fafafa";
    /** Where each figure stands in the finished line-up. */
    let slots: Rect[] = [];
    let grains: Grain[][] = [];
    const tiles = { size: 1, cols: 0, rows: 0, noise: new Float32Array() };
    /**
     * One screen, in pixels (--screen). It stays put when a phone's bars come and
     * go. window.innerHeight doesn't, and would make the story jump.
     */
    const screen = board.querySelector<HTMLElement>(".finale");
    let unit = screen?.offsetHeight || window.innerHeight;
    const g = { w: 0, h: 0, dpr: 1, cell: 1, cols: 0, rows: 0, scale: 1, cx: 0, foot: 0 };

    const place = (i: number) => {
      const [, , w, h] = evolution[i].box;
      return {
        x: g.cx - (w * g.scale) / 2,
        y: g.foot - (h + 6) * g.scale,
        w: w * g.scale,
        h: h * g.scale,
      };
    };

    const measure = () => {
      // The stage also covers the strip behind the address bar. He stands above it.
      const { width: w, height: full } = board.getBoundingClientRect();
      const h = unit;
      if (!w || !images.length) return;
      const narrow = w <= h;
      page = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || page;
      g.w = w;
      g.h = full;
      g.dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = Math.round(w * g.dpr);
      el.height = Math.round(full * g.dpr);
      // Stacked, he gets whatever height the longest text leaves, less his label.
      const text = board.querySelector<HTMLElement>(".story-text");
      const longest = Math.max(0, ...Array.from(text?.children ?? [], (el) => (el as HTMLElement).offsetHeight));
      const above = (text?.offsetTop ?? 0) + longest + 52;
      const tall = narrow
        ? Math.min(h * 0.64, w * 1.65, h * 0.97 - above)
        : Math.min(h * 0.87, w * 0.62);
      g.scale = tall / VIEW.height;
      g.cx = w * (narrow ? 0.5 : 0.69);
      g.foot = h - Math.min(w, h) * (narrow ? 0.05 : 0.032);
      g.cell = (VIEW.width * g.scale) / COLS;
      g.cols = Math.ceil(w / g.cell);
      g.rows = Math.ceil(full / g.cell);
      const count = g.cols * g.rows;
      order = noise(g.cols, g.rows);
      heat = new Float32Array(count);

      const small = document.createElement("canvas");
      small.width = g.cols;
      small.height = g.rows;
      const s = small.getContext("2d", { willReadFrequently: true });
      if (!s) return;
      s.imageSmoothingQuality = "high";
      s.textAlign = "left";
      s.textBaseline = "alphabetic";

      // Two digits behind him, set as one number. Cap height is about 0.71 of the type size.
      const cap = narrow ? Math.min(h * 0.34, w * 0.62) : Math.min(h * 0.66, w * 0.4);
      const type = cap / 0.71 / g.cell;
      const gap = (cap * GAP) / g.cell;
      const baseline = (narrow ? g.foot - tall * 0.36 : g.foot - (tall - cap) / 2) / g.cell;
      s.font = `600 ${type}px ${getComputedStyle(board).fontFamily}`;

      const read = () => {
        const { data } = s.getImageData(0, 0, g.cols, g.rows);
        const alpha = new Float32Array(count);
        const luma = new Float32Array(count);
        for (let c = 0; c < count; c++) {
          alpha[c] = data[c * 4 + 3] / 255;
          luma[c] = (data[c * 4] * 0.3 + data[c * 4 + 1] * 0.59 + data[c * 4 + 2] * 0.11) / 255;
        }
        return { alpha, luma };
      };

      scenes = images.map((image, i) => {
        const p = place(i);
        s.clearRect(0, 0, g.cols, g.rows);
        s.drawImage(image, p.x / g.cell, p.y / g.cell, p.w / g.cell, p.h / g.cell);
        const figure = read();
        const [hx, hy] = evolution[i].head;
        const face = new Float32Array(count).map((_, c) => {
          const x = (((c % g.cols) + 0.5) * g.cell - p.x) / g.scale - hx;
          const y = ((Math.floor(c / g.cols) + 0.5) * g.cell - p.y) / g.scale - hy;
          return 1 - ease(clamp((Math.hypot(x, y) - FACE[0]) / (FACE[1] - FACE[0])));
        });
        s.clearRect(0, 0, g.cols, g.rows);
        const [a, b] = evolution[i].digits;
        // Spaced by their real edges, so a narrow 1 leaves no hole, and centred on him as a pair.
        const [ma, mb] = [s.measureText(a), s.measureText(b)];
        const wa = ma.actualBoundingBoxRight + ma.actualBoundingBoxLeft;
        const wb = mb.actualBoundingBoxRight + mb.actualBoundingBoxLeft;
        const left = g.cx / g.cell - (wa + gap + wb) / 2;
        s.fillText(a, left + ma.actualBoundingBoxLeft, baseline);
        s.fillText(b, left + wa + gap + mb.actualBoundingBoxLeft, baseline);
        // Keep solid cells, and drop any left hanging off a curve on their own.
        const solid = read().alpha.map((v) => (v > 0.55 ? 1 : 0));
        const digits = solid.map((v, c) =>
          v && (solid[c - 1] ?? 0) + (solid[c + 1] ?? 0) + (solid[c - g.cols] ?? 0) + (solid[c + g.cols] ?? 0) > 1 ? 1 : 0,
        );
        return { image, figure, face, digits };
      });

      tiles.size = w / (narrow ? 9 : 20);
      tiles.cols = narrow ? 9 : 20;
      tiles.rows = Math.ceil(full / tiles.size);
      tiles.noise = noise(tiles.cols, tiles.rows);

      if (art.current) {
        const at = art.current.getBoundingClientRect();
        const top = at.top - board.getBoundingClientRect().top;
        const left = at.left - board.getBoundingClientRect().left;
        const k = at.width / ART.width;
        slots = evolution.map(({ box: [x, y, bw, bh] }) => ({ x: left + x * k, y: top + y * k, w: bw * k, h: bh * k }));
      }
      if (!grains.length) grains = images.map(grind);
    };

    /** Cuts a figure into grains, each with a random starting point on today's figure. */
    const grind = (image: HTMLImageElement) => {
      const [cols, rows] = [Math.ceil(image.naturalWidth / GRAIN), Math.ceil(image.naturalHeight / GRAIN)];
      const small = document.createElement("canvas");
      small.width = cols;
      small.height = rows;
      const s = small.getContext("2d", { willReadFrequently: true });
      if (!s) return [];
      s.imageSmoothingQuality = "high";
      s.drawImage(image, 0, 0, image.naturalWidth / GRAIN, image.naturalHeight / GRAIN);
      const { data } = s.getImageData(0, 0, cols, rows);
      const out: Grain[] = [];
      for (let c = 0; c < cols * rows; c++) {
        const alpha = data[c * 4 + 3];
        if (alpha < 4) continue;
        const [x, y] = [(c % cols) * GRAIN, Math.floor(c / cols) * GRAIN];
        out.push({
          x,
          y,
          w: Math.min(GRAIN, image.naturalWidth - x),
          h: Math.min(GRAIN, image.naturalHeight - y),
          solid: alpha > 100,
          light: data[c * 4] > 125,
          sx: 0.28 + Math.random() * 0.36,
          sy: 0.08 + Math.random() * 0.84,
          r: Math.random(),
          r2: Math.random(),
        });
      }
      return out;
    };

    const draw = (from: number, t: number, e: number, o: number, c0: number) => {
      if (!scenes.length) return;
      const to = Math.min(from + 1, LAST);
      const { cell, cols, rows } = g;
      ctx.setTransform(g.dpr, 0, 0, g.dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, g.w, g.h);

      // Him. First half dissolves, the middle swaps owners, the second half resolves.
      const i = t < 0.5 ? from : to;
      // On the way in he is all pixels, arriving in patches, and then he sharpens.
      const arrived = clamp((e - 0.1) / 0.6);
      const level =
        e < 1
          ? mix(1, evolution[0].pixels, clamp((e - 0.68) / 0.32))
          : t < 0.5
            ? mix(evolution[from].pixels, 1, clamp(t / 0.42))
            : mix(1, evolution[to].pixels, clamp((t - 0.58) / 0.42));
      const swap = clamp((t - 0.42) / 0.16);
      if (o > 0) finale(o);
      else if (level < 1) {
        const p = place(i);
        ctx.drawImage(scenes[i].image, p.x, p.y, p.w, p.h);
      }
      const half = (VIEW.width * g.scale) / 2 + cell;
      const x0 = Math.max(0, Math.floor((g.cx - half) / cell));
      const x1 = Math.min(cols, Math.ceil((g.cx + half) / cell));
      const y0 = Math.max(0, Math.floor((g.foot - VIEW.height * g.scale) / cell));
      const size = cell * 0.9;
      // His face still dissolves between scenes, but settles with no pixels on it.
      const rest = evolution[i].pixels;
      const faceLevel = clamp((level - rest) / (1 - rest));
      const { face } = scenes[i];
      for (let y = o > 0 ? rows : y0; y < rows; y++) {
        for (let x = x0; x < x1; x++) {
          const c = y * cols + x;
          if (order[c] >= mix(level, faceLevel, face[c]) && heat[c] <= order[c] * 0.75 + 0.12) continue;
          if (level < 1) ctx.clearRect(x * cell - 0.5, y * cell - 0.5, cell + 1, cell + 1);
          const owner = level === 1 && swap > 0 && swap < 1 ? (order[c] < swap ? to : from) : i;
          const { alpha, luma } = scenes[owner].figure;
          if (alpha[c] < 0.4 || order[c] > arrived) continue;
          ctx.fillStyle = evolution[owner].ink;
          ctx.fillRect(x * cell, y * cell, size, size);
          if (luma[c] > 0.5) {
            ctx.fillStyle = evolution[owner].paper;
            ctx.fillRect(x * cell + size * 0.2, y * cell + size * 0.2, size * 0.6, size * 0.6);
          }
        }
      }

      // His age, painted behind him. Pixels shrink out of one and grow into the next.
      ctx.globalCompositeOperation = "destination-over";
      const digitsIn = clamp(e / 0.7);
      const digitsOut = clamp(o / 0.2);
      const shown = (c: number) =>
        ease(clamp((digitsIn - order[c] * 0.5) / 0.5)) * (1 - ease(clamp((digitsOut - order[c] * 0.5) / 0.5)));
      const paint = (scene: number, grown: (c: number) => number) => {
        const { digits } = scenes[scene];
        ctx.fillStyle = evolution[scene].ink;
        for (let c = 0; c < digits.length; c++) {
          if (!digits[c]) continue;
          const k = grown(c);
          if (k <= 0.02) continue;
          const d = size * k * (1 - heat[c] * 0.35) * shown(c);
          const inset = (size - d) / 2;
          ctx.globalAlpha = DIGIT + heat[c] * (1 - DIGIT);
          ctx.fillRect((c % cols) * cell + inset, Math.floor(c / cols) * cell + inset, d, d);
        }
      };
      if (t < 1) paint(from, (c) => 1 - ease(clamp((t - order[c] * 0.45) / 0.3)));
      if (t > 0) paint(to, (c) => ease(clamp((t - 0.25 - order[c] * 0.45) / 0.3)));
      ctx.globalAlpha = 1;

      // The first colour builds up in tiles, from the bottom of the stage.
      if (c0 < 1) {
        flood(
          evolution[0].paper,
          (x, y) => 0.55 * ((y + 0.5) / tiles.rows) + 0.45 * tiles.noise[y * tiles.cols + x],
          1 - c0,
        );
      }

      // The colour breaks away in tiles, farthest from him first.
      if (o > 0) {
        const [fx, fy] = [g.cx / tiles.size, (g.foot - (VIEW.height * g.scale) / 2) / tiles.size];
        const far = Math.hypot(Math.max(fx, tiles.cols - fx), Math.max(fy, tiles.rows - fy));
        flood(
          evolution[LAST].paper,
          (x, y) => 0.68 * (1 - Math.hypot(x + 0.5 - fx, y + 0.5 - fy) / far) + 0.32 * tiles.noise[y * tiles.cols + x],
          o / 0.36,
        );
      }
    };

    /** Tiles that shrink to uncover the page. Run backwards, they build the colour up. */
    const flood = (colour: string, delay: (x: number, y: number) => number, p: number) => {
      ctx.fillStyle = colour;
      for (let y = 0; y < tiles.rows; y++) {
        for (let x = 0; x < tiles.cols; x++) {
          const scale = 1 - ease(clamp((p - delay(x, y) * 0.68) / 0.32));
          if (scale <= 0) continue;
          // A hair over size, so covered tiles leave no seams.
          const d = tiles.size * scale + (scale === 1 ? 0.6 : 0);
          ctx.fillRect((x + 0.5) * tiles.size - d / 2, (y + 0.5) * tiles.size - d / 2, d, d);
        }
      }
    };

    /** He steps into line, and his younger selves stream out of him, latest first. */
    const finale = (o: number) => {
      if (!slots.length) return;
      const a = place(LAST);
      const b = slots[LAST];
      const m = ease(clamp((o - 0.12) / 0.26));
      const him = { x: mix(a.x, b.x, m), y: mix(a.y, b.y, m), w: mix(a.w, b.w, m), h: mix(a.h, b.h, m) };
      for (let i = 0; i < LAST; i++) {
        const start = birth(i);
        if (o <= start) continue;
        const slot = slots[i];
        const k = slot.w / evolution[i].box[2];
        const { image } = scenes[i];
        const sharp = clamp((o - start - 0.25) / 0.09);
        if (sharp === 1) {
          ctx.drawImage(image, slot.x, slot.y, slot.w, slot.h);
          continue;
        }
        for (const p of grains[i]) {
          const [x, y] = [slot.x + p.x * k, slot.y + p.y * k];
          const [w, h] = [p.w * k, p.h * k];
          if (p.r2 < sharp) {
            ctx.drawImage(image, p.x, p.y, p.w, p.h, x, y, w + 0.4, h + 0.4);
            continue;
          }
          if (!p.solid) continue;
          const u = ease(clamp((o - start - p.r * 0.1) / 0.15));
          if (u === 0) continue;
          const px = mix(him.x + p.sx * him.w, x, u);
          const py = mix(him.y + p.sy * him.h, y, u) - Math.sin(u * Math.PI) * (30 + p.r2 * 110) * (slot.h / 340);
          const d = GRAIN * k * 0.9 * mix(0.55, 1, u);
          ctx.fillStyle = evolution[i].ink;
          ctx.fillRect(px, py, d, d);
          if (p.light) {
            ctx.fillStyle = evolution[i].paper;
            ctx.fillRect(px + d * 0.2, py + d * 0.2, d * 0.6, d * 0.6);
          }
        }
      }
      ctx.drawImage(scenes[LAST].image, him.x, him.y, him.w, him.h);
    };
    /** When a younger self starts to form: 21 first, 12 last. */
    const birth = (i: number) => 0.36 + (LAST - 1 - i) * 0.095;

    const update = (now: number) => {
      raf = 0;
      const rect = root.getBoundingClientRect();
      const vh = unit;
      if (rect.bottom < -vh) return;

      if (hot) {
        const fade = Math.exp(-Math.min(64, now - last) / 420);
        hot = false;
        for (let c = 0; c < heat.length; c++) {
          if (!heat[c]) continue;
          heat[c] = heat[c] < 0.02 ? 0 : heat[c] * fade;
          if (heat[c]) hot = true;
        }
      }
      last = now;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const at = -rect.top / vh;
      const snap = (n: number) => (reduced ? Math.round(n) : n);
      // The colour builds while the section arrives, and he starts forming before it is whole.
      const c0 = snap(clamp((at + 0.92) / 1.04));
      const e = snap(clamp((at + 0.22) / (PART.intro + 0.22)));
      const f = clamp((at - PART.intro) / PART.scenes) * LAST;
      const o = snap(clamp((at - PART.intro - PART.scenes - PART.hold) / PART.outro));
      const from = Math.min(Math.floor(f), LAST - 1);
      // Hold each scene, and move only through the middle of the gap.
      const step = snap(clamp((f - from - 0.25) / 0.5));

      const [a, b] = [rgb(evolution[from].paper), rgb(evolution[from + 1].paper)];
      board.style.backgroundColor =
        o > 0 || c0 < 1 ? page : `rgb(${a.map((v, k) => Math.round(mix(v, b[k], step))).join(" ")})`;
      board.style.setProperty("--grid", String((1 - clamp(o / 0.15)) * clamp((at - 0.12) / 0.2)));

      if (frame.current && scenes.length) {
        // The outline is drawn from its label once he has arrived.
        const drawn = ease(clamp((e - 0.7) / 0.3)) * (1 - ease(clamp(o / 0.1)));
        const [A, B] = [evolution[from].box, evolution[from + 1].box];
        const w = (mix(A[2], B[2], step) + 40) * g.scale;
        const h = (mix(A[3], B[3], step) + 28) * g.scale;
        frame.current.style.width = `${w * drawn}px`;
        frame.current.style.height = `${h * drawn}px`;
        frame.current.style.transform = `translate(${g.cx - w / 2}px, ${g.foot - h + 6}px)`;
        frame.current.style.opacity = drawn > 0.02 ? "1" : "0";
      }
      draw(from, step, e, o, c0);
      setActive(e < 0.45 ? -1 : o > 0.02 ? LAST + 1 : from + (step >= 0.5 ? 1 : 0));
      setFormed(o > birth(0) + 0.22);
      setDone(o >= 1);
      if (hot) schedule();
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    let px = -1;
    let py = -1;
    brush.current = (clientX, clientY) => {
      if (!scenes.length || motionPaused()) return;
      const rect = board.getBoundingClientRect();
      const [x, y] = [(clientX - rect.left) / g.cell, (clientY - rect.top) / g.cell];
      const reach = 8;
      // Fill in between events, so a fast move leaves a stroke and not dots.
      const gap = px < 0 ? 0 : Math.hypot(x - px, y - py);
      const steps = gap > 60 ? 1 : Math.max(1, Math.ceil(gap / 3));
      for (let n = 1; n <= steps; n++) {
        const [bx, by] = steps === 1 ? [x, y] : [mix(px, x, n / steps), mix(py, y, n / steps)];
        for (let r = Math.max(0, Math.floor(by - reach)); r < Math.min(g.rows, by + reach); r++) {
          for (let q = Math.max(0, Math.floor(bx - reach)); q < Math.min(g.cols, bx + reach); q++) {
            const near = 1 - Math.hypot(q + 0.5 - bx, r + 0.5 - by) / reach;
            const c = r * g.cols + q;
            if (near > heat[c]) heat[c] = near;
          }
        }
      }
      px = x;
      py = y;
      if (!hot) last = performance.now();
      hot = true;
      schedule();
    };

    Promise.all([
      document.fonts.load(`600 100px ${getComputedStyle(board).fontFamily}`, "0123456789").catch(() => []),
      ...evolution.map(async ({ image: src }, i) => {
        const image = new Image();
        image.src = src;
        await image.decode();
        images[i] = image;
      }),
    ]).then(
      () => {
        if (gone) return;
        measure();
        schedule();
      },
      () => {
        images = [];
      },
    );

    const resize = new ResizeObserver(() => {
      unit = screen?.offsetHeight || window.innerHeight;
      if (images.filter(Boolean).length <= LAST) return;
      measure();
      // Resizing wipes the canvas, so draw again before the browser paints.
      update(performance.now());
    });
    resize.observe(board);
    window.addEventListener("scroll", schedule, { passive: true });
    schedule();
    return () => {
      gone = true;
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(raf);
    };
  }, []);

  const now = evolution[clamp(active, 0, LAST)];

  return (
    <section ref={section} className="story" aria-label="How I got here" style={{ height: `calc(${SCREENS} * var(--screen) + var(--stage))` }}>
      <span id="story" className="story-start" style={{ top: `calc(${PART.intro} * var(--screen))` }} />
      <div
        ref={stage}
        className="story-stage"
        style={{ backgroundColor: evolution[0].paper, color: now.ink }}
        // Not for touch: there a move is a scroll.
        onPointerMove={(e: PointerEvent) => e.pointerType !== "touch" && brush.current(e.clientX, e.clientY)}
      >
        <canvas ref={canvas} aria-hidden="true" />
        <div
          ref={frame}
          className="story-frame"
          aria-hidden="true"
          style={{ "--ink-now": now.ink, "--paper-now": now.paper } as CSSProperties}
        >
          <span>{now.year}</span>
        </div>
        <div className="story-text">
          {evolution.map((s, i) => (
            <div key={s.when} data-on={active === i} data-past={i < active}>
              <h2 className="display">{s.title}</h2>
              <p className="lead">{s.body}</p>
            </div>
          ))}
        </div>
        <div className="finale" data-live={done}>
          <h2 data-on={formed}>Same kid. More to carry.</h2>
          <Evolution art={art} done={done} />
        </div>
      </div>
    </section>
  );
}
