import { useEffect, useRef } from "react";
import styles from "./snowfall.module.css";

// Launch time, horizontal position, burst altitude and radius in viewport units.
const shells = [
  [0, .31, .35, .44],
  [.65, .7, .32, .42],
  [1.65, .48, .46, .56],
  [2.55, .21, .29, .27],
  [2.85, .79, .36, .29],
  [3.25, .5, .42, .64],
] as const;

export function Fireworks() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext("2d");
    if (!context) return;
    const c = context;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const colors = ["#ff5572", "#499aff", "#ffbb35"];
    const start = performance.now();
    let frame: number;

    function draw(time: number) {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const scale = Math.min(window.devicePixelRatio, 2);
      if (canvas.width !== Math.round(width * scale) || canvas.height !== Math.round(height * scale)) {
        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
        c.setTransform(scale, 0, 0, scale, 0, 0);
      }
      c.clearRect(0, 0, width, height);
      const elapsed = motion.matches ? 4.5 : (time - start) / 1000;
      const size = Math.min(width, height);
      c.lineCap = "round";
      shells.forEach(([delay, x, y, radius], index) => {
        const age = elapsed - delay - .7;
        if (age < -.7 || age > 2) return;
        const cx = width * x;
        const cy = height * y;
        c.globalAlpha = 1;
        c.strokeStyle = colors[index % colors.length];
        if (age < 0) {
          const head = cy + (height - cy) * (age / .7) ** 2;
          c.lineWidth = 3;
          c.beginPath();
          c.moveTo(cx, head);
          c.lineTo(cx, head + 42 * -age);
          c.stroke();
          return;
        }

        // Drag slows the radial expansion while gravity bends each trail down.
        const reach = size * radius;
        const color = colors[index % colors.length];
        const glow = c.createRadialGradient(cx, cy, 0, cx, cy, reach);
        glow.addColorStop(0, color + "66");
        glow.addColorStop(1, color + "00");
        c.globalAlpha = Math.exp(-age * 2);
        c.fillStyle = glow;
        c.fillRect(cx - reach, cy - reach, reach * 2, reach * 2);
        for (let i = 0; i < 144; i++) {
          const angle = i * 2.39996;
          const speed = reach * (.42 + .58 * Math.sqrt(i / 144));
          const dx = Math.cos(angle) * speed;
          const dy = Math.sin(angle) * speed;
          c.globalAlpha = Math.max(0, 1 - (age / (1.55 + (i % 7) * .075)) ** 2);
          c.strokeStyle = i % 4 ? color : "#ffdf84";
          const weight = Math.max(1.6, size / 320);
          c.beginPath();
          for (let step = 0; step <= 4; step++) {
            const t = Math.max(0, age - .042 * (4 - step));
            const distance = 1 - Math.exp(-2.6 * t);
            c.lineTo(cx + dx * distance, cy + dy * distance + reach * .21 * t * t);
          }
          const opacity = c.globalAlpha;
          c.lineWidth = weight * 3;
          c.globalAlpha = opacity * .17;
          c.stroke();
          c.lineWidth = weight;
          c.globalAlpha = opacity;
          c.stroke();
        }
      });
      if (!motion.matches && elapsed < 6) frame = requestAnimationFrame(draw);
    }

    function restart() {
      cancelAnimationFrame(frame);
      draw(performance.now());
    }
    restart();
    motion.addEventListener("change", restart);
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", restart);
    };
  }, []);

  return <canvas className={styles.fireworks} ref={ref} aria-hidden="true" />;
}
