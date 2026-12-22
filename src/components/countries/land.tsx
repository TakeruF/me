"use client";

import { useEffect, useRef, useState } from "react";
import { LANDS, type Burst, type Part } from "./lands";
import type { Lang } from "./words";
import styles from "./country-menu.module.css";

const smooth = (a: number, b: number, v: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
/** Up from a standstill: gathers speed gently, then settles without a bounce. */
const glide = (t: number) => (t <= 0 ? 0 : 1 - (1 + t * 7.5) * Math.exp(-t * 7.5));
/** It plays this long, then the menu is plain again; `AWAY` is how long it takes to go. */
const STAY = 1.8, AWAY = .56;
/** It waits this long, while the list of languages shuts. */
const WAIT = .1;

/** A steady scatter: the same number always gives the same place, so every play is alike. */
const chance = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const WIDE = 232, TALL = 124;
/** The canvas wiped and ready to draw on in the menu's own px. */
function clean(node: HTMLElement) {
  const canvas = node as HTMLCanvasElement, pen = canvas.getContext("2d"); if (!pen) return null;
  // The card's own nudge changes its size by a hair; only a real change of size is worth a new canvas.
  const w = Math.round(WIDE * Math.max(1, Math.min(8, canvas.getBoundingClientRect().width / WIDE * devicePixelRatio)));
  if (Math.abs(canvas.width / w - 1) > .08) { canvas.width = w; canvas.height = Math.round(w * TALL / WIDE); }
  const sharp = canvas.width / WIDE;
  pen.setTransform(1, 0, 0, 1, 0, 0); pen.clearRect(0, 0, canvas.width, canvas.height); pen.setTransform(sharp, 0, 0, sharp, 0, 0); pen.imageSmoothingQuality = "high";
  return pen;
}
/** The same with the picture that belongs to it, once that has come. */
function paper(node: HTMLElement) {
  const sheet = node.previousElementSibling as HTMLImageElement, pen = sheet.complete && sheet.naturalWidth ? clean(node) : null;
  return pen && { pen, sheet };
}

/** The Burj on the menu: its middle, and the part of the menu its walls take up. */
const BURJ = { x: 203, left: 179, top: 6, wide: 48, high: 118 };
let lampField: { pen: CanvasRenderingContext2D; image: ImageData } | null = null;
/** Each lamp of the Burj at `t` seconds of the show, one dot of a small picture that is then laid over the tower through
    its lamps: they come on from the ground up, waves of light climb them, and single ones flash white like a glitter. */
function lamps(pen: CanvasRenderingContext2D, sheet: HTMLImageElement, t: number) {
  if (t <= 0) return;
  const { x: middle, left, top, wide, high } = BURJ;
  if (!lampField) { const small = document.createElement("canvas"); small.width = wide; small.height = high; const ink = small.getContext("2d"); if (!ink) return; lampField = { pen: ink, image: ink.createImageData(wide, high) }; }
  const { data } = lampField.image, front = smooth(0, .6, t) * 1.15;
  for (let i = 0; i < wide * high; i++) {
    const x = i % wide, h = 1 - Math.floor(i / wide) / high, seed = chance(i, 1);
    const wave = (.5 + .5 * Math.sin((h * 1.7 - t * 1.25) * Math.PI * 2)) ** 5, turn = (.5 + .5 * Math.sin((h * 2.6 + x / wide * 1.3 - t * .9) * Math.PI * 2)) ** 8;
    const beat = (t * (1.1 + chance(i, 2) * 1.7) + seed) % 1, flash = beat < .34 ? Math.sin(beat / .34 * Math.PI) ** 2 : 0, bright = Math.min(1, wave * .85 + flash);
    data[i * 4] = 255; data[i * 4 + 1] = 196 + 52 * bright; data[i * 4 + 2] = 104 + 126 * bright; data[i * 4 + 3] = 255 * smooth(0, .1, front - h) * Math.min(1, .2 + wave * .95 + turn * .45 + flash);
  }
  lampField.pen.putImageData(lampField.image, 0, 0);
  pen.imageSmoothingEnabled = false; pen.drawImage(lampField.pen.canvas, left, top, wide, high); pen.imageSmoothingEnabled = true;
  pen.globalCompositeOperation = "destination-in"; pen.drawImage(sheet, 0, 0, WIDE, TALL); pen.globalCompositeOperation = "source-over";
  // A few catch the eye: a soft gold bloom and a thin star.
  for (let i = 0; i < 9; i++) {
    const own = t * 2.1 + i / 9, round = Math.floor(own), u = own - round, h = .06 + chance(i, round + 21) * .86; if (h > front - .1) continue;
    const x = middle + (chance(i, round + 41) - .5) * 2 * ((1 - h) * 10 + .6), y = top + (1 - h) * high, shine = Math.sin(u * Math.PI) ** 2, r = 2.2 + chance(i, round + 61) * 2.2, bloom = pen.createRadialGradient(x, y, 0, x, y, r);
    bloom.addColorStop(0, "rgb(255 244 214)"); bloom.addColorStop(.25, "rgb(255 214 130 / .6)"); bloom.addColorStop(1, "rgb(255 190 80 / 0)");
    pen.globalAlpha = shine; pen.fillStyle = bloom; pen.fillRect(x - r, y - r, r * 2, r * 2);
    pen.strokeStyle = "#fffaf0"; pen.lineWidth = .28; pen.beginPath(); pen.moveTo(x - r * .9 * shine, y); pen.lineTo(x + r * .9 * shine, y); pen.moveTo(x, y - r * 1.2 * shine); pen.lineTo(x, y + r * 1.2 * shine); pen.stroke();
  }
  pen.globalAlpha = 1;
}
/** The Burj's edges and rings: warm light that climbs them once and stays, with brighter runs of white going up it. */
function lines(pen: CanvasRenderingContext2D, sheet: HTMLImageElement, t: number) {
  if (t <= 0) return;
  const front = TALL - smooth(0, .6, t) * (TALL + 24), glow = pen.createLinearGradient(0, front, 0, front + 22);
  glow.addColorStop(0, "rgb(255 236 190 / 0)"); glow.addColorStop(.35, "rgb(255 246 224)"); glow.addColorStop(1, "rgb(255 205 120 / .62)");
  pen.fillStyle = glow; pen.fillRect(0, front, WIDE, TALL - front + 1);
  for (let i = 0; i < 2; i++) { const y = TALL + 24 - (((t - .55) * 130 + i * 86) % 172), run = pen.createLinearGradient(0, y - 5, 0, y + 24); if (t < .55 || y < front) continue; run.addColorStop(0, "rgb(255 250 236 / 0)"); run.addColorStop(.2, "rgb(255 250 236)"); run.addColorStop(1, "rgb(255 250 236 / 0)"); pen.fillStyle = run; pen.fillRect(0, y - 5, WIDE, 29); }
  pen.globalCompositeOperation = "destination-in"; pen.drawImage(sheet, 0, 0, WIDE, TALL); pen.globalCompositeOperation = "source-over";
}
/** The smoke `t` seconds into the planes' crossing. Each puff stays where its plane let it out: thin, dense and drawn out at
    first by the jet's speed, then slowing into a round billow that swells, turns, is stirred by the air and thins. */
function trail(pen: CanvasRenderingContext2D, sheet: HTMLImageElement, part: Extract<Part, { kind: "smoke" }>, t: number, out: number) {
  const side = sheet.naturalHeight, speed = (part.to - part.from) / part.takes, STEP = 2.1, each = part.frames / 3;
  // From the outer lanes in, so the white middle lies over the edges of the blue and the red.
  for (const [n, plane] of [...part.planes.entries()].sort((a, b) => Math.abs(b[0] - 3) - Math.abs(a[0] - 3))) {
    for (let j = 0; j < 120; j++) {
      const at = -10 + (j + chance(j, n + 40) * .7) * STEP, age = t - (at - plane.x - part.from) / speed; if (age <= 0) continue;
      const own = chance(j, n + 50), swell = 1 - Math.exp(-age * 1.9), size = 1.4 + swell * (4.6 + own * 3.4), long = 1 + 1.9 * Math.exp(-age * 9);
      // The planes' wake rolls the trail into waves, slow large ones and quick small ones, wider the older it is.
      const stir = Math.min(1, age * 1.15) ** 1.4, wave = Math.sin(at * .085 + n * 1.7 + t * .8) * 1.5 + Math.sin(at * .23 + n * 2.9 - t * 1.6) * .8 + (chance(j, n + 60) - .5) * 2.2;
      const x = at + 5.5 * (1 - Math.exp(-age * 7)) + age * 2.5 + (chance(j, n + 70) - .5) * stir * 3, y = plane.y + wave * stir - age * age * .5 - out * 5;
      pen.globalAlpha = smooth(0, .03, age) * (.95 - .72 * smooth(.1, 1.6, age)) * (plane.colour === 1 ? .8 : 1) * (1 - out);
      pen.save(); pen.translate(x, y); pen.scale(long, 1); pen.rotate(own * 6.28 + (chance(j, n + 80) - .5) * age * 1.6);
      pen.drawImage(sheet, (plane.colour * each + Math.floor(chance(j, n + 90) * each)) * side, 0, side, side, -size / 2, -size / 2, size, size); pen.restore();
    }
  }
  pen.globalAlpha = 1;
}
/** One firework: a spark climbs, then a ball of stars opens, seen in the round: each star runs out fast, is held by the air,
    hangs and falls, drawing a thin tail that burns away behind it. */
function burst(pen: CanvasRenderingContext2D, { x, y, r, colour }: Burst, t: number, n: number) {
  const UP = .2, LIFE = 1.05; if (t <= 0 || t >= UP + LIFE) return;
  pen.strokeStyle = pen.fillStyle = colour; pen.lineCap = "round";
  if (t < UP) { const u = t / UP, at = y + 34 * (1 - u) ** 2; for (let i = 0; i < 5; i++) { pen.globalAlpha = u * (1 - i / 5); pen.lineWidth = .7 - i * .1; pen.beginPath(); pen.moveTo(x, at + i * 2.4 * (1.2 - u)); pen.lineTo(x, at + (i + 1) * 2.4 * (1.2 - u)); pen.stroke(); } pen.globalAlpha = 1; return; }
  const u = (t - UP) / LIFE, reach = (v: number) => 1 - Math.exp(-4.6 * Math.max(0, v)), drop = (v: number) => r * .42 * Math.max(0, v) ** 2;
  // The flash as it opens.
  if (u < .16) { const flash = pen.createRadialGradient(x, y, 0, x, y, r * .5); flash.addColorStop(0, colour); flash.addColorStop(1, "rgb(255 255 255 / 0)"); pen.globalAlpha = .5 * (1 - u / .16); pen.fillStyle = flash; pen.fillRect(x - r, y - r, r * 2, r * 2); pen.fillStyle = colour; }
  for (let i = 0; i < 84; i++) {
    const up = 1 - 2 * (i + .5) / 84, round = Math.sqrt(1 - up * up), a = i * 2.39996 + n, own = .84 + chance(i, n + 3) * .2, dx = Math.cos(a) * round * r * own, dy = up * r * own, life = u / (.72 + chance(i, n + 5) * .28);
    if (life >= 1) continue;
    const near = .5 + (Math.sin(a) * round + 1) * .25, fade = (1 - smooth(.5, 1, life)) * near, spark = life > .4 ? Math.max(0, Math.sin(t * (13 + chance(i, 8) * 9) + i * 1.9)) ** 2 * smooth(.4, .55, life) * (1 - smooth(.8, 1, life)) : 0;
    // The tail in three pieces, thinner and fainter towards the middle.
    for (let k = 0; k < 3; k++) { const p = u - k * .035, q = p - .035; if (q < -.01) break; pen.globalAlpha = fade * (1 - k * .32); pen.lineWidth = (.62 - k * .15) * near; pen.beginPath(); pen.moveTo(x + dx * reach(p), y + dy * reach(p) + drop(p)); pen.lineTo(x + dx * reach(q), y + dy * reach(q) + drop(q)); pen.stroke(); }
    if (spark > .02) { pen.globalAlpha = spark; pen.beginPath(); pen.arc(x + dx * reach(u), y + dy * reach(u) + drop(u), .42, 0, 7); pen.fill(); }
  }
  pen.globalAlpha = 1;
}

/** Shows a strip from the left up to where it has come, and lets go of it from the left too, both ends soft. */
function run(node: HTMLElement, t: number, leaving: number) {
  const head = smooth(0, .8, t) * 135, tail = leaving < 0 ? -35 : smooth(0, .54, leaving) * 135 - 35;
  const mask = head >= 135 && leaving < 0 ? "none" : `linear-gradient(90deg, transparent ${tail.toFixed(2)}%, #000 ${(tail + 35).toFixed(2)}%, #000 ${(Math.max(tail + 35, head - 35)).toFixed(2)}%, transparent ${Math.max(tail + 35, head).toFixed(2)}%)`;
  node.style.maskImage = mask; node.style.setProperty("-webkit-mask-image", mask);
}

/** Draws one country at a moment: `since` seconds after it was called, `leaving` seconds after it began to go (or -1). */
function pose(parts: Part[], nodes: (HTMLElement | null)[], since: number, leaving: number) {
  parts.forEach((part, i) => {
    const node = nodes[i]; if (!node) return;
    // The last to come is the first to go.
    const t = since - part.late, out = leaving < 0 ? 0 : Math.pow(smooth(0, .44, leaving - Math.max(0, .16 - part.late) * .7), 1.2);
    if (part.kind === "rise" || part.kind === "spin") {
      const down = (1 - glide(t)) * 104 + out * 104;
      node.style.opacity = String(smooth(0, .4, t));
      if (part.kind === "rise") node.style.transform = `translateY(${down.toFixed(3)}%)`;
      else { node.style.transformOrigin = `${part.x}px ${part.y}px`; node.style.transform = `translateY(${(down * 1.24).toFixed(3)}px) rotate(${(since * part.speed).toFixed(2)}deg)`; }
    } else if (part.kind === "lay") {
      run(node, t, leaving);
    } else if (part.kind === "float") {
      const y = (1 - smooth(0, 1, t)) * 24 - since * 1.6 - out * 14, x = Math.sin(since * .9 + part.sway * 2) * 1.6;
      node.style.transform = `translate(${x.toFixed(3)}px, ${y.toFixed(3)}px)`; node.style.opacity = String(smooth(0, .55, t) * (1 - out));
    } else if (part.kind === "fall") {
      node.style.transform = `translate(${(-Math.max(0, t) * part.x + Math.sin(since * 3) * 1.5).toFixed(3)}px, ${(Math.max(0, t) * part.y).toFixed(3)}px)`; node.style.opacity = String(smooth(0, .3, t) * (1 - out));
    } else if (part.kind === "cross") {
      const u = Math.max(0, t) / part.takes;
      node.style.transform = `translate(${(part.from + (part.to - part.from) * u).toFixed(3)}px, ${(Math.sin(since * 5) * part.bob - (part.climb ?? 0) * u + (part.climb ? out * 130 + (1 - glide(t)) * 130 : 0)).toFixed(3)}px)`;
      node.style.opacity = String(smooth(0, .35, t));
      node.style.clipPath = part.climb ? "" : `inset(0 0 ${(out * 100).toFixed(1)}% 0)`;
    } else if (part.kind === "birds") {
      const page = paper(node); if (!page) return;
      const { pen, sheet } = page, side = sheet.naturalWidth / part.frames;
      for (const bird of part.flock) {
        const u = (since - bird.late) / bird.takes; if (u <= 0 || u >= 1) continue;
        const f = Math.floor(((u * bird.takes * bird.beat + bird.late * 7) % 1) * part.frames);
        const x = bird.from[0] + (bird.to[0] - bird.from[0]) * u, y = bird.from[1] + (bird.to[1] - bird.from[1]) * u - Math.sin(u * Math.PI) * bird.lift;
        pen.globalAlpha = 1 - out; pen.drawImage(sheet, f * side, 0, side, side, x - bird.size / 2, y - bird.size / 2 - out * 20, bird.size, bird.size);
      }
    } else if (part.kind === "petals") {
      const page = paper(node); if (!page || t <= 0) return;
      const { pen, sheet } = page, side = sheet.naturalWidth / part.frames;
      for (let n = 0; n < part.count; n++) {
        // Near ones are larger and faster. All come from the upper right, swinging as they fall, some already on their way.
        const near = chance(n, 1), size = 3.2 + near * near * 5.2, fall = 30 + near * 42, drift = 20 + near * 30, begin = chance(n, 2) * 1.1 - .35, own = t - Math.max(0, begin); if (own <= 0) continue;
        const x = chance(n, 3) * (WIDE + 60) - drift * own + Math.sin(own * (2.6 + chance(n, 4) * 2) + n) * (2 + near * 3), y = -8 + Math.max(0, -begin) * 210 * chance(n, 5) + fall * own * (1 + own * .12) + Math.cos(own * 3.4 + n) * 1.6;
        const f = Math.floor(((own * (.7 + chance(n, 6) * .9) + chance(n, 7)) % 1) * part.frames);
        pen.save(); pen.globalAlpha = smooth(0, .4, own) * (1 - out); pen.translate(x, y); pen.rotate(chance(n, 8) * 6.28 + own * (chance(n, 9) - .5) * 3); pen.drawImage(sheet, f * side, 0, side, side, -size / 2, -size / 2, size, size); pen.restore();
      }
    } else if (part.kind === "lights") {
      const page = paper(node); if (!page) return;
      node.style.transform = `translateY(${((1 - glide(t)) * 104 + out * 104).toFixed(3)}%)`; node.style.opacity = String(1 - out);
      (part.show === "lamps" ? lamps : lines)(page.pen, page.sheet, t - .3);
    } else if (part.kind === "smoke") {
      const page = paper(node); if (page && t > 0) trail(page.pen, page.sheet, part, t, out);
    } else if (part.kind === "fireworks") {
      const pen = clean(node); if (!pen) return;
      node.style.opacity = String(1 - out); part.bursts.forEach((one, n) => burst(pen, one, t - one.late, n));
    } else {
      const canvas = node as HTMLCanvasElement, sheet = canvas.previousElementSibling as HTMLImageElement, pen = canvas.getContext("2d");
      if (!pen || !sheet.complete || !sheet.naturalWidth) return;
      const w = sheet.naturalWidth, h = sheet.naturalHeight / part.frames, f = (Math.max(0, since) * 9) % part.frames, a = Math.floor(f), b = (a + 1) % part.frames;
      if (canvas.width !== w) { canvas.width = w; canvas.height = h; }
      pen.globalAlpha = 1; pen.globalCompositeOperation = "copy"; pen.drawImage(sheet, 0, a * h, w, h, 0, 0, w, h);
      pen.globalCompositeOperation = "source-over"; pen.globalAlpha = f - a; pen.drawImage(sheet, 0, b * h, w, h, 0, 0, w, h);
      // It runs in from the left and runs out the same way.
      run(canvas.parentElement!, t, leaving);
    }
  });
}

// Keep the cab on its original path. Only the trailing end grows, by enough
// whole coaches to cover the left edge even during the exit animation.
function train(part: Extract<Part, { kind: "cross" }>, coachWidth: number) {
  const end = part.from + (part.to - part.from) * (STAY + AWAY - part.late) / part.takes;
  const count = Math.ceil(end / coachWidth);
  // eslint-disable-next-line @next/next/no-img-element
  const sprite = <img src={part.src} width={WIDE} height={TALL} alt="" />;
  return (
    <span key={part.src} data-part className={styles.train} style={{ left: -count * coachWidth }}>
      {Array.from({ length: count }, (_, i) => (
        <span key={i} style={{ width: coachWidth }}>{sprite}</span>
      ))}
      {sprite}
    </span>
  );
}

/**
 * The country behind the menu's rows. The menu is plain until the language changes; then the new one's country stands up
 * from behind the divider, lives there two seconds and sinks back. A country's pictures are asked for when its name is
 * pointed at (`soon`), and nothing is drawn while none is up. `eager` asks for those at once; `stay` keeps the
 * first one up (for stills).
 */
export function Land({ lang, turn, soon, eager, stay = false, onReady }: { lang: Lang; turn: number; soon: Lang | null; eager?: readonly Lang[]; stay?: boolean; onReady?: () => void }) {
  const [held, setHeld] = useState<readonly Lang[]>(eager ?? (stay ? [lang] : []));
  const missing = [soon, turn ? lang : null].find(code => code && !held.includes(code));
  if (missing) setHeld([...held, missing]);
  const stage = useRef<HTMLDivElement>(null), play = useRef<(code: Lang) => void>(null), first = useRef(lang);

  // The country under the pointer in the list is laid out unseen, so its pictures are already on the graphics card when
  // it is chosen; brought in only then, they cost the first frames of the change.
  useEffect(() => {
    const land = Array.from(stage.current!.children, node => node as HTMLElement).find(node => node.dataset.land === soon);
    if (!land || land.style.visibility === "visible") return;
    for (const part of land.querySelectorAll<HTMLElement>("img, canvas, span")) for (const key of ["transform", "opacity", "clip-path", "mask-image", "-webkit-mask-image"]) part.style.removeProperty(key);
    land.style.visibility = "visible"; land.style.opacity = ".001";
    return () => { if (land.style.opacity) { land.style.opacity = ""; land.style.visibility = "hidden"; } };
  }, [soon]);

  useEffect(() => {
    const root = stage.current!; let wanted: Lang | null = null, shown: Lang | null = null, nodes: HTMLElement[] = [], since = 0, leaving = -1, last = 0, frame = 0, live = true;
    // Every picture of a country is decoded before any of it moves, so none arrives late.
    const decoded = (from: Element) => Promise.all(Array.from(from.querySelectorAll("img"), img => img.decode().catch(() => {})));
    const landOf = (code: Lang) => root.querySelector<HTMLElement>(`[data-land="${code}"]`);
    const show = (code: Lang | null) => {
      shown = code; leaving = -1;
      for (const land of root.children) { const { style, dataset } = land as HTMLElement; if (dataset.land === code) { style.visibility = "visible"; style.opacity = ""; } else if (!style.opacity) style.visibility = "hidden"; }
      nodes = code ? Array.from(landOf(code)!.querySelectorAll<HTMLElement>("[data-part]")) : [];
    };
    const draw = (time: number) => {
      const passed = Math.min(.05, (time - (last || time)) / 1000); last = time; since += passed;
      if (leaving < 0 && !stay && since > STAY) leaving = 0;
      // Sent off early by another language, it goes twice as fast and the next one follows.
      if (leaving >= 0 && (leaving += shown === wanted ? passed : passed * 2) > AWAY) { const gone = shown; show(null); if (wanted && wanted !== gone) call(wanted); return; }
      pose(LANDS[shown!], nodes, since, leaving);
      frame = requestAnimationFrame(draw);
    };
    const call = async (code: Lang, from = -WAIT) => {
      const land = landOf(code), asked = performance.now(); if (!land) return;
      await decoded(land);
      // Another was chosen meanwhile, or it took so long to load that its moment has passed.
      if (!live || shown || wanted !== code || performance.now() - asked > 2500) return;
      show(code); since = from; last = 0;
      // Decoding can finish between frames. Place the train offstage before
      // the browser can paint its untransformed sprite.
      pose(LANDS[code], nodes, since, leaving);
      frame = requestAnimationFrame(draw);
    };
    play.current = code => {
      wanted = code;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (!shown) call(code); else if (shown !== code && leaving < 0) leaving = 0;
    };
    if (stay) { wanted = first.current; call(wanted, 1.2); }
    return () => { live = false; cancelAnimationFrame(frame); };
  }, [stay]);
  useEffect(() => { if (turn) play.current?.(lang); }, [lang, turn]);
  useEffect(() => {
    let live = true;
    if (onReady) Promise.all(Array.from(stage.current!.querySelectorAll("img"), img => img.decode().catch(() => {}))).then(() => { if (live) onReady(); });
    return () => { live = false; };
  }, [onReady]);
  return (
    <div ref={stage} className={styles.land} aria-hidden="true">
      {held.map(code => (
        <div key={code} data-land={code} style={{ visibility: "hidden" }}>
          {LANDS[code].map(part => part.kind === "fireworks"
            ? <span key={part.kind} className={styles.run}><canvas data-part /></span>
            : part.kind === "cross" && part.coachWidth
            ? train(part, part.coachWidth)
            : part.kind === "birds" || part.kind === "petals" || part.kind === "lights" || part.kind === "smoke"
            // eslint-disable-next-line @next/next/no-img-element
            ? <span key={part.src} className={styles.run}><img src={part.src} alt="" /><canvas data-part /></span>
            : part.kind === "sea"
            // eslint-disable-next-line @next/next/no-img-element
            ? <span key={part.src} className={styles.sea}><img src={part.src} alt="" /><canvas data-part style={{ height: part.high }} /></span>
            // eslint-disable-next-line @next/next/no-img-element
            : <img key={part.src} src={part.src} alt="" data-part />)}
        </div>
      ))}
    </div>
  );
}
