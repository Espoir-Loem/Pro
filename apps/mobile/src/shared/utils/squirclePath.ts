import type { ViewStyle } from "react-native";
import type { LayoutSize } from "../types/hooks/useLayoutSize";
import type {
  CornerParams,
  CornerRadii,
  SquircleInput,
  SquircleLayer,
  SquircleSpec,
} from "../types/utils/squircle";

/** Corner smoothing of iOS continuous corners, as Figma measures it. */
const smoothing = 0.6;

/** Same radius on the four corners. */
export function cornerRadii(radius: number): CornerRadii {
  return { topLeft: radius, topRight: radius, bottomRight: radius, bottomLeft: radius };
}

const rad = (degrees: number) => (degrees * Math.PI) / 180;

const n = (value: number) => String(Math.round(value * 100) / 100);

function cornerParams(radius: number, budget: number): CornerParams {
  const r = Math.max(0, Math.min(radius, budget));
  const s = r === 0 ? 0 : Math.max(0, Math.min(smoothing, budget / r - 1));
  return curveParams(r, s, Math.min((1 + s) * r, budget));
}

function curveParams(r: number, s: number, p: number): CornerParams {
  const arcMeasure = 90 * (1 - s);
  const arc = Math.sin(rad(arcMeasure / 2)) * r * Math.SQRT2;
  const c = r * Math.tan(rad((90 - arcMeasure) / 4)) * Math.cos(rad(45 * s));
  const d = c * Math.tan(rad(45 * s));
  const b = (p - arc - c - d) / 3;
  return { r, p, arc, a: 2 * b, b, c, d };
}

function topRight({ r, arc, a, b, c, d }: CornerParams) {
  const curve = `c ${n(a)} 0 ${n(a + b)} 0 ${n(a + b + c)} ${n(d)}`;
  const end = `c ${n(d)} ${n(c)} ${n(d)} ${n(b + c)} ${n(d)} ${n(a + b + c)}`;
  return `${curve} a ${n(r)} ${n(r)} 0 0 1 ${n(arc)} ${n(arc)} ${end}`;
}

function bottomRight({ r, arc, a, b, c, d }: CornerParams) {
  const curve = `c 0 ${n(a)} 0 ${n(a + b)} ${n(-d)} ${n(a + b + c)}`;
  const end = `c ${n(-c)} ${n(d)} ${n(-(b + c))} ${n(d)} ${n(-(a + b + c))} ${n(d)}`;
  return `${curve} a ${n(r)} ${n(r)} 0 0 1 ${n(-arc)} ${n(arc)} ${end}`;
}

function bottomLeft({ r, arc, a, b, c, d }: CornerParams) {
  const curve = `c ${n(-a)} 0 ${n(-(a + b))} 0 ${n(-(a + b + c))} ${n(-d)}`;
  const end = `c ${n(-d)} ${n(-c)} ${n(-d)} ${n(-(b + c))} ${n(-d)} ${n(-(a + b + c))}`;
  return `${curve} a ${n(r)} ${n(r)} 0 0 1 ${n(-arc)} ${n(-arc)} ${end}`;
}

function topLeft({ r, arc, a, b, c, d }: CornerParams) {
  const curve = `c 0 ${n(-a)} 0 ${n(-(a + b))} ${n(d)} ${n(-(a + b + c))}`;
  const end = `c ${n(c)} ${n(-d)} ${n(b + c)} ${n(-d)} ${n(a + b + c)} ${n(-d)}`;
  return `${curve} a ${n(r)} ${n(r)} 0 0 1 ${n(arc)} ${n(-arc)} ${end}`;
}

function cornersOf({ width, height, radii }: SquircleInput) {
  const budget = Math.min(width, height) / 2;
  const at = (radius: number) => cornerParams(radius, budget);
  return {
    tl: at(radii.topLeft),
    tr: at(radii.topRight),
    br: at(radii.bottomRight),
    bl: at(radii.bottomLeft),
  };
}

/** SVG path of a box with iOS-like continuous corners, inset by half a stroke if asked. */
export function squirclePath(input: SquircleInput): string {
  const i = input.inset ?? 0;
  const w = input.width - 2 * i;
  const h = input.height - 2 * i;
  if (w <= 0 || h <= 0) return "";
  const { tl, tr, br, bl } = cornersOf({ width: w, height: h, radii: input.radii });
  const right = `M ${n(i + w - tr.p)} ${n(i)} ${topRight(tr)} L ${n(i + w)} ${n(i + h - br.p)} ${bottomRight(br)}`;
  return `${right} L ${n(i + bl.p)} ${n(i + h)} ${bottomLeft(bl)} L ${n(i)} ${n(i + tl.p)} ${topLeft(tl)} Z`;
}

function radiusStyle(radii: CornerRadii): ViewStyle {
  return {
    borderTopLeftRadius: radii.topLeft,
    borderTopRightRadius: radii.topRight,
    borderBottomRightRadius: radii.bottomRight,
    borderBottomLeftRadius: radii.bottomLeft,
  };
}

function fallbackStyle(radii: CornerRadii, spec: SquircleSpec, borderWidth: number): ViewStyle {
  const borderColor = spec.stroke ?? "transparent";
  return { ...radiusStyle(radii), backgroundColor: spec.fill, borderColor, borderWidth };
}
/** SVG layer of a squircle box, or a plain rounded style until the box is measured. */
export function squircleLayer(size: LayoutSize, spec: SquircleSpec): SquircleLayer {
  const radii = spec.radii ?? cornerRadii(spec.radius ?? 0);
  const strokeWidth = spec.stroke === undefined ? 0 : (spec.strokeWidth ?? 1);
  const path = squirclePath({ ...size, radii, inset: strokeWidth / 2 });
  return {
    path,
    strokeWidth,
    fallback: path === "" ? fallbackStyle(radii, spec, strokeWidth) : {},
  };
}
