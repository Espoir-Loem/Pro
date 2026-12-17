/** Sliders of a personal filter preset: warmth, contrast, saturation, brightness and black and white, each from -100 to 100 except mono from 0 to 100. */
export type CustomFilterParams = {
  warmth: number;
  contrast: number;
  saturation: number;
  brightness: number;
  mono: number;
};

export type FilterParamKey = keyof CustomFilterParams;

export type FilterParamStep = {
  key: FilterParamKey;
  label: string;
  min: number;
  max: number;
  step: number;
  unit: string;
};

/** A filter made by the author on the create page, kept on the phone. */
export type CustomFilter = { id: string; label: string; params: CustomFilterParams };
