import type { Lang } from "./words";

/**
 * The countries, each a stack of pictures rendered in Blender (scripts/countries/blender) that share one frame: the
 * menu's 232 px wide, its lower edge on the divider. Back to front. How a part comes and lives:
 *   rise   stands up from behind the divider
 *   lay    is drawn along the divider from the left, and off it the same way
 *   spin   stands up the same way, turning about (x, y), at `speed` degrees a second
 *   float  drifts up into place and goes on rising slowly
 *   fall   drifts down and to the left, x and y px a second
 *   cross  goes along the line, from `from` to `to` px off its drawn place in `takes` seconds, `climb` px higher at the end
 *   birds  fly (or ride) across, each on its own way: one row of `frames` square moments of a wing beat or a turn of the
 *          pedals, drawn once for each
 *   petals come down all over the menu, `count` of them: one row of `frames` square moments of a tumble
 *   sea    runs in from the left: a run of frames that closes on itself (one tall picture, `frames` high), `high` px tall
 *   lights a light show on the Burj, over its own picture and rising with it: `lamps` glitter on its walls, `lines` of
 *          light run up its edges
 *   smoke  hangs in the air where planes let it out: `planes` cross as `cross` does, each from its own nozzle; the picture
 *          is `frames` puffs in a row, a third of them blue, a third white, a third red
 *   fireworks burst behind it all, each at (x, y), `r` px wide from its middle
 */
export type Part = { kind: "fireworks"; late: number; bursts: Burst[] } | ({ src: string; late: number } & (
  | { kind: "rise" }
  | { kind: "lay" }
  | { kind: "spin"; x: number; y: number; speed: number }
  | { kind: "float"; sway: number }
  | { kind: "fall"; x: number; y: number }
  | { kind: "cross"; from: number; to: number; takes: number; bob: number; climb?: number; coachWidth?: number }
  | { kind: "birds"; frames: number; flock: Bird[] }
  | { kind: "petals"; frames: number; count: number }
  | { kind: "sea"; frames: number; high: number }
  | { kind: "lights"; show: "lamps" | "lines" }
  | { kind: "smoke"; frames: number; from: number; to: number; takes: number; planes: { x: number; y: number; colour: 0 | 1 | 2 }[] }
));
export type Burst = { x: number; y: number; r: number; late: number; colour: string };
/** From and to are px in the menu; `size` the px of its square, `beat` wing beats a second, `lift` how far its way bows upwards. */
export type Bird = { from: [number, number]; to: [number, number]; late: number; takes: number; size: number; beat: number; lift: number };
const at = (lang: Lang, name: string) => `/media/countries/${lang}/${name}.webp`;

// Measure the nose and the repeating window section from the left edge of
// each sprite in the 232px scene. Both trains enter 3px offstage at the same speed.
function railway(src: string, { nose, coachWidth }: { nose: number; coachWidth: number }): Part[] {
  const from = -nose - 3;
  return [
    { src: at("ja", "track"), kind: "lay", late: 0 },
    { src, kind: "cross", late: .05, from, to: from + 230, takes: 1.95, bob: 0, coachWidth },
  ];
}

export const LANDS: Record<Lang, Part[]> = {
  en: [
    { src: at("en", "towers"), kind: "rise", late: 0 },
    { src: at("en", "street"), kind: "rise", late: .08 },
    { src: at("en", "liberty"), kind: "rise", late: .14 },
    { src: at("en", "road"), kind: "lay", late: 0 },
    { src: at("en", "cab2"), kind: "cross", late: .1, from: 122, to: -96, takes: 1.9, bob: .15 },
    { src: at("en", "cab1"), kind: "cross", late: 0, from: -134, to: 92, takes: 1.95, bob: .15 },
    { src: at("en", "pigeon"), kind: "birds", late: 0, frames: 16, flock: [
      { from: [-14, 40], to: [190, 26], late: .1, takes: 1.8, size: 13, beat: 4.2, lift: 10 },
      { from: [-24, 48], to: [182, 32], late: .14, takes: 1.8, size: 12, beat: 4.6, lift: 11 },
      { from: [-20, 28], to: [186, 16], late: .2, takes: 1.8, size: 11, beat: 4.4, lift: 9 },
      { from: [-36, 38], to: [172, 24], late: .16, takes: 1.8, size: 12, beat: 4.1, lift: 12 },
      { from: [-40, 56], to: [168, 42], late: .22, takes: 1.8, size: 10, beat: 4.8, lift: 10 },
    ] },
  ],
  zh: [
    { src: at("zh", "lantern2"), kind: "float", late: .24, sway: 1.3 },
    { src: at("zh", "hills"), kind: "rise", late: 0 },
    { src: at("zh", "temple"), kind: "rise", late: .07 },
    { src: at("zh", "front"), kind: "rise", late: .13 },
    ...railway(at("zh", "cr400af"), { nose: 187, coachWidth: 61 }),
    { src: at("zh", "lantern1"), kind: "float", late: .2, sway: 2.4 },
    { src: at("zh", "lantern3"), kind: "float", late: .16, sway: .7 },
    { src: at("zh", "lantern0"), kind: "float", late: .12, sway: 0 },
  ],
  ja: [
    { src: at("ja", "fuji"), kind: "rise", late: 0 },
    { src: at("ja", "trees"), kind: "rise", late: .06 },
    { src: at("ja", "pagoda"), kind: "rise", late: .1 },
    { src: at("ja", "torii"), kind: "rise", late: .15 },
    { src: at("ja", "sakura"), kind: "rise", late: .18 },
    ...railway(at("ja", "n700s"), { nose: 117, coachWidth: 57 }),
    { src: at("ja", "petal"), kind: "petals", late: .1, frames: 24, count: 46 },
  ],
  ko: [
    { src: at("ko", "namsan"), kind: "rise", late: 0 },
    { src: at("ko", "gate"), kind: "rise", late: .1 },
    { src: at("ko", "leaf"), kind: "petals", late: .1, frames: 24, count: 30 },
  ],
};
