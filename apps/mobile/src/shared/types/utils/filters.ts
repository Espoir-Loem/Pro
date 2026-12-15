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
