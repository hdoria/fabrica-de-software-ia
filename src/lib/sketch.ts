// Build-time hand-drawn shapes. Rough.js runs in Node during `astro build`,
// so every diagram ships as plain SVG paths: no drawing code in the browser.
import rough from 'roughjs';
import type { Options } from 'roughjs/bin/core';

export const ink = 'var(--ink)';

// Palette roles (tokens live in global.css). Each name is a CSS variable.
export type Hue = 'indigo' | 'sage' | 'coral' | 'amber' | 'sky' | 'crimson' | 'stone';
export const hue = (h: Hue) => `var(--${h})`;

export interface Mark {
  d: string;
  stroke: string;
  sw: number;
  fill?: string;
  kind: 'line' | 'fill';
  dashed?: boolean;
}

export interface Label {
  x: number;
  y: number;
  text: string;
  size?: number;
  weight?: number;
  anchor?: 'start' | 'middle' | 'end';
  tone?: 'ink' | 'soft';
  mono?: boolean;
  /** No paper halo: use when a line is drawn over the text on purpose. */
  plain?: boolean;
}

const generator = rough.generator();

const base = (seed: number, extra: Options = {}): Options => ({
  roughness: 1.3,
  bowing: 1.1,
  stroke: ink,
  strokeWidth: 1.8,
  seed,
  fillStyle: 'hachure',
  hachureAngle: -41,
  hachureGap: 6,
  fillWeight: 1.6,
  ...extra,
});

/** Collects marks and labels for one diagram. Seeds are derived from a counter so output is stable. */
export class Sketch {
  marks: Mark[] = [];
  labels: Label[] = [];
  private n: number;

  constructor(seed = 1) {
    this.n = seed * 101;
  }

  private seed() {
    this.n += 7;
    return this.n;
  }

  private push(drawable: ReturnType<typeof generator.rectangle>, dashed = false) {
    for (const p of generator.toPaths(drawable)) {
      const isFill = p.stroke !== ink;
      this.marks.push({
        d: p.d,
        stroke: p.stroke,
        sw: p.strokeWidth,
        fill: p.fill && p.fill !== 'none' ? p.fill : undefined,
        kind: isFill ? 'fill' : 'line',
        dashed,
      });
    }
  }

  /** Hachure-filled strip that sits right and below a box, like a drawn shadow. */
  shadow(x: number, y: number, w: number, h: number, color: Hue, depth = 10) {
    const pts: [number, number][] = [
      [x + w, y + depth],
      [x + w + depth, y + depth],
      [x + w + depth, y + h + depth],
      [x + depth, y + h + depth],
      [x + depth, y + h],
      [x + w, y + h],
    ];
    this.push(generator.polygon(pts, base(this.seed(), { stroke: 'none', fill: hue(color), hachureGap: 4.5, fillWeight: 1.4, roughness: 1 })));
  }

  box(x: number, y: number, w: number, h: number, opts: { shadow?: Hue; fill?: Hue; sw?: number } = {}) {
    if (opts.shadow) this.shadow(x, y, w, h, opts.shadow);
    if (opts.fill) this.push(generator.rectangle(x, y, w, h, base(this.seed(), { stroke: 'none', fill: hue(opts.fill) })));
    this.push(generator.rectangle(x, y, w, h, base(this.seed(), { strokeWidth: opts.sw ?? 2 })));
  }

  /** Box with a title bar, read as a terminal or window. */
  window(x: number, y: number, w: number, h: number, shadow?: Hue) {
    this.box(x, y, w, h, { shadow });
    this.line(x, y + 22, x + w, y + 22, { sw: 1.6 });
  }

  /** Sheet of paper with a folded corner. */
  doc(x: number, y: number, w: number, h: number, shadow?: Hue) {
    const f = Math.min(28, w * 0.16);
    if (shadow) this.shadow(x, y, w, h, shadow);
    this.push(generator.polygon([[x, y], [x + w - f, y], [x + w, y + f], [x + w, y + h], [x, y + h]], base(this.seed(), { strokeWidth: 2 })));
    this.push(generator.linearPath([[x + w - f, y], [x + w - f, y + f], [x + w, y + f]], base(this.seed(), { strokeWidth: 1.6 })));
  }

  /** Short scribbled lines that stand for text inside a shape. */
  scribbles(x: number, y: number, widths: number[], gap = 16) {
    widths.forEach((w, i) => this.line(x, y + i * gap, x + w, y + i * gap, { sw: 1.4 }));
  }

  line(x1: number, y1: number, x2: number, y2: number, opts: { sw?: number; dashed?: boolean; color?: Hue } = {}) {
    const stroke = opts.color ? hue(opts.color) : ink;
    this.push(generator.line(x1, y1, x2, y2, base(this.seed(), { strokeWidth: opts.sw ?? 1.8, stroke, roughness: 1 })), opts.dashed);
  }

  /** Arrow from a to b, optionally bent through a control point. */
  arrow(x1: number, y1: number, x2: number, y2: number, opts: { via?: [number, number]; dashed?: boolean; head?: number } = {}) {
    const o = base(this.seed(), { strokeWidth: 1.8, roughness: 0.9 });
    let ax = x1;
    let ay = y1;
    if (opts.via) {
      this.push(generator.curve([[x1, y1], opts.via, [x2, y2]], o), opts.dashed);
      [ax, ay] = opts.via;
    } else {
      this.push(generator.line(x1, y1, x2, y2, o), opts.dashed);
    }
    const ang = Math.atan2(y2 - ay, x2 - ax);
    const len = opts.head ?? 12;
    const spread = 0.45;
    this.push(
      generator.linearPath(
        [
          [x2 - len * Math.cos(ang - spread), y2 - len * Math.sin(ang - spread)],
          [x2, y2],
          [x2 - len * Math.cos(ang + spread), y2 - len * Math.sin(ang + spread)],
        ],
        base(this.seed(), { strokeWidth: 1.8, roughness: 0.6 }),
      ),
    );
  }

  ellipse(cx: number, cy: number, w: number, h: number, opts: { fill?: Hue; stroke?: Hue; sw?: number; paper?: boolean } = {}) {
    if (opts.fill) this.push(generator.ellipse(cx, cy, w, h, base(this.seed(), { stroke: 'none', fill: hue(opts.fill) })));
    if (opts.paper) this.push(generator.ellipse(cx, cy, w, h, base(this.seed(), { stroke: 'none', fill: 'var(--paper)', fillStyle: 'solid' })));
    const stroke = opts.stroke ? hue(opts.stroke) : ink;
    this.push(generator.ellipse(cx, cy, w, h, base(this.seed(), { strokeWidth: opts.sw ?? 2, stroke })));
  }

  /** Small round badge, hachure-filled, with a check stroke. */
  tick(cx: number, cy: number, color: Hue = 'sage', r = 18) {
    this.ellipse(cx, cy, r, r, { fill: color, sw: 1.6 });
  }

  /** Check box, ticked or empty. */
  checkbox(x: number, y: number, s = 20, checked = true, color: Hue = 'sage') {
    this.box(x, y, s, s, { fill: checked ? color : undefined, sw: 1.8 });
    if (checked) this.push(generator.linearPath([[x + 3, y + s * 0.5], [x + s * 0.42, y + s - 3], [x + s + 4, y - 6]], base(this.seed(), { strokeWidth: 2.2, roughness: 0.7 })));
  }

  /** Arc with an arrow head at the end, drawn as an open circle (a loop). */
  loop(cx: number, cy: number, r: number) {
    const start = -Math.PI * 0.35;
    const end = Math.PI * 1.45;
    this.push(generator.arc(cx, cy, r * 2, r * 2, start, end, false, base(this.seed(), { strokeWidth: 2 })));
    const ex = cx + r * Math.cos(start);
    const ey = cy + r * Math.sin(start);
    this.arrow(ex - 10, ey + 10, ex, ey, { head: 11 });
  }

  /** Curly brace on the left of a vertical span. */
  brace(x: number, y1: number, y2: number) {
    const m = (y1 + y2) / 2;
    this.push(generator.path(`M ${x + 10} ${y1} Q ${x} ${y1} ${x} ${y1 + 14} L ${x} ${m - 10} Q ${x} ${m} ${x - 10} ${m} Q ${x} ${m} ${x} ${m + 10} L ${x} ${y2 - 14} Q ${x} ${y2} ${x + 10} ${y2}`, base(this.seed(), { strokeWidth: 1.8, roughness: 0.6 })));
  }

  /** Hand-drawn underline under a word. */
  underline(x1: number, x2: number, y: number) {
    this.push(generator.line(x1, y, x2, y + 1, base(this.seed(), { strokeWidth: 2.4, roughness: 1.6, bowing: 2 })));
  }

  path(d: string, opts: { dashed?: boolean; sw?: number } = {}) {
    this.push(generator.path(d, base(this.seed(), { strokeWidth: opts.sw ?? 1.8, roughness: 0.9 })), opts.dashed);
  }

  text(x: number, y: number, text: string, opts: Omit<Label, 'x' | 'y' | 'text'> = {}) {
    this.labels.push({ x, y, text, ...opts });
  }
}
