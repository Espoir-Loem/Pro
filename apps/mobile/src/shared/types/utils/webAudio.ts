/** Settings of one biquad filter node. */
export type BiquadSpec = {
  type: BiquadFilterType;
  frequency: number;
  gainDb: number;
  qValue: number;
};

/** Settings of one dynamics compressor node, from gentle glue to limiting. */
export type CompressorSpec = {
  thresholdDb: number;
  ratio: number;
  attackSeconds: number;
  releaseSeconds: number;
  kneeDb: number;
};
