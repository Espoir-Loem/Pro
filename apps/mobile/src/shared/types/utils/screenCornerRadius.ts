export type CornerRadii = {
  topLeft: number;
  topRight: number;
  bottomLeft: number;
  bottomRight: number;
};

export type ScreenCornerRadiusModule = { getCornerRadiiSync: () => CornerRadii | null };
