import type { CustomFilter } from "./customFilters";

export type FilterId =
  "none" | "warm" | "cool" | "mono" | "vintage" | "vivid" | "fade" | "contrast";

/** Four rows of five numbers: red, green, blue and alpha out of the input pixel and an offset. */
export type ColorMatrix = readonly number[];

export type CameraFilter = {
  id: FilterId;
  label: string;
  matrix: ColorMatrix;
  css: string;
  swatch: string;
};

export type FrameRect = { x: number; y: number; width: number; height: number; degrees: number };

/** Rendering form of a filter: Skia matrix on the phone, CSS filter on the web. */
export type FilterSpec = { matrix: ColorMatrix | null; css: string };

/** One selectable filter in a rail: a built-in preset or a personal one. */
export type FilterEntry = {
  key: string;
  label: string;
  spec: FilterSpec;
  builtin: FilterId | null;
  custom: CustomFilter | null;
};
