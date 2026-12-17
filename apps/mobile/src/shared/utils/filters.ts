import { customFilterSpec } from "./customFilters";
import type {
  CameraFilter,
  ColorMatrix,
  FilterEntry,
  FilterId,
  FilterSpec,
  FrameRect,
} from "../types/utils/filters";
import type { CustomFilter } from "../types/utils/customFilters";

const identity: ColorMatrix = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0];

const luma = [0.2126, 0.7152, 0.0722];

const normal: CameraFilter = {
  id: "none",
  label: "Normal",
  matrix: identity,
  css: "none",
  swatch: "#D9D6CE",
};

/** Filters of the camera, in the order of the strip; Normal leaves the pixels untouched. */
export const cameraFilters: CameraFilter[] = [
  normal,
  {
    id: "warm",
    label: "Chaud",
    matrix: [1.1, 0, 0, 0, 0.03, 0, 1, 0, 0, 0.01, 0, 0, 0.85, 0, 0, 0, 0, 0, 1, 0],
    css: "sepia(0.25) saturate(1.2)",
    swatch: "#E0A46B",
  },
  {
    id: "cool",
    label: "Froid",
    matrix: [0.9, 0, 0, 0, 0, 0, 1, 0, 0, 0.01, 0, 0, 1.15, 0, 0.03, 0, 0, 0, 1, 0],
    css: "hue-rotate(-12deg) saturate(1.1) brightness(1.02)",
    swatch: "#7FA6C9",
  },
  {
    id: "mono",
    label: "N&B",
    matrix: [...luma, 0, 0, ...luma, 0, 0, ...luma, 0, 0, 0, 0, 0, 1, 0],
    css: "grayscale(1)",
    swatch: "#8A8A8A",
  },
  {
    id: "vintage",
    label: "Vintage",
    matrix: [
      0.393, 0.769, 0.189, 0, 0, 0.349, 0.686, 0.168, 0, 0, 0.272, 0.534, 0.131, 0, 0, 0, 0, 0, 1,
      0,
    ],
    css: "sepia(1)",
    swatch: "#A88B62",
  },
  {
    id: "vivid",
    label: "Éclat",
    matrix: [
      1.35, -0.25, -0.1, 0, 0, -0.1, 1.3, -0.2, 0, 0, -0.1, -0.25, 1.35, 0, 0, 0, 0, 0, 1, 0,
    ],
    css: "saturate(1.6)",
    swatch: "#D2574B",
  },
  {
    id: "fade",
    label: "Pastel",
    matrix: [0.8, 0.1, 0.1, 0, 0.06, 0.1, 0.8, 0.1, 0, 0.06, 0.1, 0.1, 0.8, 0, 0.06, 0, 0, 0, 1, 0],
    css: "saturate(0.6) brightness(1.1) contrast(0.85)",
    swatch: "#C9B8D6",
  },
  {
    id: "contrast",
    label: "Contraste",
    matrix: [1.4, 0, 0, 0, -0.2, 0, 1.4, 0, 0, -0.2, 0, 0, 1.4, 0, -0.2, 0, 0, 0, 1, 0],
    css: "contrast(1.4)",
    swatch: "#2C2F35",
  },
];

function filterOf(id: FilterId | undefined): CameraFilter {
  return cameraFilters.find((filter) => filter.id === id) ?? normal;
}

/** Whether the filter changes the pixels; a missing filter is Normal. */
export function isFiltered(id: FilterId | undefined): id is Exclude<FilterId, "none"> {
  return id !== undefined && id !== "none";
}

/** Color matrix for Skia, or null when nothing is filtered. */
export function filterMatrix(id: FilterId | undefined): ColorMatrix | null {
  return isFiltered(id) ? filterOf(id).matrix : null;
}

/** CSS filter giving the same look on the web. */
export function filterCss(id: FilterId | undefined): string {
  return filterOf(id).css;
}

/** Name of the filter shown under its swatch. */
export function filterLabel(id: FilterId): string {
  return filterOf(id).label;
}

/** Colour of the filter, worn by its swatch and by the record ring. */
export function filterSwatch(id: FilterId): string {
  return filterOf(id).swatch;
}

/** Neighbour filter after a swipe, staying on the first or last one. */
export function sweptFilter(id: FilterId, step: 1 | -1): FilterId {
  const index = cameraFilters.findIndex((filter) => filter.id === id);
  const next = Math.min(Math.max(index + step, 0), cameraFilters.length - 1);
  return cameraFilters[next]?.id ?? id;
}

/** Longest side of a filtered photo, to bound memory while it is rendered again. */
export const bakedSideLimit = 2048;

/** Size of the filtered photo: the original, scaled down when a side is over the limit. */
export function bakedSize(width: number, height: number) {
  const scale = Math.min(1, bakedSideLimit / Math.max(width, height, 1));
  return { width: Math.round(width * scale), height: Math.round(height * scale), scale };
}

/** Where a video frame is drawn so it stands upright in the view, before its rotation. */
export function videoFrameRect(width: number, height: number, rotation: number): FrameRect {
  const degrees = ((rotation % 360) + 360) % 360;
  const sideways = degrees === 90 || degrees === 270;
  const drawn = sideways ? { width: height, height: width } : { width, height };
  return { x: (width - drawn.width) / 2, y: (height - drawn.height) / 2, ...drawn, degrees };
}

/** Rendering form of a built-in filter. */
export function filterSpec(id: FilterId): FilterSpec {
  return { matrix: filterMatrix(id), css: filterCss(id) };
}

/** Every selectable filter of a rail: built-ins first, then the author's own presets. */
export function filterEntries(customs: CustomFilter[]): FilterEntry[] {
  return [...cameraFilters.map(builtinEntry), ...customs.map(customEntry)];
}

function builtinEntry(filter: CameraFilter): FilterEntry {
  return {
    key: filter.id,
    label: filter.label,
    spec: filterSpec(filter.id),
    builtin: filter.id,
    custom: null,
  };
}

function customEntry(custom: CustomFilter): FilterEntry {
  return {
    key: custom.id,
    label: custom.label,
    spec: customFilterSpec(custom),
    builtin: null,
    custom,
  };
}

/** File to play through the filter, null when the video plays as filmed or is bundled. */
export function filteredSource(source: number | string | undefined, filter?: FilterId) {
  if (typeof source !== "string" || filter === undefined || !isFiltered(filter)) return null;
  return source;
}
